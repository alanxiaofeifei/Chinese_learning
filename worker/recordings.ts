import { questionSlot } from "../shared/shadow.ts";
import type { Role } from "../shared/types.ts";
import { topicById } from "../content/index.ts";
import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { localDate } from "../shared/date.ts";
import { CONSENT_VERSION, correctionRevision, MAX_SECONDS, MAX_VOICE_BYTES, monthlySlot, phraseSlot, voiceDuration } from "../shared/voice.ts";
import type { AppEnv } from "./auth.ts";

export const recordings = new Hono<AppEnv>();
// 给备份等其他用途留空间，达到上限后拒绝新增，绝不自动删除已保存的语音。
const VOICE_QUOTA = 4_000_000_000;
const objectKey = (id: string) => "private/" + id + ".wav";

async function targetFor(slot: string, env: Env, role: Role, student: string) {
  const line = /^shadow\/([a-f0-9-]{36})\/(0|[1-9]\d{0,2})$/.exec(slot);
  if (line) {
    // 两端可以给空白句配音，但只可替换自己的声音。课文不可编辑，序号在创建时固定。
    return {
      owner: role, seconds: MAX_SECONDS,
      check: "EXISTS (SELECT 1 FROM shadow_texts WHERE student_id = ? AND id = ? AND json_array_length(lines) > ?) AND NOT EXISTS (SELECT 1 FROM recordings WHERE student_id = ? AND slot = ? AND owner <> ?)",
      values: [student, line[1]!, Number(line[2]), student, slot, role],
    };
  }
  const question = /^question\/([0-9a-z-]+)\//.exec(slot);
  if (question && topicById.get(question[1]!)?.openers.some((q) => questionSlot(question[1]!, q.zh) === slot)) {
    return { owner: "coach", seconds: MAX_SECONDS, check: "? = 1", values: [1] };
  }
  const current = localDate(new Date(), env.APP_TIMEZONE).slice(0, 7);
  if (slot === monthlySlot(current)) {
    return { owner: "learner", seconds: 120, check: "? = 1", values: [1] };
  }
  const phrase = /^phrase\/([0-9a-z-]+)\//.exec(slot);
  if (phrase && topicById.get(phrase[1]!)?.phrases.some((p) => phraseSlot(phrase[1]!, p.zh) === slot)) {
    return { owner: "coach", seconds: MAX_SECONDS, check: "? = 1", values: [1] };
  }
  const note = /^mistake\/([0-9a-z-]{1,100})$/.exec(slot);
  if (note) {
    const row = await env.DB.prepare("SELECT better FROM mistakes WHERE student_id = ? AND id = ? AND deleted_at IS NULL AND target_topic_id IS NULL")
      .bind(student, note[1]!).first<{ better: string }>();
    if (!row) return;
    return {
      owner: "coach", seconds: MAX_SECONDS, revision: await correctionRevision(row.better),
      check: "EXISTS (SELECT 1 FROM mistakes WHERE student_id = ? AND id = ? AND better = ? AND deleted_at IS NULL AND target_topic_id IS NULL)",
      values: [student, note[1]!, row.better],
    };
  }

  const homework = /^homework\/([0-9a-z-]{1,100})$/.exec(slot);
  if (homework) {
    return {
      owner: "learner", seconds: 30,
      check: "EXISTS (SELECT 1 FROM sessions WHERE student_id = ? AND id = ? AND finished_at IS NOT NULL)",
      values: [student, homework[1]!],
    };
  }
}

// 只回收前次替换成功的旧文件和长时间中断的上传，不碰已保存的语音。
async function purge(env: Env, student: string) {
  const cutoff = new Date(Date.now() - 30 * 60_000).toISOString();
  await env.DB.prepare("UPDATE recordings SET status = 'retired', slot = NULL WHERE student_id = ? AND status = 'saving' AND created_at < ?")
    .bind(student, cutoff).run();
  const old = await env.DB.prepare("SELECT id FROM recordings WHERE student_id = ? AND status = 'retired' LIMIT 25").bind(student).all<{ id: string }>();
  if (!old.results.length) return;
  await env.VOICES.delete(old.results.map((r) => objectKey(r.id)));
  await env.DB.batch(old.results.map((r) =>
    env.DB.prepare("DELETE FROM recordings WHERE student_id = ? AND id = ? AND status = 'retired'").bind(student, r.id)));
}

