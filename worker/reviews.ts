import type { Role } from "../shared/types.ts";

// 查最后一次实际评分（包括已撤销的），否则连续点撤销会一直倒退。
// 只让评分人撤自己的最后一笔。旧评分、已删除、之后又复发都不能撤。
const eligible = `FROM reviews r JOIN mistakes m ON m.id = r.mistake_id
  WHERE r.id = (SELECT id FROM reviews ORDER BY reviewed_at DESC, rowid DESC LIMIT 1)
    AND r.rated_by = ?1 AND r.reviewed_on = ?2 AND r.reviewed_at IS NOT NULL
    AND r.previous_box IS NOT NULL AND r.previous_due_on IS NOT NULL
    AND r.undone_at IS NULL AND m.deleted_at IS NULL
    AND NOT EXISTS (SELECT 1 FROM relapses a WHERE a.mistake_id = m.id AND a.occurred_at >= r.reviewed_at)`;

export function undoable(db: D1Database, role: Role, today: string) {
  return db.prepare("SELECT r.id " + eligible).bind(role, today);
}

export async function undoReview(db: D1Database, role: Role, today: string, at: string, id: string) {
  const [, update] = await db.batch([
    db.prepare(`UPDATE mistakes SET (box, due_on) =
      (SELECT previous_box, previous_due_on FROM reviews WHERE id = ?3)
      WHERE id = (SELECT m.id ${eligible} AND r.id = ?3)`).bind(role, today, id),
    db.prepare(`UPDATE reviews SET undone_at = ?4
      WHERE id = (SELECT r.id ${eligible} AND r.id = ?3)`).bind(role, today, id, at),
  ]);
  return update!.meta.changes === 1;
}
