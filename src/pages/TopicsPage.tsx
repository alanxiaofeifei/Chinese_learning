import { Link } from "react-router";
import { TOPICS } from "../../content/index.ts";
import { PHRASES_FOR_STAR, recommendTopic } from "../../shared/rewards.ts";
import { Building } from "../components/Building.tsx";
import { Gloss } from "../components/Zh.tsx";
import { useData } from "../data.tsx";

export function TopicsPage() {
  const { snap } = useData();
  const sessions = snap?.sessions ?? [];
  return (
    <>
      <h1>一层一层往上聊</h1>
      {snap?.role === "coach" && <Link to="/corrections">待改清单（{snap.issues?.length ?? 0}）</Link>}
      <p className="lead">聊完一个话题，亮一扇窗。聊完得一颗星，用上 {PHRASES_FOR_STAR} 句地道说法得一颗，完成今天的复习再得一颗。</p>
      <Gloss
        line={{
          en: "Finish a topic to light a window. One star for talking, one for using three target phrases, one for clearing your reviews.",
          vi: "Nói xong một chủ đề là sáng một ô cửa. Một sao cho việc nói, một sao khi dùng ba câu mẫu, một sao khi ôn hết câu đến hạn.",
        }}
      />
      <Building sessions={sessions} nextId={snap ? recommendTopic(TOPICS, sessions)?.id : undefined} />
    </>
  );
}
