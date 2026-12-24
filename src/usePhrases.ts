import { useRef, useState } from "react";
import type { Session } from "../shared/types.ts";
import { api } from "./api.ts";
import { useData } from "./data.tsx";

interface Change {
  zh: string;
  checked: boolean;
}

function apply(phrases: string[], { zh, checked }: Change) {
  const rest = phrases.filter((p) => p !== zh);
  return checked ? [...rest, zh] : rest;
}

/** 点击立刻显示，按点击顺序写入。失败只撤掉那一次，不丢后面点的句子。 */
export function usePhrases(session: Session, coach: boolean) {
  const { act } = useData();
  const [mine, setMine] = useState(session.phrasesUsed);
  const [saving, setSaving] = useState(false);
  const queue = useRef<Change[]>([]);
  const confirmed = useRef(session.phrasesUsed);

  async function change(zh: string, checked: boolean) {
    const pending = queue.current;
    pending.push({ zh, checked });
    setMine(pending.reduce(apply, confirmed.current));
    if (pending.length > 1) return;
    setSaving(true);
    while (pending.length) {
      const phrasesUsed = apply(confirmed.current, pending[0]!);
      await act(async () => {
        await api("PATCH", `/sessions/${session.id}`, { phrasesUsed });
        confirmed.current = phrasesUsed;
      });
      pending.shift();
      setMine(pending.reduce(apply, confirmed.current));
    }
    setSaving(false);
  }

  return { used: coach ? mine : session.phrasesUsed, change, saving };
}
