import type { Pattern } from './content';

export type Role = 'student' | 'parent' | 'teacher';

/** users/{uid} — the person's own profile. Role here is only what they chose; rights come from staff/{uid}. */
export interface Profile {
  uid: string;
  name: string;
  role: Role;
  phone?: string; // 10 digits, no +91
  email?: string;
  child?: string; // parent: child's 10-digit mobile
  created: number;
}

/** staff/{uid} — written only by admins. */
export interface Staff {
  teacher?: boolean;
  admin?: boolean;
  name?: string;
}

/** access/{uid} — written only by admins. */
export interface Access {
  status: 'approved' | 'rejected' | 'removed';
  at: number;
  txn?: string;
  amount?: number;
  by?: string;
}

/** payreq/{uid} — the student's own "I have paid" request. */
export interface PayReq {
  uid: string;
  name: string;
  contact: string;
  txn: string;
  amount: number;
  at: number;
}

/** settings/pay — public, admin-written. */
export interface PaySettings {
  upi?: string;
  payee?: string;
  amount?: number;
  link?: string;
  what?: string;
}

/** linkMeta/{key} — public. links/{key} holds the URL and is locked for paid lectures. */
export interface LinkMeta { note: string; locked: boolean }
export interface LinkDoc { url: string; locked: boolean }

/** A question as students see it: no answer. */
export interface Question {
  s: number;
  type: 'mcq' | 'num';
  q: string;
  o?: string[];
}
/** Answer key entry, kept in paperKeys/{id}. mcq: option index; num: value. */
export type Key = number;

/** papers/{id} — readable by signed-in users (it has no answers). */
export interface Paper {
  id: string;
  title: string;
  pattern: Pattern;
  sec: string;
  dur: number;
  pos: number;
  neg: number;
  maxViol: number;
  qs: Question[];
  owner: string;
  created: number;
  published: boolean;
}

/** Editor draft: questions with their answers together. */
export interface DraftQuestion extends Question { a: Key }
export interface Draft extends Omit<Paper, 'qs' | 'owner' | 'created'> {
  qs: DraftQuestion[];
  owner?: string;
  created?: number;
}

export interface SecScore { score: number; right: number; wrong: number }

/** attempts/{paperId}_{uid} — created once by the student, scored by the paper owner. */
export interface Attempt {
  pid: string;
  owner: string; // paper owner uid (lets the teacher query it)
  uid: string;
  title: string;
  name: string;
  email: string;
  phone: string;
  ans: (number | string | null)[]; // only answers that count (saved, or answered & marked)
  taken: number;
  viol: number;
  vlog: string[];
  auto: boolean;
  cam: boolean;
  phoneSeen: number;
  at: number;
  // filled in by the teacher's scoring
  scored?: boolean;
  score?: number;
  max?: number;
  right?: number;
  wrong?: number;
  skip?: number;
  bySec?: SecScore[];
}

export interface RankRow {
  uid: string;
  name: string;
  score: number;
  max: number;
  rank: number;
  right: number;
  wrong: number;
  ph: string; // sha-256 of the 10-digit phone, for parent lookup
}

/** results/{paperId} — published rank list. */
export interface Results {
  pid: string;
  title: string;
  at: number;
  n: number;
  list: RankRow[];
}
