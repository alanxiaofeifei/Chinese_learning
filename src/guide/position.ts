/** 同时留出高亮区和说明卡的位置。说明很长时只在卡内滚动。 */
function clamp(value: number, low: number, high: number) {
  return Math.max(low, Math.min(value, high));
}

const edge = 12;
const gap = 21;

export function position(frame: HTMLElement, card: HTMLElement, target?: HTMLElement) {
  const width = document.documentElement.clientWidth;
  const height = window.visualViewport?.height ?? innerHeight;
  const top = window.visualViewport?.offsetTop ?? 0;
  const bottom = top + height;
  const cw = card.offsetWidth;
  // 横屏下把更多高度留给要点击的控件，长说明在卡内滚动。
  const box = target?.getBoundingClientRect();
  const room = box && box.right + cw + gap + edge > width && box.left < cw + edge + gap
    ? Math.max(Math.min(height * 0.49, 215), height - box.height - gap - 2 * edge) : height;
  card.style.setProperty("--walk-room", Math.floor(room) + "px");
  const ch = card.offsetHeight;
  let x = (width - cw) / 2;
  let y = top + (height - ch) / 2;
  if (target) {
    let rect = target.getBoundingClientRect();
    const offset = rect.right + gap + cw <= width - edge ? rect.right + gap
      : rect.left >= gap + cw + edge ? rect.left - gap - cw : null;
    const canFit = () => rect.top >= top + edge && rect.bottom <= bottom - edge &&
      (offset !== null || rect.bottom + gap + ch < bottom - edge || rect.top - ch - gap >= top + edge);
    if (!canFit()) {
      const available = height - (offset === null ? ch + gap : 0);
      const desired = top + Math.max(edge, (available - rect.height) / 2);
      if (Math.abs(rect.top - desired) > 1) {
        window.scrollTo({ top: scrollY + rect.top - desired, behavior: "instant" });
        rect = target.getBoundingClientRect();
      }
    }
    let high = Math.max(top + 3, rect.top - 5);
    let low = Math.min(bottom - 3, rect.bottom + 5);
    const left = Math.max(3, rect.left - 5);
    const right = Math.min(width - 3, rect.right + 5);
    if (offset !== null) {
      x = offset;
      y = rect.top + (rect.height - ch) / 2;
    } else {
      x = rect.left + (rect.width - cw) / 2;
      const up = rect.top - top;
      const down = bottom - rect.bottom;
      if (down >= ch + gap + edge || down >= up) {
        y = Math.min(bottom - ch - edge, rect.bottom + gap);
        low = Math.min(low, y - gap + 5);
      } else {
        y = Math.max(top + edge, rect.top - gap - ch);
        high = Math.max(high, y + ch + gap - 5);
      }
    }
    Object.assign(frame.style, {
      left: left + "px", top: high + "px", width: (right - left) + "px", height: Math.max(0, low - high) + "px",
    });
  }
  Object.assign(card.style, {
    left: clamp(x, edge, width - edge - cw) + "px",
    top: clamp(y, top + edge, bottom - edge - ch) + "px",
  });
}
