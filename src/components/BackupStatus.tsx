import { Ui } from "./Ui.tsx";
import { useEffect, useState } from "react";
import { overdue, readStatus, RETAIN, type WeeklyStatus } from "../../shared/weekly.ts";
import { api } from "../api.ts";

export function BackupStatus({ today }: { today: string }) {
  const [last, setLast] = useState<WeeklyStatus | null>();
  useEffect(() => {
    let active = true;
    void api("GET", "/backup-status")
      .then((reply) => { if (active) setLast(readStatus(reply, today)); })
      .catch(() => { if (active) setLast(null); });
    return () => { active = false; };
  }, [today]);
  if (last === undefined) return null;
  const late = !last || overdue(last, today);
  return (
    <p className={late ? "backup-note danger" : "backup-note muted"} role="status">
      {last && <Ui zh={`最近一次周备份 · ${last.monday} 这一周，已保留 ${last.retained} / ${RETAIN} 份。`}
        en={`Latest backup · week of ${last.monday}. Kept ${last.retained} / ${RETAIN}.`}
        vi={`Sao lưu mới nhất · tuần từ ${last.monday}. Đã giữ ${last.retained} / ${RETAIN} bản.`} />}
      {late && <> <Ui zh="暂未确认最近一周的备份。" en="This week’s backup is unconfirmed." vi="Chưa xác nhận sao lưu tuần này." />{" "}
        <a href="https://github.com/alanxiaofeifei/Chinese_learning/actions/workflows/weekly.yml" referrerPolicy="no-referrer"><Ui inline zh="备份任务" en="Check backups" vi="Kiểm tra bản sao lưu" /></a></>}
    </p>
  );
}
