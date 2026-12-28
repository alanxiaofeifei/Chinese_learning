import { applyD1Migrations } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import app from "../../worker/index.ts";

const origin = "https://example.com";
const route = "/review-tip";
const example = { zh: "你也在家吃饭吗？", en: "Do you eat at home too?", vi: "Bạn cũng ăn cơm ở nhà à?" };
const tip = { zh: "说地点，再说动作。", en: "Say the place before the action.", vi: "Nói nơi chốn trước hành động." };
const prompt = { confirmed: true, sentence: "我在家吃饭。", question: "地点放在哪儿？" };
const testKey = "local-test-value";
const model = vi.fn<typeof fetch>();

async function request(path: string, cookie = "", body?: unknown, key = testKey, from = origin, type = "application/json") {
  const req = new Request(origin + "/api" + path, {
    method: body === undefined ? "GET" : "POST",
    headers: { "Content-Type": type, Origin: from, Cookie: cookie },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
  return await app.fetch(req, { ...env, OPENAI_API_KEY: key });
}

async function login(passcode: string) {
  const response = await request("/login", "", { passcode });
  expect(response.status).toBe(200);
  return response.headers.get("Set-Cookie")!.split(";")[0]!;
}

function completion(value: unknown) {
  const part = { type: "output_text", text: JSON.stringify(value) };
  return Response.json({
    status: "completed", id: "internal-only",
    output: [{ type: "reasoning" }, { type: "message", role: "assistant", content: [part] }],
  });
}

let learner: string;
let coach: string;
beforeEach(async () => {
  await applyD1Migrations(env.DB, env.TEST_MIGRATIONS);
  model.mockReset();
  vi.stubGlobal("fetch", model);
  learner ??= await login("learner-test");
  coach ??= await login("coach-test");
});
afterEach(() => vi.unstubAllGlobals());

describe("学员的 AI 短建议", () => {
  it("匿名不能查配置也不能问，教练只能查看启用状态。未配置时不用模型", async () => {
    expect((await request(route)).status).toBe(401);
    expect((await request(route, "", prompt)).status).toBe(401);
    for (const cookie of [coach, learner]) {
      const res = await request(route, cookie);
      expect(await res.json()).toEqual({ available: true });
      expect(res.headers.get("cache-control")).toContain("no-store");
      expect(await (await request(route, cookie, undefined, "disabled")).json()).toEqual({ available: false });
    }
    expect((await request(route, coach, prompt)).status).toBe(403);
    for (const key of ["disabled", "  ", ""]) expect((await request(route, learner, prompt, key)).status).toBe(503);
    expect(model).not.toHaveBeenCalled();
  });

  it("未确认、多句、多余字段、联系方式、跨站或格式不对都不会触发付费请求", async () => {
    for (const data of [
      { ...prompt, confirmed: false }, { ...prompt, confirmed: "true" }, { ...prompt, confirmed: undefined },
      { ...prompt, sentence: "全班\n记录" }, { ...prompt, sentence: "第一句。第二句。" },
      { ...prompt, sentence: "文".repeat(201) }, { ...prompt, question: "字".repeat(121) },
      { ...prompt, sentence: " " }, { ...prompt, sentence: "only English" }, { ...prompt, sentence: 5 },
      { ...prompt, question: "a@data.example" }, { ...prompt, question: "12345678901" },
      { ...prompt, question: {} }, { ...prompt, question: "先问\n再问" },
      { ...prompt, session: {} }, { ...prompt, notes: ["整堂课"] }, [], "{", null,
    ]) expect((await request(route, learner, data)).status).toBe(400);
    expect((await request(route, learner, prompt, testKey, "https://elsewhere.example")).status).toBe(403);
    expect((await request(route, learner, prompt, testKey, origin, "text/plain")).status).toBe(415);
    expect((await request(route, learner, "文".repeat(4500))).status).toBe(413);
    expect(model).not.toHaveBeenCalled();
  });

  it("只发送当次核对的一句和问题，连续问 12 次均可用，每次只发 1 个请求", async () => {
    model.mockImplementation(async () => completion({ example, tip }));
    for (let i = 0; i < 12; i++) {
      const question = i ? "Sao lại nói thế?" : "";
      const res = await request(route, learner, { ...prompt, question, sentence: "  " + prompt.sentence });
      expect(res.status).toBe(200);
      expect(res.headers.get("cache-control")).toContain("no-store");
      expect(await res.json()).toEqual({ example, tip });
      const [url, init] = model.mock.calls[i]!;
      expect(url).toBe("https://api.openai.com/v1/responses");
      expect(init?.method).toBe("POST");
      expect(init?.redirect).toBe("error");
      expect(init?.signal).toBeDefined();
      expect(init?.headers).toEqual({ Authorization: "Bearer " + testKey, "Content-Type": "application/json" });
      const data = JSON.parse(String(init?.body));
      expect(JSON.parse(data.input)).toEqual({ sentence: prompt.sentence, question });
      expect(data.store).toBe(false);
      expect(data.text.format).toMatchObject({ type: "json_schema", strict: true });
      expect(data.max_output_tokens).toBeLessThanOrEqual(400);
      expect(Object.keys(data).sort()).toEqual(["input", "instructions", "max_output_tokens", "model", "reasoning", "store", "text"]);
      expect(String(init?.body)).not.toContain(learner);
      expect(String(init?.body)).not.toContain(testKey);
    }
    expect(model).toHaveBeenCalledTimes(12);
  });

  it("上游报错、超时、拒答或答复过长时不泄漏原文，不自动重发", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const unexpected = "内部错误内容";
    const responses = [
      new Response(unexpected, { status: 401 }), new Response(unexpected, { status: 429 }),
      new Response("not-json"), Response.json({ status: "incomplete" }),
      Response.json({ status: "completed", output: [{ type: "message", role: "assistant", content: [{ type: "refusal" }] }] }),
      completion({ example, tip, extra: unexpected }), completion({ example, tip: { zh: "只有中文" } }),
      completion({ example: { ...example, zh: "句".repeat(45) }, tip }),
      completion({ example: { ...example, zh: "两个。句子。" }, tip }),
      completion({ example, tip: { ...tip, en: "https://example.com" } }),
      completion(null),
    ];
    for (const res of responses) model.mockResolvedValueOnce(res);
    model.mockRejectedValueOnce(new DOMException(unexpected + testKey, "TimeoutError"));
    for (let i = 0; i <= responses.length; i++) {
      const res = await request(route, learner, prompt);
      expect(res.status).toBe(502);
      expect(await res.json()).toEqual({ error: "暂时没有拿到建议，可以继续练例句" });
      expect(model).toHaveBeenCalledTimes(i + 1);
    }
    expect(log).not.toHaveBeenCalled();
    log.mockRestore();
  });
});
