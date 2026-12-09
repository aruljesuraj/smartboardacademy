import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, deleteDoc, doc, getDoc, onSnapshot, query, where, writeBatch } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { PAT, type Pattern } from '../lib/content';
import { useSession } from '../lib/session';
import type { Attempt, Draft, DraftQuestion, Key, Paper, Results } from '../lib/types';
import { fmtT, rid, secs, testLink } from '../lib/util';
import { rankList, scoreAttempt, type Scored } from '../lib/score';
import { HeroSmall, Page } from '../App';
import { Loading, Modal, useCopy, useToast } from '../components/ui';

type View = { k: 'list' } | { k: 'edit'; d: Draft } | { k: 'board'; id: string };

export default function Practice() {
  const s = useSession();
  const [view, setView] = useState<View>({ k: 'list' });
  const hero = <HeroSmall title="My practice tests" sub={s.teacher ? 'Set your own question paper, share the link, publish ranks.' : 'Open the test link your teacher sends you.'} />;
  let body;
  if (!s.ready || !s.profileLoaded) body = <Loading />;
  else if (!s.user) body = <div className="note" style={{ margin: '28px 0' }}>Your teacher will send you a test link. Open it to sign in and start. <Link to="/signin" state={{ as: 'teacher', next: '/practice' }}>Teachers sign in here.</Link></div>;
  else if (!s.teacher && s.profile?.role === 'teacher')
    body = <div className="note" style={{ margin: '28px 0' }}><b>Your teacher account is waiting for approval.</b> Smart Board Academy will approve it from the Members list. This page updates by itself once you are approved.
      <br /><span className="small mute">Your user ID: <code>{s.user.uid}</code></span></div>;
  else if (!s.teacher) body = <div className="note" style={{ margin: '28px 0' }}>Your teacher will send you a test link. Open it to start. Your past scores are under <Link to="/results">My results</Link>.</div>;
  else if (view.k === 'edit') body = <Editor draft={view.d} onExit={(id) => setView(id ? { k: 'board', id } : { k: 'list' })} />;
  else if (view.k === 'board') body = <Board id={view.id} onBack={() => setView({ k: 'list' })} onEdit={(d) => setView({ k: 'edit', d })} />;
  else body = <PaperList onOpen={(id) => setView({ k: 'board', id })} onEdit={(d) => setView({ k: 'edit', d })} />;
  return <Page hero={hero}>{body}</Page>;
}

function usePapers() {
  const s = useSession();
  const [ps, setPs] = useState<Paper[] | null>(null);
  useEffect(() => {
    const q = s.admin ? collection(db, 'papers') : query(collection(db, 'papers'), where('owner', '==', s.user!.uid));
    return onSnapshot(q, (x) => setPs(x.docs.map((d) => ({ ...(d.data() as Paper), id: d.id })).sort((a, b) => (b.created || 0) - (a.created || 0))), () => setPs([]));
  }, [s.admin, s.user]);
  return ps;
}

async function loadDraft(p: Paper): Promise<Draft> {
  const k = await getDoc(doc(db, 'paperKeys', p.id));
  const key: Key[] = (k.data()?.a as Key[]) || [];
  return { ...p, qs: p.qs.map((q, i) => ({ ...q, a: key[i] ?? 0 })) };
}

function sample(): Draft {
  const q = (s: number, q: string, o: string[], a: number): DraftQuestion => ({ s, type: 'mcq', q, o, a });
  return {
    id: rid(), title: 'Sample NEET mini test', pattern: 'NEET', sec: 'Physics, Chemistry, Biology', dur: 10, pos: 4, neg: 1, maxViol: 3, published: false, qs: [
      q(0, 'The SI unit of electric flux is', ['N/C', 'N m²/C', 'V/m²', 'C/m²'], 1),
      q(0, 'A ball is thrown vertically upward at 20 m/s. Taking g = 10 m/s², the maximum height reached is', ['10 m', '20 m', '30 m', '40 m'], 1),
      q(1, 'Number of moles in 22 g of CO₂ is', ['0.25', '0.5', '1', '2'], 1),
      q(1, 'Hybridisation of each carbon atom in ethyne is', ['sp', 'sp²', 'sp³', 'sp³d'], 0),
      q(2, 'Chrysophytes (diatoms and desmids) are placed in kingdom', ['Monera', 'Protista', 'Fungi', 'Plantae'], 1),
      q(2, 'The light reaction of photosynthesis takes place in the', ['Stroma', 'Thylakoid membranes', 'Cytoplasm', 'Mitochondrial matrix'], 1),
      { s: 2, type: 'num', q: 'How many ATP molecules are used in the Calvin cycle to fix one molecule of CO₂? (enter an integer)', a: 3 },
    ],
  };
}

