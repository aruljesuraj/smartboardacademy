import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, doc, getDoc, getDocs, onSnapshot, query, updateDoc, where } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useSession } from '../lib/session';
import type { Attempt, Key, Paper, Results as Res } from '../lib/types';
import { fmtT, normPhone, secs, sha } from '../lib/util';
import { HeroSmall, Page } from '../App';
import { Loading, useToast } from '../components/ui';

export default function Results() {
  const s = useSession();
  const parent = s.profile?.role === 'parent';
  const hero = parent
    ? <HeroSmall title="My child's results" sub="Scores and ranks from every published test." />
    : <HeroSmall title="My results" sub="Scores, ranks and answer reviews for every test you take." />;
  let body;
  if (!s.ready || !s.profileLoaded) body = <Loading />;
  else if (!s.user) body = <div className="note" style={{ margin: '28px 0' }}><Link to="/signin" state={{ next: '/results' }}>Sign in</Link> to see your results on any device.</div>;
  else if (parent) body = <ParentResults />;
  else body = <MyResults />;
  return <Page hero={hero}>{body}</Page>;
}

function MyResults() {
  const s = useSession();
  const [mine, setMine] = useState<Attempt[] | null>(null);
  const [res, setRes] = useState<Record<string, Res | null>>({});
  const [open, setOpen] = useState<Attempt | null>(null);
  useEffect(() => onSnapshot(query(collection(db, 'attempts'), where('uid', '==', s.user!.uid)),
    (x) => setMine(x.docs.map((d) => d.data() as Attempt).sort((a, b) => b.at - a.at)), () => setMine([])), [s.user]);
  const pids = (mine || []).map((m) => m.pid).join(',');
  useEffect(() => {
    if (!pids) return;
    const subs = pids.split(',').map((pid) => onSnapshot(doc(db, 'results', pid), (d) => setRes((r) => ({ ...r, [pid]: d.exists() ? (d.data() as Res) : null })), () => {}));
    return () => subs.forEach((u) => u());
  }, [pids]);

  if (open) return <ResultView m={open} r={res[open.pid] || null} onBack={() => setOpen(null)} />;
  if (mine == null) return <Loading />;
  if (!mine.length) return <div className="note" style={{ margin: '28px 0 56px' }}>No tests taken yet. Open a test link from your teacher to begin.</div>;
  return (
    <div style={{ margin: '28px 0 56px' }}>
      <table className="stack"><thead><tr><th>Test</th><th className="num">Score</th><th className="num">Rank</th><th>Status</th><th></th></tr></thead><tbody>
        {mine.map((m) => {
          const r = res[m.pid], me = r?.list.find((x) => x.uid === m.uid);
          return (
            <tr key={m.pid}>
              <td><b>{m.title}</b><br /><span className="small mute">{m.name} · {new Date(m.at).toLocaleString()}</span></td>
              <td className="num">{m.scored ? <><b>{m.score}</b> / {m.max}</> : '—'}</td>
              <td className="num">{me ? <><b>{me.rank}</b> of {r!.n}</> : '—'}</td>
              <td>{me ? <span className="chip on">Published</span> : <span className="chip">Waiting for teacher</span>}</td>
              <td><button onClick={() => setOpen(m)}>View</button></td>
            </tr>
          );
        })}
      </tbody></table>
    </div>
  );
}

