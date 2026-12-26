import { Ui } from "./Ui.tsx";
import { useState } from "react";
import { MAX_SECONDS, mistakeSlot, phraseSlot } from "../../shared/voice.ts";
import type { Mistake } from "../../shared/types.ts";
import { useData } from "../data.tsx";
import { Voice } from "./Voice.tsx";

export function ExampleAudio({ slot, revision, text }: { slot: string; revision?: string; text: string }) {
  const { snap } = useData();
  const [open, setOpen] = useState(false);
  if (!snap) return null;
  const saved = snap.recordings?.some((r) => r.slot === slot);
  if (!saved && snap.role !== "coach") return null;
  return (
    <details className="example-audio" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>{saved ? <Ui inline zh="听示范" en="Listen" vi="Nghe mẫu" /> : <Ui inline zh="录示范音" en="Record example" vi="Thu âm mẫu" />}</summary>
      {open && (
        <Voice key={revision ?? slot} owner="coach" slot={slot} reference={"示范句 · " + text} seconds={MAX_SECONDS} correction={revision}
          label={{ zh: "教练示范", en: "Coach's example", vi: "Giọng mẫu của người hướng dẫn" }} />
      )}
    </details>
  );
}

export function NoteAudio({ note }: { note: Mistake }) {
  return note.targetTopicId
    ? <ExampleAudio text={note.better} slot={phraseSlot(note.targetTopicId, note.better)} />
    : <ExampleAudio text={note.better} slot={mistakeSlot(note.id)} revision={note.better} />;
}
