import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db, firebaseConfigured } from './firebase';
import type { LinkMeta } from './types';

/**
 * Live lecture/material links.
 * meta: every topic that has a link (note + locked flag) — public, used for progress and lock buttons.
 * urls: the actual URLs this person may open. Paid lecture URLs only reach paid members and teachers
 *       (enforced by firestore.rules, not just hidden in the page).
 */
export function useLinks(full: boolean) {
  const [meta, setMeta] = useState<Record<string, LinkMeta>>({});
  const [urls, setUrls] = useState<Record<string, string>>({});
  useEffect(() => {
    if (!firebaseConfigured) return;
    return onSnapshot(collection(db, 'linkMeta'), (s) => {
      const m: Record<string, LinkMeta> = {};
      s.forEach((d) => { m[d.id] = d.data() as LinkMeta; });
      setMeta(m);
    }, () => {});
  }, []);
  useEffect(() => {
    if (!firebaseConfigured) return;
    const q = full ? collection(db, 'links') : query(collection(db, 'links'), where('locked', '==', false));
    return onSnapshot(q, (s) => {
      const m: Record<string, string> = {};
      s.forEach((d) => { m[d.id] = (d.data() as { url: string }).url; });
      setUrls(m);
    }, () => setUrls({}));
  }, [full]);
  return { meta, urls };
}
