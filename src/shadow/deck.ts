import { classroomUrl } from "../classroom.ts";
import type { Role } from "../../shared/types.ts";
import { phraseSlot, type Recording } from "../../shared/voice.ts";
import { questionSlot, textSlot, type PrivateText } from "../../shared/shadow.ts";
import type { Line, Topic } from "../../content/types.ts";
import { matchVoice, type Passage } from "../../content/shadow.ts";

export interface Sentence {
  zh: string;
  translation?: Pick<Line, "en" | "vi">;
  src: string;
  duration?: number;
  slot?: string;
  record?: Recording;
  source?: Passage;
}

export interface Deck {
  title: Line;
  picture: string;
  tip?: Line;
  lines: Sentence[];
  book?: PrivateText;
  lesson?: string;
  owner?: Role;
}

const art: Record<string, string> = {
  hotpot: "hotpot-client", tofu: "eight-cuisines", cuisine: "tea-house", roujiamo: "boss-xian-snacks",
  shot: "three-hosts", team: "pin-trade", shop: "live-shop", cinema: "shadow-play",
};

export const cover = (p: Passage) => art[p.id] ?? "conversation";

export function nativeDeck(p: Passage): Deck {
  return {
    title: p.title, picture: cover(p), tip: p.tip,
    lines: p.lines.map((l) => ({ zh: l.zh, translation: l, src: l.src, source: p, duration: (l.end - l.start) * 1000 })),
  };
}

function voice(zh: string, slot: string, recordings: Map<string, Recording>, translation?: Line): Sentence {
  const record = recordings.get(slot);
  const match = matchVoice(zh);
  return {
    zh, slot, record, translation: translation ?? match?.line,
    src: record ? classroomUrl("/api/recordings/" + record.id) : match?.line.src ?? "",
    source: record ? undefined : match?.passage,
    duration: record?.durationMs ?? (match ? (match.line.end - match.line.start) * 1000 : undefined),
  };
}

export function importedDeck(book: PrivateText): Deck {
  const recordings = new Map(book.recordings.map((r) => [r.slot, r]));
  return {
    title: { zh: book.title, en: "", vi: "" }, picture: "notebook", book,
    lines: book.lines.map((line, i) => voice(line, textSlot(book.id, i), recordings)),
  };
}

export function lessonDeck(topic: Topic, saved: Recording[]): Deck {
  const recordings = new Map(saved.map((r) => [r.slot, r]));
  return {
    title: topic.title, picture: topic.id, lesson: topic.id, owner: "coach",
    lines: [
      ...topic.openers.map((l) => voice(l.zh, questionSlot(topic.id, l.zh), recordings, l)),
      ...topic.phrases.map((l) => voice(l.zh, phraseSlot(topic.id, l.zh), recordings, l)),
    ],
  };
}
