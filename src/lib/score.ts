import type { Attempt, Key, Paper, RankRow, SecScore } from './types';
import { secs, sha } from './util';

export interface Scored { score: number; max: number; right: number; wrong: number; skip: number; bySec: SecScore[] }

/** Score one attempt against the answer key. Numerical questions carry no negative marks. */
export function scoreAttempt(p: Pick<Paper, 'qs' | 'pos' | 'neg' | 'sec'>, key: Key[], ans: Attempt['ans']): Scored {
  const bySec = secs(p).map(() => ({ score: 0, right: 0, wrong: 0 }));
  let score = 0, right = 0, wrong = 0, skip = 0;
  p.qs.forEach((q, i) => {
    const a = ans[i], b = bySec[q.s] || bySec[0];
    if (a == null || a === '') { skip++; return; }
    const ok = q.type === 'num' ? Math.abs(+a - key[i]) < 1e-6 : a === key[i];
    if (ok) { right++; score += p.pos; b.right++; b.score += p.pos; }
    else { wrong++; b.wrong++; if (q.type !== 'num') { score -= p.neg; b.score -= p.neg; } }
  });
  return { score, max: p.qs.length * p.pos, right, wrong, skip, bySec };
}

/** Rank by score (high first), then by time taken (fast first). Equal scores share a rank. */
export async function rankList(rows: (Attempt & Scored)[]): Promise<RankRow[]> {
  const R = [...rows].sort((a, b) => b.score - a.score || a.taken - b.taken);
  let r = 0, prev: number | null = null;
  return Promise.all(R.map(async (a, i) => {
    if (a.score !== prev) { r = i + 1; prev = a.score; }
    return { uid: a.uid, name: a.name, score: a.score, max: a.max, rank: r, right: a.right, wrong: a.wrong, ph: await sha(String(a.phone || '').replace(/\D/g, '').slice(-10)) };
  }));
}
