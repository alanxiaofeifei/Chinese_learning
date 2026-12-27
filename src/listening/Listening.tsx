import { useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { lessons, units, type ListeningLesson } from "../../content/listening.ts";
import { Icon } from "../components/Icon.tsx";
import { Ui, useText } from "../components/Ui.tsx";
import { Gloss, Zh } from "../components/Zh.tsx";
import { LanguageToggles, useDisplay } from "../display.tsx";
import { Player } from "./Player.tsx";
import { Reading, Source } from "./Source.tsx";
import "./listening.css";

function Turn({ lesson, next }: { lesson: ListeningLesson; next: () => void }) {
  const { display } = useDisplay();
  const [selection, choose] = useState<number | "read" | null>(null);
  const [reporter, compare] = useState(Boolean(lesson.compare));
  const [example, show] = useState(false);
  const body = useRef<HTMLDivElement>(null);
  const exercise = useRef<HTMLDivElement>(null);
  const { id, transcript } = (reporter && lesson.compare) || lesson;
  const revealed = selection !== null;
  const correct = selection === lesson.answer;
  function answer(choice: number | "read" | null) {
    choose(choice);
    show(false);
    requestAnimationFrame(() => {
      const box = body.current;
      if (!box) return;
      exercise.current?.focus({ preventScroll: true });
      const panelTop = box.closest("dialog")?.getBoundingClientRect().top ?? 0;
      if (box.getBoundingClientRect().top < panelTop) {
        box.scrollIntoView({ block: "start" });
      }
    });
  }

  return (
    <>
      <div className="listen-body" ref={body}>
        <div>
          {lesson.compare && <div className="listen-compare">
            <button type="button" aria-pressed={reporter} onClick={() => compare(true)}>
              <Ui zh="A 播报" en="Newsreader" vi="Người dẫn" />
            </button>
            <button type="button" aria-pressed={!reporter} onClick={() => compare(false)}>
              <Ui zh="B 现场" en="Interview" vi="Trực tiếp" />
            </button>
          </div>}
          <Player key={id} id={id} revealed={revealed} />
          <Source id={id} />
        </div>
        <div className="listen-exercise" ref={exercise} tabIndex={-1}>
          {!revealed ? (
            <>
              <h2><Ui {...lesson.question} /></h2>
              <div className="listen-options">
                {lesson.options.map((option, i) => (
                  <button type="button" key={option.zh} onClick={() => answer(i)}>
                    <span aria-hidden="true">{i + 1}</span>
                    <Ui {...option} />
                  </button>
                ))}
              </div>
              <button type="button" className="link listen-reveal" onClick={() => answer("read")}>
                <Icon name="book" /><Ui inline zh="直接看原话" en="Read the line" vi="Xem lời thoại" />
              </button>
            </>
          ) : (
            <div className="listen-result">
              {selection !== "read" && <p className={correct ? "heard" : "listen-again"} role="status">
                {correct ? <Ui inline zh="听对了" en="You got it" vi="Nghe đúng rồi" /> :
                  <Ui inline zh="再听听这一处" en="Listen for this" vi="Nghe kỹ chỗ này" />}
                {" · "}<Ui inline {...lesson.options[lesson.answer]} />
              </p>}
              <blockquote>
                <Zh>{transcript.zh}</Zh>
                <Gloss line={transcript} />
              </blockquote>
              <p className="listen-focus">
                <strong>{lesson.focus}</strong>
                {display.pinyin && <span lang="zh-Latn">{lesson.sound}</span>}
              </p>
              <p><Ui {...lesson.tip} /></p>
              <button type="button" className="link listen-reset" onClick={() => answer(null)}>
                <Icon name="repeat" /><Ui inline zh="再猜一次" en="Try again" vi="Thử lại" />
              </button>
            </div>
          )}
        </div>
      </div>
      {revealed && (
        <section className="listen-reply">
          <h2><Icon name="talk" /> <Ui inline zh="换你接话" en="Your turn" vi="Đến lượt bạn" /></h2>
          <p><Ui {...lesson.situation} /></p>
          {example && <blockquote><Zh>{lesson.reply.zh}</Zh><Gloss line={lesson.reply} /></blockquote>}
          <div className="row">
            <button type="button" aria-expanded={example} onClick={() => show(!example)}>
              {example ? <Ui zh="收起示例" en="Hide example" vi="Ẩn câu mẫu" /> :
                <Ui zh="看看怎么接" en="Show a reply" vi="Xem câu trả lời" />}
            </button>
            <button type="button" className="primary" onClick={next}>
              <Ui zh="下一题" en="Next" vi="Bài tiếp" /><Icon name="arrow" />
            </button>
          </div>
        </section>
      )}
    </>
  );
}

function Deck({ index, go, dialog }: { index: number; go: (index: number) => void; dialog?: boolean }) {
  const text = useText();
  const lesson = lessons[index]!;
  const top = useRef<HTMLDivElement>(null);
  const Heading = dialog ? "h2" : "h1";
  function move(step: number) {
    go((index + step + lessons.length) % lessons.length);
    top.current?.scrollIntoView({ block: "start" });
    top.current?.focus({ preventScroll: true });
  }
  return (
    <div className="listening">
      <div className="listen-head">
        <Heading><Ui zh="听真人说" en="Real voices" vi="Nghe người thật" /></Heading>
        {dialog ? <LanguageToggles /> :
          <Link to="/topics"><Icon name="previous" /> <Ui inline zh="话题" en="Topics" vi="Chủ đề" /></Link>}
      </div>
      <div className="listen-card">
        <div className="listen-pick" ref={top} tabIndex={-1}>
          <div className="listen-unit" aria-live="polite">
            <strong>{index + 1} / {lessons.length}</strong><Ui inline {...units[lesson.unit]} />
          </div>
          <div>
            <button type="button" aria-label={text("上一题", "Previous", "Bài trước")} onClick={() => move(-1)}><Icon name="previous" /></button>
            <div className="listen-picker">
              <span aria-hidden="true"><Ui inline {...lesson.title} /></span>
              <select aria-label={text("选一题", "Choose a lesson", "Chọn bài")} value={index} onChange={(e) => go(Number(e.target.value))}>
                {Object.entries(units).map(([key, unit]) => (
                  <optgroup label={text(unit.zh, unit.en, unit.vi)} key={key}>
                    {lessons.map(({ title, id, unit }, i) => key === unit && (
                      <option value={i} key={id}>{i + 1}. {text(title.zh, title.en, title.vi)}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
            <button type="button" aria-label={text("下一题", "Next", "Bài tiếp")} onClick={() => move(1)}><Icon name="arrow" /></button>
          </div>
        </div>
        <Turn key={lesson.id} lesson={lesson} next={() => move(1)} />
      </div>
      <Reading />
    </div>
  );
}

export function ListeningPage() {
  const { lesson } = useParams();
  const navigate = useNavigate();
  return <Deck index={Math.max(0, lessons.findIndex((l) => l.id === lesson))}
    go={(i) => void navigate("/listening/" + lessons[i]!.id, { replace: true })} />;
}

export default function ListeningInClass({ topicId }: { topicId: string }) {
  const [index, set] = useState(() => Math.max(0, lessons.findIndex((l) => l.topics.includes(topicId))));
  return <Deck index={index} go={set} dialog />;
}
