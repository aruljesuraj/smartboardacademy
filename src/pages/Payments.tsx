import { useEffect, useState } from 'react';
import { collection, deleteDoc, doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ROLES, useSession } from '../lib/session';
import type { Access, PayReq, PaySettings, Profile, Staff } from '../lib/types';
import { okUrl } from '../lib/util';
import { HeroSmall, Page } from '../App';
import { Loading, useToast } from '../components/ui';

function useCol<T>(name: string, on: boolean) {
  const [v, setV] = useState<Record<string, T> | null>(null);
  useEffect(() => {
    if (!on) return;
    return onSnapshot(collection(db, name), (s) => { const m: Record<string, T> = {}; s.forEach((d) => { m[d.id] = d.data() as T; }); setV(m); }, () => setV({}));
  }, [name, on]);
  return v;
}

export default function Payments() {
  const s = useSession();
  const hero = <HeroSmall title="Payments & members" sub="Set your price and UPI ID, approve payments, approve teachers and see who has joined." />;
  if (!s.ready || !s.profileLoaded) return <Page hero={hero}><Loading /></Page>;
  if (!s.admin) return <Page hero={hero}><div className="note" style={{ margin: '28px 0' }}>Only academy admins can manage payments and members.</div></Page>;
  return <Page hero={hero}><Admin /></Page>;
}