function PaperList({ onOpen, onEdit }: { onOpen: (id: string) => void; onEdit: (d: Draft) => void }) {
  const ps = usePapers();
  const toast = useToast();
  const { copy, fallback } = useCopy();
  return <>
    <div className="bar" style={{ margin: '28px 0 18px' }}>
      <button className="hot" onClick={() => onEdit({ id: rid(), title: '', pattern: 'NEET', ...PAT.NEET, maxViol: 3, qs: [], published: false })}>+ New question paper</button>
      <button onClick={() => onEdit(sample())}>Load a sample paper</button>
    </div>
    {ps == null ? <p className="mute">Loading papers…</p> : ps.length ? (
      <table className="stack"><thead><tr><th>Paper</th><th className="num">Questions</th><th className="num">Time</th><th>Status</th><th></th></tr></thead><tbody>
        {ps.map((p) => (
          <tr key={p.id}>
            <td><b>{p.title}</b><br /><span className="small mute">{p.pattern} · +{p.pos} / −{p.neg}</span></td>
            <td className="num">{p.qs.length}</td><td className="num">{p.dur} min</td>
            <td>{p.published ? <span className="chip on">Results published</span> : <span className="chip">Open</span>}</td>
            <td><div className="bar" style={{ margin: 0 }}>
              <button className="pri" onClick={() => onOpen(p.id)}>Results</button>
              <button onClick={() => copy(testLink(p.id))}>Copy link</button>
              <button onClick={() => loadDraft(p).then(onEdit).catch(() => toast('Could not open the answer key'))}>Edit</button>
            </div></td>
          </tr>
        ))}
      </tbody></table>
    ) : <div className="note">No papers yet. Create one, or load the sample paper to try the exam screen.</div>}
    {fallback}
  </>;
}