function ResultView({ m, r, onBack }: { m: Attempt; r: Res | null; onBack: () => void }) {
  const [paper, setPaper] = useState<Paper | null>(null);
  const [key, setKey] = useState<Key[] | null>(null);
  const me = r?.list.find((x) => x.uid === m.uid);
  useEffect(() => { scrollTo(0, 0); getDoc(doc(db, 'papers', m.pid)).then((d) => d.exists() && setPaper(d.data() as Paper)).catch(() => {}); }, [m.pid]);
  // The answer key is only readable after the teacher publishes results.
  useEffect(() => { if (me) getDoc(doc(db, 'paperKeys', m.pid)).then((d) => d.exists() && setKey(d.data().a as Key[])).catch(() => {}); }, [m.pid, !!me]);
  const ss = paper ? secs(paper) : [];
  return (
    <div style={{ marginBottom: 60 }}>
      <div className="crumb"><a href="#" onClick={(e) => { e.preventDefault(); onBack(); }}>My results</a><span>›</span><span>{m.title}</span></div>
      <h1>{m.title}</h1>
      <div className="grid2" style={{ alignItems: 'end' }}>
        <div><div className="mute">Your score</div>
          {m.scored ? <div className="big">{m.score}<span style={{ fontSize: '.4em' }} className="mute"> / {m.max}</span></div>
            : <div className="note">Your score appears here when your teacher publishes the results.</div>}</div>
        <div>{me ? <><div className="mute">All-participant rank</div><div className="big" style={{ color: 'var(--acc)' }}>#{me.rank}<span style={{ fontSize: '.4em' }} className="mute"> of {r!.n}</span></div></>
          : <div className="note">Rank appears here once your teacher publishes results after everyone finishes.</div>}</div>
      </div>
      {m.scored && <div className="stats">
        <div><span className="small mute">Correct</span><b style={{ color: 'var(--ok)' }}>{m.right}</b></div>
        <div><span className="small mute">Wrong</span><b style={{ color: 'var(--bad)' }}>{m.wrong}</b></div>
        <div><span className="small mute">Not attempted</span><b>{m.skip}</b></div>
        <div><span className="small mute">Time taken</span><b>{fmtT(m.taken)}</b></div>
      </div>}
      {m.bySec && <table><thead><tr><th>Section</th><th className="num">Score</th><th className="num">Right</th><th className="num">Wrong</th></tr></thead><tbody>
        {m.bySec.map((b, i) => <tr key={i}><td>{ss[i] || 'Section ' + (i + 1)}</td><td className="num">{b.score}</td><td className="num">{b.right}</td><td className="num">{b.wrong}</td></tr>)}
      </tbody></table>}
      {me && r && <>
        <h2 style={{ marginTop: 28 }}>Leaderboard</h2>
        <table><thead><tr><th className="num">Rank</th><th>Name</th><th className="num">Score</th></tr></thead><tbody>
          {r.list.slice(0, 10).map((x) => <tr key={x.uid} style={x.uid === m.uid ? { fontWeight: 700 } : undefined}><td className="num">{x.rank}</td><td>{x.name}</td><td className="num">{x.score}</td></tr>)}
        </tbody></table>
      </>}
      {me && paper && key && <>
        <h2 style={{ marginTop: 28 }}>Answer review</h2>
        <div className="list">{paper.qs.map((q, i) => {
          const a = m.ans[i];
          const cor = q.type === 'num' ? String(key[i]) : 'ABCD'[key[i]];
          const you = a == null || a === '' ? '—' : q.type === 'num' ? String(a) : 'ABCD'[a as number];
          const ok = q.type === 'num' ? you !== '—' && Math.abs(+you - key[i]) < 1e-6 : you === cor;
          return (
            <div className="row" key={i}>
              <span className="n" style={{ color: you === '—' ? 'var(--mute)' : ok ? 'var(--ok)' : 'var(--bad)' }}>{i + 1}</span>
              <div className="t"><b>{q.q}</b><span className="small">Your answer <b>{you}</b> · Correct <b>{cor}</b>{q.type === 'mcq' ? ' — ' + q.o![key[i]] : ''}</span></div>
            </div>
          );
        })}</div>
      </>}
    </div>
  );
}

function ParentResults() {
  const s = useSession();
  const toast = useToast();
  const [ph, setPh] = useState(s.profile?.child || '');
  const [rows, setRows] = useState<{ t: string; at: number; n: number; name: string; score: number; max: number; rank: number; right: number; wrong: number }[] | null>(null);
  const [busy, setBusy] = useState(false);
  const run = async (v = ph) => {
    const p = normPhone(v);
    if (!p) return toast('Enter a valid 10-digit mobile number');
    setBusy(true);
    if (s.profile!.child !== p) updateDoc(doc(db, 'users', s.user!.uid), { child: p }).catch(() => {});
    const h = await sha(p);
    const out: NonNullable<typeof rows> = [];
    try {
      const rs = await getDocs(collection(db, 'results'));
      rs.forEach((d) => { const r = d.data() as Res; (r.list || []).forEach((e) => { if (e.ph === h) out.push({ t: r.title, at: r.at, n: r.n, ...e }); }); });
    } catch { /* ignore */ }
    setRows(out.sort((a, b) => b.at - a.at));
    setBusy(false);
  };
  useEffect(() => { if (s.profile?.child) run(s.profile.child); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return <>
    <div className="card" style={{ margin: '28px 0 18px', maxWidth: 620 }}>
      <h2>Your child's results</h2><p className="mute">Enter the mobile number your child used to register for tests.</p>
      <div className="bar" style={{ margin: 0 }}>
        <input inputMode="numeric" maxLength={10} placeholder="10-digit mobile number" value={ph} onChange={(e) => setPh(e.target.value)} style={{ flex: '1 1 200px', width: 'auto' }} />
        <button className="hot" disabled={busy} onClick={() => run()}>Show results</button>
      </div>
    </div>
    <div style={{ marginBottom: 56 }}>
      {busy ? <p className="mute">Looking up results…</p> : rows == null ? null : rows.length ? <>
        <p className="mute">{rows.length} published test{rows.length > 1 ? 's' : ''} for <b>{rows[0].name}</b></p>
        <table className="stack"><thead><tr><th>Test</th><th className="num">Score</th><th className="num">Rank</th><th className="num">Correct / wrong</th></tr></thead><tbody>
          {rows.map((r, i) => <tr key={i}><td><b>{r.t}</b><br /><span className="small mute">{new Date(r.at).toLocaleDateString()}</span></td><td className="num"><b>{r.score}</b> / {r.max}</td><td className="num"><b>{r.rank}</b> of {r.n}</td><td className="num">{r.right} / {r.wrong}</td></tr>)}
        </tbody></table>
      </> : <div className="note">No published results for this number yet. Results show here once the teacher publishes them.</div>}
    </div>
  </>;
}
