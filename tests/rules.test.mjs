// Firestore security-rules tests. Run: npm run test:rules  (needs Java for the emulator)
import { readFileSync } from 'node:fs';
import { after, before, beforeEach, test } from 'node:test';
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing';
import { collection, deleteDoc, doc, getDoc, getDocs, query, setDoc, updateDoc, where } from 'firebase/firestore';

let env;
const as = (uid) => (uid ? env.authenticatedContext(uid) : env.unauthenticatedContext()).firestore();
const seed = (f) => env.withSecurityRulesDisabled((c) => f(c.firestore()));

before(async () => {
  env = await initializeTestEnvironment({ projectId: 'demo-sba', firestore: { rules: readFileSync('firestore.rules', 'utf8') } });
});
after(() => env.cleanup());
beforeEach(async () => {
  await env.clearFirestore();
  await seed(async (db) => {
    await setDoc(doc(db, 'staff/admin'), { admin: true });
    await setDoc(doc(db, 'staff/t1'), { teacher: true });
    await setDoc(doc(db, 'access/paid'), { status: 'approved', at: 1 });
    await setDoc(doc(db, 'linkMeta/lectures-phy-11-0-1'), { note: '', locked: true });
    await setDoc(doc(db, 'links/lectures-phy-11-0-1'), { url: 'https://x/paid', locked: true });
    await setDoc(doc(db, 'links/lectures-phy-11-0-0'), { url: 'https://x/free', locked: false });
    await setDoc(doc(db, 'papers/p1'), { id: 'p1', owner: 't1', published: false, qs: [{ s: 0, type: 'mcq', q: 'q', o: ['a', 'b', 'c', 'd'] }] });
    await setDoc(doc(db, 'paperKeys/p1'), { owner: 't1', a: [1] });
  });
});

const attempt = (uid, extra = {}) => ({ pid: 'p1', owner: 't1', uid, ans: [1], taken: 10, at: 1, ...extra });

test('students cannot make themselves admin or teacher', async () => {
  await assertFails(setDoc(doc(as('s1'), 'staff/s1'), { admin: true }));
  await assertFails(setDoc(doc(as('t1'), 'staff/s1'), { teacher: true }));
  await assertSucceeds(setDoc(doc(as('admin'), 'staff/s1'), { teacher: true }));
});

test('profiles are private to their owner and admins', async () => {
  await assertSucceeds(setDoc(doc(as('s1'), 'users/s1'), { uid: 's1', name: 'Asha', role: 'student', created: 1 }));
  await assertFails(setDoc(doc(as('s1'), 'users/s2'), { uid: 's2', name: 'X', role: 'student', created: 1 }));
  await assertFails(getDoc(doc(as('s2'), 'users/s1')));
  await assertSucceeds(getDocs(collection(as('admin'), 'users')));
  await assertFails(getDocs(collection(as('t1'), 'users')));
});

test('paid lecture links only reach paid members and teachers', async () => {
  await assertFails(getDoc(doc(as('s1'), 'links/lectures-phy-11-0-1')));
  await assertFails(getDocs(collection(as('s1'), 'links')));
  await assertSucceeds(getDocs(query(collection(as('s1'), 'links'), where('locked', '==', false))));
  await assertSucceeds(getDocs(query(collection(as(null), 'links'), where('locked', '==', false))));
  await assertSucceeds(getDocs(collection(as('paid'), 'links')));
  await assertSucceeds(getDocs(collection(as('t1'), 'links')));
  await assertSucceeds(getDocs(collection(as(null), 'linkMeta')));
  await assertFails(setDoc(doc(as('s1'), 'links/x'), { url: 'https://x', locked: false }));
  await assertSucceeds(setDoc(doc(as('t1'), 'links/x'), { url: 'https://x', locked: false }));
});