/* ---------- editor ---------- */
function Editor({ draft, onExit }: { draft: Draft; onExit: (savedId?: string) => void }) {
  const s = useSession();
  const toast = useToast();
  const [p, setP] = useState<Draft>(() => structuredClone(draft));
  const [nq, setNq] = useState({ s: 0, type: 'mcq' as 'mcq' | 'num', q: '', o: ['', '', '', ''], a: 0, n: '' });
  const [bulk, setBulk] = useState('');
  const [askDel, setAskDel] = useState(false);
  const ss = secs(p);
  const up = (x: Partial<Draft>) => setP((o) => ({ ...o, ...x }));

  const add = () => {
    const q = nq.q.trim();
    if (!q) return toast('Type the question');
    let item: DraftQuestion;
    if (nq.type === 'num') {
      if (nq.n === '' || isNaN(+nq.n)) return toast('Enter the numerical answer');
      item = { s: nq.s, type: 'num', q, a: +nq.n };
    } else {
      const o = nq.o.map((x) => x.trim());
      if (o.some((x) => !x)) return toast('Fill all four options');
      item = { s: nq.s, type: 'mcq', q, o, a: nq.a };
    }
    setP((o) => ({ ...o, qs: [...o.qs, item] }));
    setNq({ ...nq, q: '', o: ['', '', '', ''], a: 0, n: '' });
    toast('Question ' + (p.qs.length + 1) + ' added');
  };

  const importBulk = () => {
    let n = 0, bad = 0;
    const out: DraftQuestion[] = [];
    bulk.split(/\n\s*\n/).forEach((b) => {
      const L = b.split('\n').map((x) => x.trim()).filter(Boolean);
      if (!L.length) return;
      let sx = 0, q = '', ans: string | null = null;
      const o: string[] = [];
      L.forEach((l) => {
        let m;
        if ((m = l.match(/^sec(?:tion)?\s*:\s*(\d+)/i))) sx = Math.max(0, +m[1] - 1);
        else if ((m = l.match(/^q\s*[:.)]\s*(.*)/i))) q = m[1];
        else if ((m = l.match(/^([a-d])\s*[).:]\s*(.*)/i))) o['abcd'.indexOf(m[1].toLowerCase())] = m[2];
        else if ((m = l.match(/^ans(?:wer)?\s*[:.-]\s*(.*)/i))) ans = m[1].trim();
        else if (!q) q = l;
        else q += '\n' + l;
      });
      if (!q || ans == null) { bad++; return; }
      const A: string = ans;
      if (o.filter(Boolean).length === 4) {
        const a = 'abcd'.indexOf(A[0].toLowerCase());
        if (a < 0) { bad++; return; }
        out.push({ s: sx, type: 'mcq', q, o, a });
      } else if (!isNaN(+A)) out.push({ s: sx, type: 'num', q, a: +A });
      else { bad++; return; }
      n++;
    });
    setP((x) => ({ ...x, qs: [...x.qs, ...out] }));
    setBulk('');
    toast(`Imported ${n}` + (bad ? `, skipped ${bad} unreadable` : ''));
  };

  const save = async () => {
    if (!p.title.trim()) return toast('Give the paper a title');
    if (!p.qs.length) return toast('Add at least one question');
    const owner = p.owner || s.user!.uid;
    const paper: Paper = {
      id: p.id, title: p.title.trim(), pattern: p.pattern, sec: p.sec, dur: Math.max(1, +p.dur || 1), pos: +p.pos || 0, neg: Math.abs(+p.neg || 0),
      maxViol: Math.max(1, +p.maxViol || 3), owner, created: p.created || Date.now(), published: !!p.published,
      qs: p.qs.map(({ a: _a, ...q }) => (q.type === 'num' ? { s: q.s, type: 'num', q: q.q } : { s: q.s, type: 'mcq', q: q.q, o: q.o })),
    };
    try {
      const b = writeBatch(db);
      b.set(doc(db, 'papers', p.id), paper);
      b.set(doc(db, 'paperKeys', p.id), { owner, a: p.qs.map((q) => q.a) });
      await b.commit();
      toast('Paper saved');
      onExit(p.id);
    } catch { toast('Could not save — only approved teachers can save papers'); }
  };

  const del = async () => {
    try {
      await deleteDoc(doc(db, 'paperKeys', p.id));
      await deleteDoc(doc(db, 'papers', p.id));
      setAskDel(false);
      onExit();
    } catch { toast('Could not delete'); }
  };

  return <>
    <div className="crumb"><a href="#" onClick={(e) => { e.preventDefault(); onExit(); }}>My practice tests</a><span>›</span><span>{p.title || 'New paper'}</span></div>
    <h1>{draft.title ? 'Edit paper' : 'New question paper'}</h1>
    <div className="card">
      <div className="grid2">
        <div><label htmlFor="pt">Paper title</label><input id="pt" value={p.title} onChange={(e) => up({ title: e.target.value })} placeholder="Weekly NEET test 12" /></div>
        <div><label htmlFor="pp">Exam pattern</label>
          <select id="pp" value={p.pattern} onChange={(e) => { const k = e.target.value as Pattern; up({ pattern: k, ...PAT[k] }); }}>
            {Object.keys(PAT).map((k) => <option key={k}>{k}</option>)}
          </select></div>
      </div>
      <div className="grid3">
        <div><label htmlFor="pd">Duration (minutes)</label><input id="pd" type="number" min={1} value={p.dur} onChange={(e) => up({ dur: +e.target.value })} /></div>
        <div><label htmlFor="ppos">Marks for correct</label><input id="ppos" type="number" value={p.pos} onChange={(e) => up({ pos: +e.target.value })} /></div>
        <div><label htmlFor="pneg">Negative marks for wrong</label><input id="pneg" type="number" min={0} step={0.25} value={p.neg} onChange={(e) => up({ neg: +e.target.value })} /></div>
      </div>
      <div className="grid2">
        <div><label htmlFor="psec">Sections (comma separated)</label><input id="psec" value={p.sec} onChange={(e) => up({ sec: e.target.value })} /></div>
        <div><label htmlFor="pv">Auto-submit after how many tab/fullscreen exits</label><input id="pv" type="number" min={1} value={p.maxViol} onChange={(e) => up({ maxViol: +e.target.value })} /></div>
      </div>
    </div>
    <h2 style={{ marginTop: 28 }}>Questions ({p.qs.length})</h2>
    {p.qs.length ? <div className="list">{p.qs.map((q, i) => (
      <div className="row" key={i}><span className="n">{i + 1}</span>
        <div className="t"><b>{q.q}</b><span className="small mute">{ss[q.s] || 'Section ' + (q.s + 1)} · {q.type === 'num' ? 'Numerical · answer ' + q.a : 'Answer ' + 'ABCD'[q.a] + ' · ' + q.o![q.a]}</span></div>
        <button onClick={() => setP((o) => ({ ...o, qs: o.qs.filter((_, k) => k !== i) }))}>Remove</button>
      </div>))}</div> : <p className="mute">No questions yet.</p>}
    <div className="card" style={{ marginTop: 16 }}>
      <h3>Add a question</h3>
      <div className="grid2">
        <div><label htmlFor="qs">Section</label><select id="qs" value={nq.s} onChange={(e) => setNq({ ...nq, s: +e.target.value })}>{ss.map((x, i) => <option key={i} value={i}>{x}</option>)}</select></div>
        <div><label htmlFor="qty">Type</label><select id="qty" value={nq.type} onChange={(e) => setNq({ ...nq, type: e.target.value as 'mcq' | 'num' })}>
          <option value="mcq">Multiple choice (single correct)</option><option value="num">Numerical value (no negative marks)</option></select></div>
      </div>
      <label htmlFor="qq">Question</label><textarea id="qq" rows={3} value={nq.q} onChange={(e) => setNq({ ...nq, q: e.target.value })} />
      {nq.type === 'mcq' && <div className="grid2">{['A', 'B', 'C', 'D'].map((l, k) => (
        <div key={l}><label htmlFor={'o' + l}>Option {l}</label><input id={'o' + l} value={nq.o[k]} onChange={(e) => { const o = [...nq.o]; o[k] = e.target.value; setNq({ ...nq, o }); }} /></div>))}</div>}
      <div className="grid2">
        {nq.type === 'mcq'
          ? <div><label htmlFor="qa">Correct option</label><select id="qa" value={nq.a} onChange={(e) => setNq({ ...nq, a: +e.target.value })}>{['A', 'B', 'C', 'D'].map((l, k) => <option key={l} value={k}>{l}</option>)}</select></div>
          : <div><label htmlFor="qn">Correct numerical answer</label><input id="qn" type="number" step="any" value={nq.n} onChange={(e) => setNq({ ...nq, n: e.target.value })} /></div>}
      </div>
      <div className="bar"><button className="pri" onClick={add}>Add question</button></div>
    </div>
    <details className="card" style={{ marginTop: 16 }}>
      <summary><b>Paste many questions at once</b></summary>
      <p className="small mute">One block per question, blank line between blocks. Use <code>Sec: 2</code> for the section number (optional). For numerical questions skip the options and write <code>Ans: 3</code>.</p>
      <textarea rows={8} value={bulk} onChange={(e) => setBulk(e.target.value)} placeholder={'Sec: 1\nQ: The SI unit of force is\nA) joule\nB) newton\nC) watt\nD) pascal\nAns: B'} />
      <div className="bar"><button onClick={importBulk}>Import</button></div>
    </details>
    <div className="bar" style={{ margin: '26px 0 60px' }}>
      <button className="hot" onClick={save}>Save paper</button>
      <button onClick={() => onExit()}>Cancel</button>
      {draft.created && <button onClick={() => setAskDel(true)}>Delete paper</button>}
    </div>
    <Modal open={askDel} onClose={() => setAskDel(false)}>
      <h2>Delete “{p.title}”?</h2><p>Students will no longer be able to open its link. Submitted attempts stay stored.</p>
      <div className="bar"><button className="hot" onClick={del}>Delete</button><button onClick={() => setAskDel(false)}>Keep it</button></div>
    </Modal>
  </>;
}

