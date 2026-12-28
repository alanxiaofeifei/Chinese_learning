import { describe, expect, it } from "vitest";
import { type Audience, preferred, skipKey } from "../../src/guide/lang.ts";
import { lookup } from "../../src/guide/manual.ts";
import { tour } from "../../src/guide/route.ts";

const roles: Audience[] = ["guest", "learner", "coach"];
const languages = ["zh", "en", "vi"] as const;

describe("新手指引", () => {
  it("首页语言优先，进入课堂后跟随当前译文和身份", () => {
    const both = { vi: true, en: true };
    expect(preferred("guest", both, "vi")).toBe("vi");
    expect(preferred("learner", both, null)).toBe("vi");
    expect(preferred("coach", both, null)).toBe("zh");
    expect(preferred("learner", { vi: false, en: true }, null)).toBe("en");
    expect(preferred("learner", { vi: false, en: false }, null)).toBe("zh");
    expect(new Set(roles.map(skipKey)).size).toBe(3);
  });
  it("三语说明、搜索和权限一致", () => {
    for (const role of roles) {
      for (const group of lookup(role)) {
        for (const entry of group.items) {
          for (const lang of languages) {
            expect(group.title[lang].trim()).toBeTruthy();
            expect(entry.name[lang].trim()).toBeTruthy();
            expect(entry.how[lang].trim()).toBeTruthy();
          }
        }
      }
    }
    for (const role of roles) {
      for (const query of ["听教练说", "Listen to your coach", "Nghe người hướng dẫn", "聊中国菜", "Tầng 12", "Eight cuisines", "看图猜菜", "Đoán món ăn", "Shadow a clip"]) {
        expect(lookup(role, query)).not.toHaveLength(0);
      }
    }
    for (const query of ["学员管理", "重设密码", "Refreshing progress", "Quan ly hoc vien", "dat lai mat khau"]) {
      expect(lookup("coach", query)).not.toHaveLength(0);
      expect(lookup("guest", query)).toHaveLength(0);
      expect(lookup("learner", query)).toHaveLength(0);
    }
    expect(lookup("coach", "下载记录")).not.toHaveLength(0);
    expect(lookup("learner", "下载记录")).toHaveLength(0);
    expect(lookup("learner", "hoi AI")).toEqual(lookup("learner", "Hỏi AI"));
    expect(lookup("learner", "问 AI")).not.toHaveLength(0);
    expect(lookup("guest", "影子跟读")).not.toHaveLength(0);
    expect(lookup("learner", "Noi duoi")).not.toHaveLength(0);
    expect(lookup("coach", "split a recording")).not.toHaveLength(0);
    expect(lookup("guest", "保存录音")).toHaveLength(0);
  });
  it("可点击范围只有预习、只读页面和练习弹窗，输入口令后、课中和复习时不带离原页", () => {
    for (const role of roles) {
      for (const path of ["/", "/topics", "/topics/how-was-today", "/topics/eight-cuisines", "/listening", "/listening/way", "/shadow", "/shadow/shop", "/shadow/text/demo", "/shadow/lesson/demo", "/session/demo", "/growth", "/mistakes", "/updates", "/corrections", "/students"]) {
        const steps = tour(role, path, role === "guest" && path === "/", false);
        expect(steps.length).toBeGreaterThan(1);
        for (const [i, step] of steps.entries()) {
          for (const key of languages) {
            expect(step.title[key].trim()).toBeTruthy();
            expect(step.detail[key].trim()).toBeTruthy();
            if (step.try) expect(step.try.label[key].trim()).toBeTruthy();
          }
          if (step.try?.opens === "sample") {
            expect(step.target).toBe(".shadow-play");
            expect(["/shadow", "/shadow/shop"]).toContain(path);
            expect(steps[i + 1]?.path).toBe(path);
          }
          if (step.try?.opens === "dialog") expect(["#coach-practice", "#picture-talk", "#cuisine-menu"]).toContain(step.target);
          if (step.try?.opens === "page") {
            expect(["/topics", "/topics/how-was-today", "/mistakes", "/growth", "/"]).toContain(steps[i + 1]?.path);
            expect(step.target).toMatch(/a\[href|\.browse-link|\.wordmark/);
          }
          if (path === "/session/demo" || path === "/mistakes") expect(step.path).toBe(path);
        }
      }
    }
    expect(tour("guest", "/", true, true).every((step) => !step.try && step.path === "/")).toBe(true);
  });
});
