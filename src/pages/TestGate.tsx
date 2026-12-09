import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useSession } from '../lib/session';
import type { Attempt, Paper } from '../lib/types';
import { isEmail, normPhone, secs } from '../lib/util';
import { HeroSmall, Page } from '../App';
import { Loading, useToast } from '../components/ui';
import Exam, { type Candidate, type ExamOutcome } from '../components/Exam';

type Stage = 'register' | 'instructions' | 'exam' | 'done' | 'taken';

export default function TestGate() {
  const { pid = '' } = useParams();
  const s = useSession();
  const toast = useToast();
  const [p, setP] = useState<Paper | null | undefined>(undefined);
  const [stage, setStage] = useState<Stage>('register');
  const [cand, setCand] = useState<Candidate | null>(null);
  const [f, setF] = useState({ name: '', email: '', phone: '' });
  const [agree, setAgree] = useState(false);
  const [out, setOut] = useState<{ o: ExamOutcome; saved: boolean } | null>(null);
  const uid = s.user?.uid;

  useEffect(() => {
    if (!uid) return;
    getDoc(doc(db, 'papers', pid)).then((d) => setP(d.exists() ? { ...(d.data() as Paper), id: pid } : null)).catch(() => setP(null));
    getDoc(doc(db, 'attempts', `${pid}_${uid}`)).then((d) => { if (d.exists()) setStage('taken'); }).catch(() => {});
  }, [pid, uid]);
  useEffect(() => {
    if (s.profile) setF((x) => ({ name: x.name || s.profile!.name, email: x.email || s.profile!.email || '', phone: x.phone || s.profile!.phone || '' }));
  }, [s.profile]);

  if (!s.ready || !s.profileLoaded) return <Page hero={<HeroSmall title="Opening test…" />}><Loading /></Page>;
  if (!s.user || !s.profile) return (
    <Page hero={<HeroSmall title="Sign in to take this test" />}>
      <div className="card" style={{ maxWidth: 560, margin: '28px 0 56px' }}>
        <h2>Sign in first</h2>
        <p className="mute">Sign in with your mobile number so your answers and rank are saved to your account on every device.</p>
        <div className="bar"><Link className="btn hot" to="/signin" state={{ next: '/t/' + pid, as: 'student' }}>Sign in and continue</Link></div>
      </div>
    </Page>
  );
  if (p === undefined) return <Page hero={<HeroSmall title="Opening test…" />}><Loading /></Page>;
  if (p === null) return (
    <Page hero={<HeroSmall title="Test not found" />}>
      <h1 style={{ marginTop: 40 }}>Test not found</h1><p className="mute">This link may be wrong or the paper was deleted. Ask your teacher for a fresh link.</p>
    </Page>
  );

  const ss = secs(p);
  const hero = <HeroSmall title={p.title} sub={`${p.qs.length} questions · ${p.dur} minutes · +${p.pos} correct, −${p.neg} wrong · ${ss.join(', ')}`} />;

  const register = () => {
    const name = f.name.trim(), email = f.email.trim(), phone = normPhone(f.phone);
    if (name.length < 2) return toast('Enter your name');
    if (!isEmail(email)) return toast('Enter a valid email');
    if (!phone) return toast('Enter a valid 10-digit mobile number');
    setCand({ uid: s.user!.uid, name, email, phone });
    setStage('instructions');
  };

  const submit = async (o: ExamOutcome) => {
    const c = cand!;
    const rec: Attempt = {
      pid: p.id, owner: p.owner, uid: c.uid, title: p.title, name: c.name, email: c.email, phone: c.phone,
      ans: o.ans, taken: o.taken, viol: o.viol, vlog: o.vlog, auto: o.auto, cam: o.cam, phoneSeen: o.phoneSeen, at: Date.now(),
    };
    let saved = true;
    for (let k = 0; k < 3; k++) {
      try { await setDoc(doc(db, 'attempts', `${p.id}_${c.uid}`), rec); saved = true; break; } catch { saved = false; await new Promise((r) => setTimeout(r, 1500)); }
    }
    setOut({ o, saved });
    setStage('done');
  };

  if (p.published && stage === 'register') return (
    <Page hero={hero}>
      <div className="note" style={{ margin: '28px 0 56px' }}><b>This test is closed.</b> Your teacher has already published the results, so new attempts are not accepted. See <Link to="/results">My results</Link>.</div>
    </Page>
  );

  if (stage === 'exam' && cand) return <Exam p={p} cand={cand} onSubmit={submit} />;

  return (
    <Page hero={hero}>
      {stage === 'taken' && <div className="note" style={{ margin: '28px 0 56px' }}><b>You have already taken this test.</b> Your score and rank are under <Link to="/results">My results</Link> once your teacher publishes them.</div>}
      {stage === 'done' && out && <>
        <div className="note" style={{ marginTop: 22 }}>
          {out.o.auto ? <b>Your test was submitted automatically. </b> : <b>Test submitted. </b>}
          {out.saved ? 'Your teacher has your answers. Your score, rank and answer review appear under My results when your teacher publishes the results.'
            : <span style={{ color: 'var(--bad)' }}>Saving to the teacher failed — check your internet and show this screen to your teacher.</span>}
        </div>
        <div className="stats">
          <div><span className="small mute">Answered</span><b>{out.o.counts.answered}</b></div>
          <div><span className="small mute">Not answered</span><b>{out.o.counts.skipped}</b></div>
          <div><span className="small mute">Warnings</span><b>{out.o.viol}</b></div>
        </div>
        <div className="bar" style={{ marginBottom: 56 }}><Link className="btn pri" to="/results">Go to My results</Link></div>
      </>}
      {stage === 'register' && (
        <div className="card" style={{ maxWidth: 560, margin: '28px 0 56px' }}>
          <h2>Confirm your details</h2>
          <label htmlFor="rn">Full name</label><input id="rn" autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <label htmlFor="re">Email</label><input id="re" type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          <label htmlFor="rp">Mobile number</label><input id="rp" type="tel" inputMode="numeric" maxLength={10} placeholder="10-digit number" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
          <p className="small mute">Parents find results with this mobile number.</p>
          <div className="bar"><button className="hot" onClick={register}>Continue</button></div>
        </div>
      )}
      {stage === 'instructions' && <>
        <div className="crumb"><span>Test</span><span>›</span><span>Instructions</span></div>
        <h1>General instructions</h1>
        <div className="card" style={{ maxWidth: 820 }}>
          <ol style={{ paddingLeft: 20, margin: 0 }}>
            <li>The test has <b>{p.qs.length} questions</b> and lasts <b>{p.dur} minutes</b>. The clock at the top right counts down; when it reaches zero your test is submitted automatically.</li>
            <li>Marking: <b>+{p.pos}</b> for a correct answer, <b>−{p.neg}</b> for a wrong multiple-choice answer, 0 for unanswered. Numerical questions carry no negative marks.</li>
            <li>The question palette shows each question's status:
              <div className="legend" style={{ marginTop: 8, maxWidth: 520, colorScheme: 'light' }}>
                <span><i className="pb s0">1</i>Not visited</span><span><i className="pb s1">2</i>Not answered</span><span><i className="pb s2">3</i>Answered</span>
                <span><i className="pb s3">4</i>Marked for review</span><span><i className="pb s4">5</i>Answered and marked for review (will be evaluated)</span>
              </div></li>
            <li>Click an option, then <b>Save &amp; Next</b> to save it. Moving away without saving does not save your choice.</li>
            <li>You may pass a question. After the last question, the questions you passed or marked come back one by one before you submit.</li>
            <li>The test runs full screen. Leaving full screen, switching tabs or minimising the window is recorded; after <b>{p.maxViol}</b> such exits the test is submitted automatically.</li>
            <li>Your camera is switched on where the browser allows it, to check for a second phone. If it is blocked, the teacher sees “camera off” on your result.</li>
            <li>Your score and rank appear under My results once your teacher publishes the results.</li>
          </ol>
          <label style={{ display: 'flex', gap: 10, alignItems: 'center', fontWeight: 500, marginTop: 18 }}>
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ width: 22, height: 22 }} />I have read the instructions and agree to follow them.
          </label>
          <div className="bar"><button className="hot" disabled={!agree} onClick={() => setStage('exam')}>I am ready to begin</button></div>
        </div>
      </>}
    </Page>
  );
}
