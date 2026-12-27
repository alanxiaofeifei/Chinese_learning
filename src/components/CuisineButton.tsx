import { lazy, Suspense, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router";
import { foodClips } from "../../content/foodClips.ts";
import { Icon } from "./Icon.tsx";
import { Overlay } from "./Overlay.tsx";
import { Ui, useText } from "./Ui.tsx";
import "../food-entry.css";

const Menu = lazy(() => import("./FoodMenu.tsx").catch(() => ({ default: Missing })));

function Missing() {
  return <p className="empty" role="alert"><Ui zh="菜单没加载好，关掉窗口可以接着聊。" en="Menu unavailable. Close to keep talking." vi="Chưa tải được thực đơn. Đóng cửa sổ để trò chuyện tiếp." /></p>;
}

/** 预习和开聊共用。菜单在原页展开，课堂保留题号和黑板。 */
export function CuisineButton() {
  const [open, setOpen] = useState(false);
  const text = useText();
  return (
    <>
      <button type="button" id="cuisine-menu" aria-haspopup="dialog" onClick={(e) => {
        e.currentTarget.focus({ preventScroll: true });
        setOpen(true);
      }}>
        <span className="menu-images" aria-hidden="true">
          {["chuan", "zhe", "su"].map((id) => <img key={id} src={"/dishes/" + id + "-small.webp"} alt="" width="84" height="56" />)}
        </span>
        <Ui zh="打开八大菜系图菜单" en="Explore eight cuisines" vi="Mở thực đơn 8 trường phái" />
        <Icon name="arrow" />
      </button>
      {open && createPortal(
        <Overlay className="food-dialog" label={text("八大菜系图菜单", "Eight cuisines", "Tám trường phái ẩm thực")} onClose={() => setOpen(false)}>
          <Suspense fallback={<p className="empty" role="status"><Ui zh="正在上菜…" en="Serving up…" vi="Đang dọn món…" /></p>}>
            <Menu />
          </Suspense>
        </Overlay>,
        document.body,
      )}
    </>
  );
}

const clips = {
  hotpot: { zh: "重庆火锅", en: "Hot pot", vi: "Lẩu Trùng Khánh" },
  roujiamo: { zh: "西安肉夹馍", en: "Roujiamo", vi: "Bánh kẹp thịt Tây An" },
  tofu: { zh: "麻婆豆腐", en: "Mapo tofu", vi: "Đậu phụ Ma Bà" },
  cuisine: { zh: "聊中餐", en: "Chinese food", vi: "Món Hoa" },
};

/** 另写的对话没有借用采访配音。相关片段可单独选听。 */
export function FoodVoices({ topicId }: { topicId: string }) {
  const choices = foodClips.get(topicId);
  if (!choices) return null;
  return (
    <div className="food-voices" id="food-voices" tabIndex={-1}>
      <strong><Ui inline zh="原声跟读" en="Shadow a clip" vi="Nói đuổi theo bản gốc" /></strong>
      {choices.map((id) => <Link key={id} className="button shadow-entry" to={"/shadow/" + id} state={{ foodTopic: topicId }}>
        <Icon name="volume" /><Ui {...clips[id]} />
      </Link>)}
    </div>
  );
}