test('access and payments: students request, only admins approve', async () => {
  await assertSucceeds(setDoc(doc(as('s1'), 'payreq/s1'), { uid: 's1', txn: '123456789012', amount: 999, at: 1 }));
  await assertFails(setDoc(doc(as('s1'), 'access/s1'), { status: 'approved', at: 2 }));
  await assertFails(setDoc(doc(as('t1'), 'access/s1'), { status: 'approved', at: 2 }));
  await assertSucceeds(setDoc(doc(as('admin'), 'access/s1'), { status: 'approved', at: 2 }));
  await assertFails(setDoc(doc(as('s1'), 'settings/pay'), { upi: 'me@upi', amount: 1 }));
  await assertSucceeds(getDoc(doc(as(null), 'settings/pay')));
});

test('answer keys stay hidden from students until results are published', async () => {
  await assertSucceeds(getDoc(doc(as('s1'), 'papers/p1')));
  await assertFails(getDoc(doc(as('s1'), 'paperKeys/p1')));
  await assertFails(getDoc(doc(as('t2'), 'paperKeys/p1')));
  await assertSucceeds(getDoc(doc(as('t1'), 'paperKeys/p1')));
  await assertSucceeds(getDoc(doc(as('admin'), 'paperKeys/p1')));
  await seed((db) => updateDoc(doc(db, 'papers/p1'), { published: true }));
  await assertSucceeds(getDoc(doc(as('s1'), 'paperKeys/p1')));
});

test('only approved teachers create papers, and only their own', async () => {
  await assertFails(setDoc(doc(as('s1'), 'papers/p2'), { owner: 's1', published: false }));
  await assertFails(setDoc(doc(as('t1'), 'papers/p2'), { owner: 'someone', published: false }));
  await assertSucceeds(setDoc(doc(as('t1'), 'papers/p2'), { owner: 't1', published: false }));
  await seed((db) => setDoc(doc(db, 'staff/t2'), { teacher: true }));
  await assertFails(deleteDoc(doc(as('t2'), 'papers/p1')));
  await assertSucceeds(deleteDoc(doc(as('admin'), 'papers/p1')));
});

test('attempts: submit once, cannot self-score, teacher scores', async () => {
  const db = as('s1');
  await assertFails(setDoc(doc(db, 'attempts/p1_s1'), attempt('s1', { score: 999 })));
  await assertFails(setDoc(doc(db, 'attempts/p1_s2'), attempt('s2')));
  await assertFails(setDoc(doc(db, 'attempts/p1_s1'), attempt('s1', { owner: 's1' })));
  await assertSucceeds(setDoc(doc(db, 'attempts/p1_s1'), attempt('s1')));
  await assertFails(setDoc(doc(db, 'attempts/p1_s1'), attempt('s1', { ans: [0] })));
  await assertFails(updateDoc(doc(db, 'attempts/p1_s1'), { score: 4 }));
  await assertSucceeds(getDocs(query(collection(db, 'attempts'), where('uid', '==', 's1'))));
  await assertFails(getDocs(query(collection(as('s2'), 'attempts'), where('pid', '==', 'p1'))));
  const t = as('t1');
  await assertSucceeds(getDocs(query(collection(t, 'attempts'), where('pid', '==', 'p1'), where('owner', '==', 't1'))));
  await assertSucceeds(updateDoc(doc(t, 'attempts/p1_s1'), { scored: true, score: 4, max: 4, right: 1, wrong: 0, skip: 0, bySec: [] }));
  await assertFails(updateDoc(doc(t, 'attempts/p1_s1'), { ans: [0] }));
  await assertSucceeds(setDoc(doc(t, 'results/p1'), { pid: 'p1', list: [] }));
  await assertFails(setDoc(doc(as('s1'), 'results/p1'), { pid: 'p1', list: [] }));
  await seed((d) => updateDoc(doc(d, 'papers/p1'), { published: true }));
  await assertFails(setDoc(doc(as('s3'), 'attempts/p1_s3'), attempt('s3')));
});