function Admin() {
  const s = useSession();
  const toast = useToast();
  const reqs = useCol<PayReq>('payreq', true);
  const accs = useCol<Profile>('users', true);
  const acs = useCol<Access>('access', true);
  const staff = useCol<Staff>('staff', true);
  const [P, setP] = useState<PaySettings>({});
  useEffect(() => { setP(s.paySettings || {}); }, [s.paySettings]);

  if (!reqs || !accs || !acs || !staff) return <Loading />;
  const A = acs;
  const pend = Object.values(reqs).filter((r) => !A[r.uid] || r.at > (A[r.uid].at || 0)).sort((a, b) => b.at - a.at);
  const users = Object.values(accs).sort((a, b) => (b.created || 0) - (a.created || 0));
  const cnt = (k: string) => users.filter((a) => a.role === k).length;
  const approved = (uid: string) => A[uid]?.status === 'approved';
  const paid = users.filter((a) => approved(a.uid)).length;
  const waitingTeachers = users.filter((u) => u.role === 'teacher' && !staff[u.uid]?.teacher && !staff[u.uid]?.admin);

  const saveSettings = async () => {
    const v: PaySettings = { upi: (P.upi || '').trim(), payee: (P.payee || '').trim().slice(0, 60), amount: Math.round(+(P.amount || 0)), link: (P.link || '').trim(), what: (P.what || '').trim().slice(0, 160) };
    if (v.upi && !/^[\w.-]{2,}@[a-zA-Z][\w]{1,}$/.test(v.upi)) return toast('That UPI ID does not look right');
    if (v.link && !okUrl(v.link)) return toast('The payment link must start with https://');
    if (!v.amount) return toast('Enter the price');
    if (!v.upi && !v.link) return toast('Add a UPI ID or a payment link');
    try { await setDoc(doc(db, 'settings', 'pay'), v); toast('Payment settings saved'); } catch { toast('Could not save'); }
  };
  const setAcc = async (uid: string, status: Access['status'], extra: Partial<Access> = {}) => {
    try { await setDoc(doc(db, 'access', uid), { status, at: Date.now(), ...extra }); toast(status === 'approved' ? 'Access given' : 'Updated'); } catch { toast('Could not update'); }
  };
  const setTeacher = async (u: Profile, on: boolean) => {
    try {
      if (on) await setDoc(doc(db, 'staff', u.uid), { teacher: true, name: u.name }, { merge: true });
      else if (staff[u.uid]?.admin) await setDoc(doc(db, 'staff', u.uid), { teacher: false }, { merge: true });
      else await deleteDoc(doc(db, 'staff', u.uid));
      toast(on ? u.name + ' can now set papers and add links' : 'Teacher rights removed');
    } catch { toast('Could not update'); }
  };
  const f = (k: keyof PaySettings) => ({ value: String(P[k] ?? ''), onChange: (e: React.ChangeEvent<HTMLInputElement>) => setP({ ...P, [k]: e.target.value }) });

  return (
    <div style={{ margin: '28px 0 56px' }}>
      <div className="stats" style={{ marginTop: 0 }}>
        <div><span className="small mute">Students</span><b>{cnt('student')}</b></div><div><span className="small mute">Parents</span><b>{cnt('parent')}</b></div>
        <div><span className="small mute">Teachers</span><b>{cnt('teacher')}</b></div><div><span className="small mute">Paid members</span><b>{paid}</b></div>
      </div>
      <div className="card"><h2>Payment settings</h2><p className="mute">Students pay you directly by UPI. You check your bank or UPI app, then approve them below.</p>
        <div className="grid2"><div><label htmlFor="pupi">Your UPI ID</label><input id="pupi" placeholder="smartboard@okhdfcbank" {...f('upi')} /></div><div><label htmlFor="ppay">Name shown to payers</label><input id="ppay" placeholder="Smart Board Academy" {...f('payee')} /></div></div>
        <div className="grid2"><div><label htmlFor="pamt">Price for all lectures (₹)</label><input id="pamt" type="number" min={1} placeholder="999" {...f('amount')} /></div><div><label htmlFor="plink">Online payment link (optional, https)</label><input id="plink" placeholder="https://rzp.io/l/…" {...f('link')} /></div></div>
        <label htmlFor="pwhat">What students get (optional)</label><input id="pwhat" placeholder="All Physics, Chemistry, Biology and Maths lectures for one year" {...f('what')} />
        <div className="bar"><button className="hot" onClick={saveSettings}>Save settings</button></div>
      </div>

      <h2 style={{ marginTop: 30 }}>Waiting for approval ({pend.length})</h2>
      {pend.length ? <table className="stack"><thead><tr><th>Student</th><th>Reference</th><th className="num">Amount</th><th>Sent</th><th></th></tr></thead><tbody>
        {pend.map((r) => <tr key={r.uid}><td><b>{r.name}</b><br /><span className="small mute">{r.contact}</span></td><td>{r.txn}</td><td className="num">₹{r.amount}</td><td className="small">{new Date(r.at).toLocaleString()}</td>
          <td><div className="bar" style={{ margin: 0 }}><button className="hot" onClick={() => setAcc(r.uid, 'approved', { txn: r.txn, amount: r.amount })}>Approve</button><button onClick={() => setAcc(r.uid, 'rejected', { txn: r.txn })}>Reject</button></div></td></tr>)}
      </tbody></table> : <div className="note">No payments waiting. New ones appear here the moment students tap “I have paid”.</div>}

      <h2 style={{ marginTop: 30 }}>Teachers waiting for approval ({waitingTeachers.length})</h2>
      {waitingTeachers.length ? <table className="stack"><thead><tr><th>Name</th><th>Phone / email</th><th>Joined</th><th></th></tr></thead><tbody>
        {waitingTeachers.map((u) => <tr key={u.uid}><td><b>{u.name}</b></td><td>{u.phone || u.email}</td><td className="small">{new Date(u.created).toLocaleDateString()}</td>
          <td><button className="hot" onClick={() => setTeacher(u, true)}>Approve as teacher</button></td></tr>)}
      </tbody></table> : <div className="note">No teachers waiting. Teachers who sign up appear here.</div>}

      <h2 style={{ marginTop: 30 }}>Members ({users.length})</h2>
      {users.length ? <table className="stack"><thead><tr><th>Name</th><th>Phone / email</th><th>Role</th><th>Lectures</th><th></th></tr></thead><tbody>
        {users.map((a) => {
          const ok = approved(a.uid), st = staff[a.uid];
          return <tr key={a.uid}>
            <td><b>{a.name}</b><br /><span className="small mute">Joined {new Date(a.created || 0).toLocaleDateString()}</span></td>
            <td>{a.phone || a.email}</td>
            <td>{ROLES[a.role] || a.role}{st?.admin ? ' · Admin' : st?.teacher ? ' · Approved' : ''}</td>
            <td>{st?.teacher || st?.admin ? '—' : ok ? <span className="chip on">Full access</span> : <span className="chip">Free videos</span>}</td>
            <td><div className="bar" style={{ margin: 0 }}>
              {!(st?.teacher || st?.admin) && <button onClick={() => setAcc(a.uid, ok ? 'removed' : 'approved', { by: 'manual' })}>{ok ? 'Remove access' : 'Give access'}</button>}
              {a.role === 'teacher' && st?.teacher && a.uid !== s.user!.uid && <button onClick={() => setTeacher(a, false)}>Remove teacher rights</button>}
            </div></td>
          </tr>;
        })}
      </tbody></table> : <div className="note">No one has signed up yet.</div>}
      <p className="small mute" style={{ marginTop: 14 }}>Admins are set in the Firebase console (see README, “Make yourself admin”). Your user ID: <code>{s.user!.uid}</code></p>
    </div>
  );
}
