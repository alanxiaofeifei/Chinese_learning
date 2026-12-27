// 只对编造的演示课执行 SQLite 恢复。先核对上传前后的全部字节，线上备份不进入演练。
import { randomUUID } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { isDeepStrictEqual } from "node:util";
import { privateBucket } from "./release.mjs";
import { dump, restore } from "./restore-data.mjs";
import { roundTrip } from "./weekly.mjs";

export async function restoreDrill(api) {
  const bucket = await privateBucket(api);
  const path = bucket + "/objects/restore-check-" + randomUUID() + ".sql.gz";
  const schema = readdirSync("./migrations").filter((n) => n.endsWith(".sql")).sort()
    .map((name) => readFileSync("./migrations/" + name, "utf8")).join("\n");
  const example = schema + `
INSERT INTO sessions (id,topic_id,held_on,started_at,finished_at,feedback,guess,board_text,board_revision)
  VALUES ('s','how-was-today','2026-09-01','2026-09-01T11:00:00Z','2026-09-01T11:50:00Z','演示课堂','rare','总算下班了！',2);
INSERT INTO mistakes (id,session_id,said,better,kind,created_on,created_at)
  VALUES ('m','s','我吃饭在家。','我在家吃饭。','order','2026-09-01','2026-09-01T11:40:00Z');
INSERT INTO reviews (id,mistake_id,rating,reviewed_on,rated_by) VALUES ('r','m','good','2026-09-02','learner');
INSERT INTO relapses (id,mistake_id,session_id,occurred_on,occurred_at,previous_box)
  VALUES ('again','m','s','2026-09-05','2026-09-05T11:40:00Z',1);
INSERT INTO content_issues (id,topic_id,line_key,part,marked_by,marked_at)
  VALUES ('mark','how-was-today','title','zh','coach','2026-09-01T11:00:00Z');
INSERT INTO shadow_texts (id,owner,title,lines,created_at) VALUES ('demo','coach','早餐','["喝豆浆吗？","好啊。"]','2026-09-01T10:00:00Z');
INSERT INTO topic_checks (id,checked_at) VALUES ('what-to-eat','2026-09-01T11:00:00Z');
INSERT INTO recordings (id,slot,owner,status,bytes,duration_ms,recorded_on,created_at)
  VALUES ('audio','homework/s','learner','ready',32044,1000,'2026-09-01','2026-09-01T11:50:00Z');
`;
  const source = new DatabaseSync(":memory:");
  const local = new DatabaseSync(":memory:");
  const restored = new DatabaseSync(":memory:");
  try {
    source.exec(example);
    const data = dump(source);
    if (Object.values(data.tables).some((rows) => !rows.length)) throw new Error("演练需要覆盖所有表");
    const copy = await roundTrip(api, path, Buffer.from(example));
    local.exec(copy.toString());
    if (local.prepare("PRAGMA integrity_check").get().integrity_check !== "ok") throw new Error("本地完整性检查失败");
    restored.exec(schema);
    restore(restored, dump(local));
    if (!isDeepStrictEqual(dump(restored), data)) throw new Error("恢复记录有差异");
  } finally {
    source.close();
    local.close();
    restored.close();
    await api(path, "DELETE");
  }
}
