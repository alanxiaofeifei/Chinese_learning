import { expect, test } from "@playwright/test";

test("页面切换时能继续操作，减少动态效果时立即展示", async ({ page }) => {
  await page.addInitScript(() => {
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (...args) => {
      const transition = start(...args);
      void transition.ready.then(() => {
        const effects = document.getAnimations().filter((a) => a.effect instanceof KeyframeEffect && Number(a.effect.getComputedTiming().duration) > 0 && a.effect.pseudoElement?.startsWith("::view-transition"));
        document.documentElement.dataset.motion = effects.map((a) => a instanceof CSSAnimation ? a.animationName : "other").join(",");
      });
      return transition;
    };
  });
  await page.goto("/");
  await expect(page.locator(".login")).toBeVisible();
  await page.locator("nav a[href='/topics']").click();
  await expect(page.locator(".building")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-motion", test.info().project.use.reducedMotion === "reduce" ? "" : /page-in/);
  await page.locator("nav a[href='/topics']").click();
  await page.locator(".building a").first().click();
  await expect(page).toHaveURL(/\/topics\/[^/]+$/);
  await expect(page.locator("main h1")).toBeVisible();
});

test("不支持页面过渡时也能打开话题", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(document, "startViewTransition", { value: undefined });
  });
  await page.goto("/");
  await expect(page.locator(".login")).toBeVisible();
  await page.locator("nav a[href='/topics']").click();
  await expect(page.locator(".building")).toBeVisible();
  await page.locator(".building a").first().click();
  await expect(page.locator("main h1")).toBeVisible();
});
