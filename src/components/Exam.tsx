import { useEffect, useReducer, useRef, useState } from 'react';
import type { Paper } from '../lib/types';
import { fmtT, loadScript, secs } from '../lib/util';
import { Modal } from './ui';

export interface Candidate { uid: string; name: string; email: string; phone: string }
export interface ExamOutcome {
  ans: (number | string | null)[];
  taken: number; viol: number; vlog: string[]; auto: boolean; cam: boolean; phoneSeen: number;
  counts: { answered: number; skipped: number };
}

// Palette status: 0 not visited, 1 not answered, 2 answered, 3 marked, 4 answered & marked
type Sel = number | string | null;
interface Run {
  order: number[]; ans: Sel[]; st: number[]; pos: number; start: number; end: number;
  viol: number; vlog: string[]; revisit: boolean; phoneSeen: number; sel: Sel; cam?: boolean; lastV?: number; fsOn?: boolean;
}

declare global {
  interface Window { cocoSsd?: { load: () => Promise<{ detect: (v: HTMLVideoElement) => Promise<{ class: string; score: number }[]> }> } }
}

/** Full-screen NTA-style computer based test. Progress is kept on this device so a reload resumes the test. */
export default function Exam({ p, cand, onSubmit }: { p: Paper; cand: Candidate; onSubmit: (o: ExamOutcome) => void }) {
  const K = `sb_run_${p.id}_${cand.uid}`;
  const n = p.qs.length, ss = secs(p);
  const X = useRef<Run>(null as unknown as Run);
  if (!X.current) {
    let saved: Run | null = null;
    try { saved = JSON.parse(localStorage.getItem(K) || 'null'); } catch { /* ignore */ }
    const order = p.qs.map((_, i) => i).sort((a, b) => p.qs[a].s - p.qs[b].s || a - b);
    X.current = saved && saved.end > Date.now() && saved.ans?.length === n ? saved
      : { order, ans: Array(n).fill(null), st: Array(n).fill(0), pos: 0, start: Date.now(), end: Date.now() + p.dur * 60000, viol: 0, vlog: [], revisit: false, phoneSeen: 0, sel: null };
    X.current.sel = X.current.ans[X.current.order[X.current.pos]];
  }
  const [, bump] = useReducer((x: number) => x + 1, 0);
  const [now, setNow] = useState(Date.now());
  const [dlg, setDlg] = useState<null | 'submit' | { warn: string }>(null);
  const [camSt, setCamSt] = useState('Starting camera…');
  const done = useRef(false);
  const dlgOpen = useRef(false);
  dlgOpen.current = !!dlg;
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const x = X.current;
  const persist = () => { try { const { lastV: _l, ...s } = x; localStorage.setItem(K, JSON.stringify(s)); } catch { /* ignore */ } };

  const finish = (auto: boolean) => {
    if (done.current) return;
    done.current = true;
    stream.current?.getTracks().forEach((t) => t.stop());
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch { /* ignore */ }
    // Only "Answered" and "Answered & marked" count, as on the NTA screen.
    const ans = x.ans.map((a, i) => (x.st[i] === 2 || x.st[i] === 4) && a != null && a !== '' ? a : null);
    const answered = ans.filter((a) => a != null).length;
    try { localStorage.removeItem(K); } catch { /* ignore */ }
    onSubmit({
      ans, taken: Math.round((Math.min(Date.now(), x.end) - x.start) / 1000), viol: x.viol, vlog: x.vlog, auto,
      cam: !!x.cam, phoneSeen: x.phoneSeen, counts: { answered, skipped: n - answered },
    });
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  const violation = (why: string) => {
    if (done.current) return;
    const t = Date.now();
    if (x.lastV && t - x.lastV < 1500) return;
    x.lastV = t; x.viol++; x.vlog = [...x.vlog, why]; persist();
    if (x.viol >= p.maxViol) { finishRef.current(true); return; }
    setDlg({ warn: why });
  };
  const vRef = useRef(violation);
  vRef.current = violation;

  // timer
  useEffect(() => {
    const t = setInterval(() => { setNow(Date.now()); if (X.current.end - Date.now() <= 0) finishRef.current(true); }, 1000);
    return () => clearInterval(t);
  }, []);

  // full screen + fair-test listeners
  useEffect(() => {
    try { document.documentElement.requestFullscreen?.().catch(() => {}); } catch { /* ignore */ }
    document.body.style.overflow = 'hidden';
    const vis = () => { if (document.hidden) vRef.current('Tab switch or minimised window'); };
    const blur = () => { if (!dlgOpen.current) setTimeout(() => { if (!document.hasFocus() && !document.hidden) vRef.current('Leaving the test window'); }, 400); };
    const fs = () => {
      if (document.fullscreenElement) X.current.fsOn = true;
      else if (X.current.fsOn && !done.current) vRef.current('Exit from full screen');
    };
    const block = (e: Event) => { if (!(e.type === 'paste' && (e.target as HTMLElement).id === 'na')) e.preventDefault(); };
    const key = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && /^[cvxpsu]$/i.test(e.key)) e.preventDefault(); };
    document.addEventListener('visibilitychange', vis);
    addEventListener('blur', blur);
    document.addEventListener('fullscreenchange', fs);
    const evs = ['contextmenu', 'copy', 'cut', 'paste'];
    evs.forEach((e) => document.addEventListener(e, block));
    addEventListener('keydown', key);
    return () => {
      document.removeEventListener('visibilitychange', vis);
      removeEventListener('blur', blur);
      document.removeEventListener('fullscreenchange', fs);
      evs.forEach((e) => document.removeEventListener(e, block));
      removeEventListener('keydown', key);
      document.body.style.overflow = '';
    };
  }, []);

  // camera + phone detection (where the browser allows the camera)
  useEffect(() => {
    let det: ReturnType<typeof setInterval> | undefined, stop = false;
    (async () => {
      try {
        const st = await navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 240 } });
        if (stop) { st.getTracks().forEach((t) => t.stop()); return; }
        stream.current = st; X.current.cam = true;
        if (video.current) video.current.srcObject = st;
        setCamSt('Camera on');
      } catch { X.current.cam = false; setCamSt('Camera blocked here'); return; }
      try {
        if (!window.cocoSsd) {
          await loadScript('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.20.0/dist/tf.min.js');
          await loadScript('https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js');
        }
        const model = await window.cocoSsd!.load();
        if (stop) return;
        det = setInterval(async () => {
          const v = video.current;
          if (done.current || !v || v.readyState < 2) return;
          const r = await model.detect(v);
          const ph = r.some((o) => o.class === 'cell phone' && o.score > 0.55);
          const people = r.filter((o) => o.class === 'person' && o.score > 0.55).length;
          if (ph) { X.current.phoneSeen++; vRef.current('A mobile phone in camera view'); }
          else if (people > 1) vRef.current('Another person in camera view');
          else setCamSt(people === 0 ? 'Face not visible' : 'Camera on');
        }, 4000);
      } catch { setCamSt('Camera on (no phone check)'); }
    })();
    return () => { stop = true; clearInterval(det); stream.current?.getTracks().forEach((t) => t.stop()); };
  }, []);

  const i = x.order[x.pos], q = p.qs[i];
  if (x.st[i] === 0) x.st[i] = 1;
  const cnt = (k: number) => x.st.filter((s) => s === k).length;
  const go = (k: number) => { if (k < 0) return; x.pos = k; x.sel = x.ans[x.order[k]]; persist(); bump(); document.querySelector('.xq')?.scrollTo(0, 0); };
  const next = () => {
    const pend = (k: number) => [0, 1, 3].includes(x.st[x.order[k]]);
    if (x.pos < x.order.length - 1 && !x.revisit) return go(x.pos + 1);
    if (x.revisit) for (let k = x.pos + 1; k < x.order.length; k++) if (pend(k)) return go(k);
    for (let k = 0; k < x.order.length; k++) if (pend(k) && k !== x.pos) { x.revisit = true; return go(k); }
    if (pend(x.pos) && !x.revisit) { x.revisit = true; return go(x.pos); }
    persist(); bump(); setDlg('submit');
  };
  const left = (x.end - now) / 1000;

  return (
    <div id="exam">
      {x.viol > 0 && <div className="warnbar">Warning {x.viol} of {p.maxViol}: leaving the test window is recorded</div>}
      <div className="xtop"><span className="tt">{p.title}</span><span>Time left</span><span className={'timer' + (left < 300 ? ' low' : '')}>{fmtT(left)}</span></div>
      <div className="xsec">{ss.map((s, k) => <button key={k} className={q.s === k ? 'on' : ''} onClick={() => go(x.order.findIndex((qi) => p.qs[qi].s === k))}>{s}</button>)}</div>
      <div className="xmain">
        <div className="xq">
          {x.revisit && <div className="revisit">You reached the end. Now showing the questions you passed or marked.</div>}
          <div className="qh"><span>Question {x.pos + 1}</span><small>{q.type === 'num' ? 'Numerical value' : 'Single correct'} · +{p.pos} / {q.type === 'num' ? '0' : '−' + p.neg}</small></div>
          <div className="qt">{q.q}</div>
          {q.type === 'num' ? <>
            <label htmlFor="na" style={{ color: '#333' }}>Your answer</label>
            <input id="na" key={i} inputMode="decimal" style={{ maxWidth: 240, background: '#fff', color: '#111' }} defaultValue={x.sel == null ? '' : String(x.sel)}
              onChange={(e) => { const v = e.target.value.trim(); x.sel = v === '' || isNaN(+v) ? null : v; }} />
          </> : q.o!.map((o, k) => (
            <label key={k} className={'opt' + (x.sel === k ? ' sel' : '')}>
              <input type="radio" name={'o' + i} checked={x.sel === k} onChange={() => { x.sel = k; bump(); }} />
              <span><b>{'ABCD'[k]}.</b> {o}</span>
            </label>
          ))}
        </div>
        <aside className="xpal">
          <div className="cand"><video className="cam" ref={video} autoPlay muted playsInline /><div><b>{cand.name}</b><div style={{ fontSize: 13, color: '#555' }}>{camSt}</div></div></div>
          <div className="legend">
            <span><i className="pb s0">{cnt(0)}</i>Not visited</span><span><i className="pb s1">{cnt(1)}</i>Not answered</span>
            <span><i className="pb s2">{cnt(2)}</i>Answered</span><span><i className="pb s3">{cnt(3)}</i>Marked</span>
            <span style={{ gridColumn: '1/-1' }}><i className="pb s4">{cnt(4)}</i>Answered &amp; marked for review</span>
          </div>
          <div style={{ fontWeight: 700, margin: '6px 0 8px', fontSize: 14 }}>{ss[q.s] || ''}</div>
          <div className="pg">{x.order.map((qi, k) => p.qs[qi].s === q.s
            ? <button key={k} className={`pb s${x.st[qi]}${k === x.pos ? ' cur' : ''}`} onClick={() => go(k)}>{k + 1}</button> : null)}</div>
        </aside>
      </div>
      <div className="xbot">
        <button className="g" onClick={() => { x.ans[i] = x.sel; x.st[i] = x.sel != null ? 2 : 1; next(); }}>Save &amp; Next</button>
        <button className="o" onClick={() => { x.ans[i] = x.sel; x.st[i] = x.sel != null ? 4 : 3; next(); }}>Save &amp; Mark for Review</button>
        <button onClick={() => { x.sel = null; x.ans[i] = null; x.st[i] = 1; persist(); bump(); }}>Clear Response</button>
        <button className="b" onClick={() => { x.st[i] = x.ans[i] != null ? 4 : 3; next(); }}>Mark for Review &amp; Next</button>
        <button onClick={() => { if (x.pos > 0) go(x.pos - 1); }}>Back</button>
        <button onClick={next}>Next</button>
        <button className="sub" onClick={() => setDlg('submit')}>Submit</button>
      </div>
      <Modal open={dlg === 'submit'} onClose={() => setDlg(null)}>
        <h2>Submit the test?</h2>
        <table><tbody>
          <tr><td>Answered</td><td className="num">{cnt(2)}</td></tr><tr><td>Answered &amp; marked (evaluated)</td><td className="num">{cnt(4)}</td></tr>
          <tr><td>Marked, not answered</td><td className="num">{cnt(3)}</td></tr><tr><td>Not answered</td><td className="num">{cnt(1)}</td></tr>
          <tr><td>Not visited</td><td className="num">{cnt(0)}</td></tr>
        </tbody></table>
        <p className="mute small">Time left {fmtT(left)}. You cannot change answers after submitting.</p>
        <div className="bar"><button className="hot" onClick={() => { setDlg(null); finish(false); }}>Yes, submit</button><button onClick={() => setDlg(null)}>Go back to test</button></div>
      </Modal>
      <Modal open={!!dlg && dlg !== 'submit'} onClose={() => setDlg(null)}>
        {dlg && dlg !== 'submit' && <>
          <h2 style={{ color: 'var(--bad)' }}>Warning {x.viol} of {p.maxViol}</h2>
          <p>{dlg.warn} was detected and recorded. At {p.maxViol} warnings your test is submitted automatically.</p>
          <div className="bar"><button className="hot" onClick={() => { setDlg(null); try { document.documentElement.requestFullscreen?.().catch(() => {}); } catch { /* ignore */ } }}>Return to the test</button></div>
        </>}
      </Modal>
    </div>
  );
}
