import { ListeningButton } from "../components/ListeningButton.tsx";
import { Ui, useText } from "../components/Ui.tsx";
import { ExpressionButton } from "../components/ExpressionButton.tsx";
import { Link } from "react-router";
import { FLOORS, TOPICS } from "../../content/index.ts";
import { PHRASES_FOR_STAR, recommendTopic } from "../../shared/rewards.ts";
import { Building } from "../components/Building.tsx";
import { FilmButton } from "../components/FilmButton.tsx";
import { Gloss } from "../components/Zh.tsx";
import { useData } from "../data.tsx";

export function TopicsPage() {
  const { snap } = useData();
  const text = useText();
  const sessions = snap?.sessions ?? [];
  const next = snap && recommendTopic(TOPICS, sessions);
  return (
    <>
      <div className="map-title">
        <h1><Ui zh="看图选话题" en="Choose a topic" vi="Chọn chủ đề" /></h1>
        <ListeningButton />
        <FilmButton />
        <ExpressionButton />
        {snap?.role === "coach" && <Link to="/corrections"><Ui zh={`待改清单（${snap.issues?.length ?? 0}）`} en="Reports" vi="Danh sách lỗi" /></Link>}
      </div>
      <p className="map-intro">点一张图，先看看聊什么。
        <Gloss line={{ en: "Tap a picture to preview a topic.", vi: "Chạm vào tranh để xem trước chủ đề." }} />
      </p>
      <nav className="floor-jump" aria-label={text("按楼层找话题", "Floors", "Chọn tầng")}>
        {FLOORS.map(({ floor, name }) => (
          <a key={floor} href={"#floor-" + floor} aria-label={text(floor + " 楼 · " + name.zh, "Floor " + floor + " · " + name.en, "Tầng " + floor + " · " + name.vi)}>
            <strong>{floor} 楼</strong><Ui {...name} />
          </a>
        ))}
      </nav>
      <details className="map-guide">
        <summary>怎样亮灯、拿星星？<Gloss line={{ en: "How do I earn stars?", vi: "Làm sao để nhận sao?" }} /></summary>
        <p>聊完一个话题，亮一扇窗。聊完得一颗星，用上 {PHRASES_FOR_STAR} 句地道说法得一颗，完成今天的复习再得一颗。</p>
        <Gloss line={{
          en: "Finish a topic to light a window. One star for talking, one for using three target phrases, one for clearing your reviews.",
          vi: "Nói xong một chủ đề là sáng một ô cửa. Một sao cho việc nói, một sao khi dùng ba câu mẫu, một sao khi ôn hết câu đến hạn.",
        }} />
      </details>
      <Building sessions={sessions} nextId={next?.id} />
    </>
  );
}
