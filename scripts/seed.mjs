import { APP_TIMEZONE } from "../timezone.ts";
import { localDate } from "../shared/date.ts";
import { browserDemo, demo } from "./demo.mjs";
import { localDatabase, localOnly } from "./local-db.mjs";

localOnly(process.argv.slice(2));
const browser = process.env.E2E_LOCAL === "1";
const db = localDatabase(browser ? "browser" : "state");
const today = localDate(new Date(), APP_TIMEZONE);
const data = browser ? browserDemo(today) : demo(today);
try {
  db.exec("BEGIN IMMEDIATE");
  if (browser) {
    // Playwright 专用模拟库，每轮从相同的本地演示数据开始。
    db.exec("DELETE FROM students WHERE id <> 'original'");
    db.exec("UPDATE students SET name = '原学员', username = NULL, password_hash = NULL, enabled = 1, login_version = 0, revision = 0, ai_enabled = 1 WHERE id = 'original'");
    for (const table of ["shadow_texts", "recordings", "content_issues", "topic_checks", ...Object.keys(data).reverse()]) db.exec("DELETE FROM " + table);
  }
  if (!db.prepare("SELECT id FROM sessions WHERE id = 'demo-s0'").get()) {
    for (const [table, rows] of Object.entries(data)) {
      const columns = Object.keys(rows[0]);
      const insert = db.prepare(`INSERT INTO ${table} (${columns.join(",")}) VALUES (${columns.map(() => "?").join(",")})`);
      for (const row of rows) insert.run(...Object.values(row));
    }
    console.log(`已向本地模拟库写入 ${data.sessions.length} 场、${data.mistakes.length} 句和 ${data.reviews.length} 次复习。`);
  } else {
    console.log("已有演示数据，保留原样。");
  }
  db.exec("COMMIT");
} finally {
  db.close();
}