/* ---------- board: live submissions, scoring, publish ---------- */
function Board({ id, onBack, onEdit }: { id: string; onBack: () => void; onEdit: (d: Draft) => void }) {
  const toast = useToast();
  const { copy, fallback } = useCopy();
  const [p, setP] = useState<Paper | null | undefined>(undefined);
  const [key, setKey] = useState<Key[] | null>(null);
  const [at, setAt] = useState<Attempt[] | null>(null);
  const [err, setErr] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => onSnapshot(doc(db, 'papers', id), (d) => setP(d.exists() ? { ...(d.data() as Paper), id } : null), () => setP(null)), [id]);
  useEffect(() => { getDoc(doc(db, 'paperKeys', id)).then((d) => setKey((d.data()?.a as Key[]) || [])).catch(() => setKey([])); }, [id, p?.qs.length]);
  const owner = p?.owner;
  useEffect(() => {
    if (!owner) return;
    return onSnapshot(query(collection(db, 'attempts'), where('pid', '==', id), where('owner', '==', owner)),
      (x) => setAt(x.docs.map((d) => d.data() as Attempt)), () => setErr(true));
  }, [id, owner]);

  if (p === undefined) return <Loading />;
  if (p === null) return <div className="note" style={{ margin: '28px 0' }}>This paper was deleted. <a href="#" onClick={(e) => { e.preventDefault(); onBack(); }}>Back to my papers</a></div>;
  const scored: (Attempt & Scored)[] = key && at ? at.map((a) => ({ ...a, ...scoreAttempt(p, key, a.ans) })) : [];
  const R = scored.sort((a, b) => b.score - a.score || a.taken - b.taken);
  let r = 0, prev: number | null = null;
  const ranks = R.map((a, i) => { if (a.score !== prev) { r = i + 1; prev = a.score; } return r; });

  const publish = async () => {
    if (!R.length) return toast('No submissions yet');
    setBusy(true);
    try {
      const list = await rankList(R);
      const res: Results = { pid: id, title: p.title, at: Date.now(), n: list.length, list };
      for (let i = 0; i < R.length; i += 400) {
        const b = writeBatch(db);
        R.slice(i, i + 400).forEach((a) => {
          const { score, max, right, wrong, skip, bySec } = a;
          b.update(doc(db, 'attempts', `${id}_${a.uid}`), { scored: true, score, max, right, wrong, skip, bySec });
        });
        await b.commit();
      }
      const b = writeBatch(db);
      b.set(doc(db, 'results', id), res);
      b.update(doc(db, 'papers', id), { published: true });
      await b.commit();
      toast('Results published to ' + list.length + ' students');
    } catch { toast('Could not publish — only the paper owner or an admin can'); }
    setBusy(false);
  };

  return <>
    <div className="crumb"><a href="#" onClick={(e) => { e.preventDefault(); onBack(); }}>My practice tests</a><span>›</span><span>{p.title}</span></div>
    <h1>{p.title}</h1>
    <div className="note"><b>Test link</b><div style={{ overflowWrap: 'anywhere', margin: '6px 0' }}>{testLink(id)}</div>
      <div className="bar" style={{ margin: 0 }}>
        <button className="pri" onClick={() => copy(testLink(id))}>Copy link</button>
        <a className="btn" href={'#/t/' + id}>Try it as a student</a>
        <button onClick={() => loadDraft(p).then(onEdit)}>Edit paper</button>
      </div></div>
    <div className="bar">
      <button className="hot" disabled={busy} onClick={publish}>{p.published ? 'Re-publish results' : 'Publish results with ranks'}</button>
      <button onClick={() => copy(`${p.title} — results\n` + R.map((a, i) => `${ranks[i]}. ${a.name} — ${a.score}/${a.max}`).join('\n'))}>Copy rank list</button>
    </div>
    {err ? <div className="note">Could not load submissions. Only the paper owner and admins can see them.</div>
      : at == null || key == null ? <p className="mute">Loading submissions…</p>
      : R.length ? <>
        <p className="mute">{R.length} submitted · highest {R[0].score} / {R[0].max} · updates live as students submit</p>
        <table className="stack"><thead><tr><th className="num">Rank</th><th>Student</th><th>Contact</th><th className="num">Score</th><th className="num">Right / wrong</th><th className="num">Time</th><th>Proctoring</th></tr></thead><tbody>
          {R.map((a, i) => (
            <tr key={a.uid}>
              <td className="num"><b>{ranks[i]}</b></td><td>{a.name}</td><td className="small">{a.email}<br />{a.phone}</td>
              <td className="num"><b>{a.score}</b> / {a.max}</td><td className="num">{a.right} / {a.wrong}</td><td className="num">{fmtT(a.taken)}</td>
              <td className="small">{a.viol ? <span style={{ color: 'var(--bad)' }}>{a.viol} warning(s)</span> : 'Clean'}{a.auto ? ' · auto-submitted' : ''}<br />
                {a.cam ? 'Camera on' : 'Camera off'}{a.phoneSeen ? <> · <span style={{ color: 'var(--bad)' }}>phone seen {a.phoneSeen}×</span></> : null}</td>
            </tr>
          ))}
        </tbody></table>
      </> : <div className="note">No submissions yet. Share the link above.</div>}
    {fallback}
  </>;
}
