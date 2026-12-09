import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db, firebaseConfigured } from './firebase';
import type { Access, PayReq, PaySettings, Profile, Staff } from './types';

export interface Session {
  ready: boolean;          // auth state known
  user: User | null;       // Firebase user (signed in)
  profile: Profile | null; // users/{uid}; null if signed in but profile not created yet
  profileLoaded: boolean;
  staff: Staff | null;
  teacher: boolean;        // may add links and build papers
  admin: boolean;          // may manage payments, members and teacher rights
  access: Access | null;
  payreq: PayReq | null;
  paySettings: PaySettings | null;
  paid: boolean;
  logout: () => Promise<void>;
}

const Ctx = createContext<Session | null>(null);
export const useSession = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error('SessionProvider missing');
  return s;
};

/** Live subscription to one document; returns undefined until the first snapshot. */
function useDoc<T>(path: string | null): T | null | undefined {
  const [v, setV] = useState<T | null | undefined>(undefined);
  useEffect(() => {
    if (!path || !firebaseConfigured) { setV(path ? null : undefined); return; }
    setV(undefined);
    return onSnapshot(
      doc(db, path),
      (s) => setV(s.exists() ? (s.data() as T) : null),
      () => setV(null),
    );
  }, [path]);
  return v;
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(!firebaseConfigured);
  useEffect(() => {
    if (!firebaseConfigured) return;
    return onAuthStateChanged(auth, (u) => { setUser(u); setReady(true); });
  }, []);
  const uid = user?.uid ?? null;
  const profile = useDoc<Profile>(uid && `users/${uid}`);
  const staff = useDoc<Staff>(uid && `staff/${uid}`);
  const access = useDoc<Access>(uid && `access/${uid}`);
  const payreq = useDoc<PayReq>(uid && `payreq/${uid}`);
  const paySettings = useDoc<PaySettings>('settings/pay');
  const admin = !!staff?.admin;
  const teacher = admin || !!staff?.teacher;
  const s: Session = {
    ready,
    user,
    profile: profile ?? null,
    profileLoaded: !uid || profile !== undefined,
    staff: staff ?? null,
    teacher,
    admin,
    access: access ?? null,
    payreq: payreq ?? null,
    paySettings: paySettings ?? null,
    paid: access?.status === 'approved',
    logout: async () => {
      Object.keys(localStorage).filter((k) => k.startsWith('sb_run_')).forEach((k) => localStorage.removeItem(k));
      await signOut(auth);
    },
  };
  return <Ctx.Provider value={s}>{children}</Ctx.Provider>;
}

export const HOMEOF: Record<string, string> = { student: '/lectures', parent: '/results', teacher: '/practice' };
export const ROLES: Record<string, string> = { student: 'Student', parent: 'Parent', teacher: 'Teacher' };
