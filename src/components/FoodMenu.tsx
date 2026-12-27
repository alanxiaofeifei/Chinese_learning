import { useLayoutEffect, useRef, useState } from "react";
import { dishes, type MenuDish } from "../../content/cuisines.ts";
import { MarkLine } from "./FlagLine.tsx";
import { Icon } from "./Icon.tsx";
import { Ui, useText } from "./Ui.tsx";
import { Gloss, Zh } from "./Zh.tsx";
import "../food.css";

function Detail({ index, change }: { index: number; change: (i: number | null) => void }) {
  const dish = dishes[index]!;
  const [shown, show] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const sample = useRef<HTMLDivElement>(null);
  const text = useText();
  useLayoutEffect(() => {
    const el = title.current!;
    el.focus({ preventScroll: true });
  }, []);
  useLayoutEffect(() => {
    if (shown) sample.current?.scrollIntoView({ block: "nearest" });
  }, [shown]);

  function line(part: Exclude<keyof MenuDish, "id">) {
    const value = dish[part];
    return (
      <div className={"menu-line menu-" + part}>
        <div>
          {part === "dish" ? <h3 ref={title} tabIndex={-1}><Zh>{value.zh}</Zh></h3> : <Zh>{value.zh}</Zh>}
          <Gloss line={value} />
        </div>
        <MarkLine topicId="eight-cuisines" lineKey={part + "-" + index} line={value} />
      </div>
    );
  }
  return (
    <>
      <div className="menu-switch">
        <button type="button" onClick={() => change(null)}><Icon name="book" /><Ui zh="看菜单" en="Menu" vi="Thực đơn" /></button>
        <span>{index + 1} / {dishes.length}</span>
        <button type="button" onClick={() => change((index + 1) % dishes.length)}><Ui zh="下一道" en="Next" vi="Món sau" /><Icon name="arrow" /></button>
      </div>
      <div className="menu-detail menu-scroll">
        <div>
          <img className="menu-photo" src={"/dishes/" + dish.id + ".webp"} width="480" height="320" alt={text(dish.dish.zh, dish.dish.en, dish.dish.vi)} />
          {line("dish")}
          {line("cuisine")}
        </div>
        <div className="menu-dialogue">
          {line("taste")}
          <section aria-label={text("轮到你了", "Your turn", "Đến lượt bạn")}>
            <strong><Ui inline zh="你会怎么接？" en="Your turn" vi="Bạn đáp sao?" /></strong>
            {line("ask")}
            <button type="button" className="primary" aria-expanded={shown} onClick={() => show(!shown)}>
              <Icon name="talk" />
              {shown ? <Ui zh="收起示例" en="Hide reply" vi="Ẩn câu mẫu" /> : <Ui zh="看接话示例" en="Show a reply" vi="Xem câu đáp mẫu" />}
            </button>
            {shown && <div ref={sample} role="status">{line("answer")}</div>}
          </section>
        </div>
      </div>
    </>
  );
}

export default function FoodMenu() {
  const [chosen, set] = useState<number | null>(null);
  const [guess, hide] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  const previous = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (chosen !== null || previous.current === null) return;
    const tile = grid.current?.querySelectorAll("button")[previous.current];
    tile?.focus({ preventScroll: true });
    tile?.scrollIntoView({ block: "nearest" });
  }, [chosen]);

  function choose(i: number | null) {
    if (i !== null) previous.current = i;
    set(i);
  }

  return (
    <div className="food-menu">
      {chosen !== null ? <Detail key={chosen} index={chosen} change={choose} /> : (
        <>
          <h2><Ui inline zh="八大菜系" en="Eight cuisines" vi="Tám trường phái ẩm thực" /></h2>
          <div className="menu-scroll">
            <div className="menu-intro">
              <p>
                {guess
                  ? <Ui zh="看图猜菜名，点图揭晓。" en="Name the dish, then tap to check." vi="Đoán tên món rồi bấm vào ảnh để xem." />
                  : <Ui zh="点一道菜，练一句接话。" en="Pick a dish and try a reply." vi="Chọn một món rồi thử đáp một câu." />}
              </p>
              <button type="button" aria-pressed={guess} onClick={() => hide(!guess)}><Ui zh="看图猜菜" en="Guess the dish" vi="Đoán món ăn" /></button>
            </div>
            <div className="dish-grid" ref={grid}>
              {dishes.map(({ id, dish, cuisine }, i) => (
                <button type="button" key={id} onClick={() => choose(i)}>
                  <span className="tile-art"><img src={"/dishes/" + id + "-small.webp"} width="240" height="160" alt="" /></span>
                  {guess ? <strong><Ui zh={"第 " + (i + 1) + " 道"} en={"Dish " + (i + 1)} vi={"Món " + (i + 1)} /></strong> : (
                    <span className="tile-copy">
                      <span className="tile-area"><Ui {...cuisine} /></span>
                      <strong><Zh>{dish.zh}</Zh></strong>
                      <Gloss line={dish} />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