recordings.post("/", bodyLimit({
  maxSize: MAX_VOICE_BYTES,
  onError: (c) => c.json({ error: "单条录音不能超过三分钟" }, 413),
}), async (c) => {
  const slot = c.req.header("X-Voice-Slot") ?? "";
  const before = c.req.header("X-Replaces") ?? "";
  const student = c.get("student").id;
  const target = await targetFor(slot, c.env, c.get("role"), student);
  if (!target) return c.json({ error: "找不到录音位置" }, 400);
  if (c.get("role") !== target.owner || c.req.header("X-Voice-Consent") !== CONSENT_VERSION) {
    return c.json({ error: "请由录音本人确认同意" }, 403);
  }
  if (target.revision && target.revision !== c.req.header("X-Voice-Revision")) {
    return c.json({ error: "改法已变动，请刷新后再录示范" }, 409);
  }
  if (c.req.header("Content-Type") !== "audio/wav") return c.json({ error: "不支持这个录音格式" }, 415);
  const bytes = new Uint8Array(await c.req.arrayBuffer());
  const ms = voiceDuration(bytes, target.seconds);
  if (ms === null) return c.json({ error: "录音格式或长度不正确" }, 400);
  await purge(c.env, student);

  const db = c.env.DB;
  const id = crypto.randomUUID();
  const now = new Date();
  // 同一位置只能有一个在途上传。旧页面不能盖掉另一台设备刚保存的版本。
  const reserved = await db.prepare(`INSERT INTO recordings (id, slot, owner, status, bytes, duration_ms, recorded_on, created_at, student_id)
    SELECT ?, ?, ?, 'saving', ?, ?, ?, ?, ? WHERE ${target.check}
      AND COALESCE((SELECT id FROM recordings WHERE student_id = ? AND slot = ? AND status = 'ready'), '') = ?
      AND (SELECT COALESCE(sum(bytes), 0) FROM recordings) + ? <= ?
    ON CONFLICT DO NOTHING`)
    .bind(id, slot, target.owner, bytes.byteLength, ms, localDate(now, c.env.APP_TIMEZONE), now.toISOString(), student,
      ...target.values, student, slot, before, bytes.byteLength, VOICE_QUOTA).run();
  if (!reserved.meta.changes) return c.json({ error: "内容已变动、正在上传或空间不足，请刷新核对" }, 409);
  try {
    const object = await c.env.VOICES.put(objectKey(id), bytes, {
      httpMetadata: { contentType: "audio/wav", cacheControl: "private, no-store" },
    });
    if (!object || object.size !== bytes.byteLength) throw new Error("录音未完整保存");
    // 只有新文件完整写入后，才切换播放指针。同一位置的删除在保存期间也受保护。
    const changed = await db.batch([
      db.prepare("UPDATE recordings SET status = 'retired', slot = NULL WHERE student_id = ? AND id = ? AND slot = ? AND status = 'ready' AND EXISTS (SELECT 1 FROM recordings WHERE student_id = ? AND id = ? AND status = 'saving')")
        .bind(student, before, slot, student, id),
      db.prepare("UPDATE recordings SET status = 'ready' WHERE student_id = ? AND id = ? AND status = 'saving'").bind(student, id),
    ]);
    if (changed[1]?.meta.changes !== 1) {
      await c.env.VOICES.delete(objectKey(id));
      throw new Error("上传时间过长");
    }
  } catch {
    // 即使 D1 已提交、但响应丢在路上，也不会清理刚刚保存的那一条。
    await db.prepare("UPDATE recordings SET status = 'retired', slot = NULL WHERE student_id = ? AND id = ? AND status = 'saving'").bind(student, id).run();
    await purge(c.env, student);
    return c.json({ error: "保存未确认，请检查网络再试" }, 503);
  }
  if (before) await purge(c.env, student);
  return c.json({ id }, 201);
});

// Safari 会先探测开头几个字节，再按范围加载。只有通过登录检查才能进入这里。
recordings.get("/:id", async (c) => {
  const id = c.req.param("id");
  const student = c.get("student").id;
  const row = await c.env.DB.prepare("SELECT bytes FROM recordings WHERE student_id = ? AND id = ? AND status = 'ready'").bind(student, id)
    .first<{ bytes: number }>();
  if (!row) return c.json({ error: "没有这条录音" }, 404);
  const size = row.bytes;
  const request = c.req.header("Range");
  const headers = new Headers({
    "Content-Type": "audio/wav", "Accept-Ranges": "bytes", "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff", "Cross-Origin-Resource-Policy": "same-origin",
  });
  let offset = 0, end = size - 1;
  if (request) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(request);
    if (m?.[1]) {
      offset = Number(m[1]);
      if (m[2]) end = Math.min(Number(m[2]), end);
    } else if (m?.[2]) offset = Math.max(0, size - Number(m[2]));
    else offset = size;
    if (offset > end) {
      headers.set("Content-Range", "bytes */" + size);
      return new Response(null, { status: 416, headers });
    }
    headers.set("Content-Range", "bytes " + offset + "-" + end + "/" + size);
  }
  const length = end - offset + 1;
  const item = await c.env.VOICES.get(objectKey(id), { range: { offset, length } });
  if (!item || item.size !== size) return c.json({ error: "录音暂时无法播放" }, 404);
  headers.set("Content-Length", String(length));
  return new Response(item.body, { status: request ? 206 : 200, headers });
});

recordings.delete("/:id", async (c) => {
  const id = c.req.param("id");
  const student = c.get("student").id;
  const row = await c.env.DB.prepare("SELECT slot, owner FROM recordings WHERE student_id = ? AND id = ? AND status = 'ready'")
    .bind(student, id).first<{ owner: string; slot: string }>();
  if (!row) return c.json({ error: "没有这条录音" }, 404);
  if (row.owner !== c.get("role")) return c.json({ error: "只有录音本人可以删除" }, 403);
  if (await c.env.DB.prepare("SELECT 1 FROM recordings WHERE student_id = ? AND slot = ? AND status = 'saving'").bind(student, row.slot).first()) {
    return c.json({ error: "正在保存，请稍后再试" }, 409);
  }
  // 真实删除成功后才撤下目录项。即使同时重录，两个版本的文件编号不同。
  await c.env.VOICES.delete(objectKey(id));
  await c.env.DB.prepare("DELETE FROM recordings WHERE student_id = ? AND id = ? AND owner = ?").bind(student, id, row.owner).run();
  return c.json({ ok: true });
});
