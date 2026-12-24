import { expect, test, type Page } from "@playwright/test";

// 在浏览器生成动画的那一帧取样。用例验证方向、时长和减弱动态偏好。
export async function observeMotion(page: Page) {
  await page.addInitScript(() => {
    document.addEventListener("animationstart", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const names = JSON.parse(document.documentElement.dataset.animations || "[]") as string[];
      names.push(event.animationName);
      document.documentElement.dataset.animations = JSON.stringify(names);
    });
  });
}

export async function expectMotion(page: Page, name: string) {
  const root = page.locator("html");
  if (test.info().project.use.reducedMotion === "reduce") {
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    expect(await root.getAttribute("data-animations") || "").not.toContain(name);
  } else {
    await expect(root).toHaveAttribute("data-animations", new RegExp(name));
  }
}
