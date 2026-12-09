import logo from '../assets/logo.png';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ICON, nTopics, SUB, SUBJECT_KEYS, TOTAL_LESSONS, TOTAL_TOPICS, type ClassNo, type SubjectKey } from '../lib/content';
import { ART, FOOTCOLS, NTA, STEPS, STRIP, XMENU } from '../lib/entryHtml';
import { HOMEOF, useSession } from '../lib/session';
import { Svg } from '../components/ui';

interface Hit { k: SubjectKey; c: ClassNo; i: number; label: string; where: string }

export default function Entry() {
  const s = useSession();
  const nav = useNavigate();
  const [xopen, setXopen] = useState(false);
  const [q, setQ] = useState('');
  const [showRes, setShowRes] = useState(false);
  const exRef = useRef<HTMLDivElement>(null);

  const IDX = useMemo(() => {
    const out: Hit[] = [];
    for (const k of SUBJECT_KEYS) for (const c of [11, 12] as ClassNo[])
      SUB[k][c].forEach((l, i) => {
        out.push({ k, c, i, label: l.ch, where: `${SUB[k].name} · Class ${c} · lesson ${i + 1}` });
        l.t.forEach((t) => out.push({ k, c, i, label: t, where: `${SUB[k].name} · Class ${c} · ${l.ch}` }));
      });
    return out;
  }, []);
  const v = q.trim().toLowerCase();
  const hits = v.length < 2 ? [] : IDX.filter((x) => x.label.toLowerCase().includes(v)).slice(0, 8);
  const openHit = (x: Hit) => nav(`/lectures?sub=${x.k}&cls=${x.c}&ch=${x.i}`);

  useEffect(() => {
    const f = (e: MouseEvent) => {
      if (!exRef.current?.contains(e.target as Node)) setXopen(false);
      if (!(e.target as Element).closest?.('.esearch')) setShowRes(false);
    };
    document.addEventListener('click', f);
    return () => document.removeEventListener('click', f);
  }, []);

  const pickRole = (role: string) => {
    if (s.profile) nav(HOMEOF[s.profile.role] || '/lectures');
    else nav('/signin', { state: { next: HOMEOF[role], as: role } });
  };

  return (
    <div id="entry">
      <header className="ebar">
        <div className="eleft">
          <div className={'explore' + (xopen ? ' open' : '')} ref={exRef}>
            <button aria-expanded={xopen} aria-haspopup="true" onClick={(e) => { e.stopPropagation(); setXopen(!xopen); }}>
              Explore <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M5 8h14l-7 9z" /></svg>
            </button>
            <div style={{ display: 'contents' }} onClick={() => setXopen(false)} dangerouslySetInnerHTML={{ __html: XMENU }} />
          </div>
          <div className="esearch">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
            <input type="search" placeholder="Search chapters and topics" aria-label="Search chapters and topics" autoComplete="off"
              value={q} onChange={(e) => { setQ(e.target.value); setShowRes(true); }}
              onKeyDown={(e) => { if (e.key === 'Enter' && hits[0]) openHit(hits[0]); if (e.key === 'Escape') setShowRes(false); }} />
            {showRes && v.length >= 2 && (
              <div className="sres">
                {hits.length ? hits.map((x, n) => (
                  <button key={n} onClick={() => openHit(x)}><b>{x.label}</b><small>{x.where}</small></button>
                )) : <div className="none">No chapter or topic matches that.</div>}
              </div>
            )}
          </div>
        </div>
        <Link className="elogo" to="/"><img src={logo} alt="Smart Board Academy for NEET and JEE" width={156} height={92} /></Link>
        <div className="eright">
          {s.profile ? (
            <Link className="ebtn" to={HOMEOF[s.profile.role] || '/lectures'}>Open my dashboard</Link>
          ) : (
            <>
              <Link className="elink" to="/signin" state={{ as: 'teacher', next: '/practice' }}>Teacher login</Link>
              <Link className="ebtn" to="/signin" state={{ as: 'student' }}>Student login</Link>
            </>
          )}
        </div>
      </header>
      <section className="ehero">
        <div>
          <h1>Smart Board Academy gets you <em>exam-ready</em> for NEET &amp; JEE</h1>
          <p className="intro">Learn every NCERT lesson through topic-wise lectures, study materials and mind maps, then practise in real NTA-style tests set by your teachers.</p>
          <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: ART }} />
        </div>
        <div className="start">
          <h2>Start learning today — who are you?</h2>
          <RoleBtn role="student" col="var(--phy)" title="Student" sub="Preparing for NEET or JEE" onClick={pickRole}
            icon='<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>' />
          <RoleBtn role="parent" col="var(--bio)" title="Parent" sub="Following my child's scores and ranks" onClick={pickRole}
            icon='<circle cx="9" cy="7" r="3"/><circle cx="17" cy="10" r="2.4"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M14 20c0-2.6 1.4-4.5 3-4.5s4 1.9 4 4.5"/>' />
          <RoleBtn role="teacher" col="var(--acc)" title="Teacher" sub="Setting question papers for my class" onClick={pickRole}
            icon='<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 8h6M7 11h4"/>' />
          <p>Already took a test? <Link to="/results">See my results</Link></p>
        </div>
      </section>
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: STRIP }} />
      <section className="hs" style={{ background: 'var(--bg)' }}><div className="in">
        <h2>Pick your subject</h2>
        <p className="sub">All four NEET and JEE subjects, every NCERT lesson of Class 11 and 12, split into topics.</p>
        <div className="hsub">
          {SUBJECT_KEYS.map((k) => {
            const sb = SUB[k];
            return (
              <article className="hsc" key={k} style={{ ['--c' as string]: sb.c }}>
                <div className="top"><b>{sb.name}</b><span>{sb[11].length} + {sb[12].length} lessons · {nTopics(k)} topics</span><Svg viewBox="0 0 64 64" html={ICON[k]} /></div>
                <ul>{sb[11].slice(0, 3).map((l) => <li key={l.ch}>{l.ch}</li>)}<li style={{ listStyle: 'none', marginLeft: -16 }}>and {sb[11].length + sb[12].length - 3} more</li></ul>
                <div className="bt">
                  <button onClick={() => nav(`/lectures?sub=${k}&cls=11`)}>Class 11</button>
                  <button onClick={() => nav(`/lectures?sub=${k}&cls=12`)}>Class 12</button>
                </div>
              </article>
            );
          })}
        </div>
      </div></section>
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: STEPS + NTA }} />
      <section className="hs" style={{ background: 'var(--bg)' }}><div className="in">
        <div className="tband"><div><h2>Teachers: run your own tests</h2><p>Build a question paper in minutes and share one link with your whole class.</p>
          <ol><li>Type or paste your questions — NEET, JEE or your own pattern.</li><li>Share the test link; students sign in with their mobile number and start.</li><li>Publish results — every student gets their score and rank.</li></ol></div>
          <div className="ctas"><Link className="btn hot" to="/practice">Create a question paper</Link></div></div>
        <div className="nums">
          {([[4, 'subjects'], [2, 'classes — 11 and 12'], [TOTAL_LESSONS, 'NCERT lessons'], [TOTAL_TOPICS, 'topics to learn']] as const).map(([n, l]) => (
            <div key={l}><b>{n}</b><span>{l}</span></div>
          ))}
        </div>
      </div></section>
      <footer className="efoot"><div className="in">
        <div><img src={logo} alt="Smart Board Academy for NEET and JEE" width={143} height={84} /><p>Lectures, study materials, mind maps and NTA-style tests for NEET and JEE aspirants.</p></div>
        <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: FOOTCOLS }} />
      </div><div className="cp"><span>© Smart Board Academy</span><span>Academy for NEET and JEE</span></div></footer>
    </div>
  );
}

function RoleBtn(p: { role: string; col: string; title: string; sub: string; icon: string; onClick: (r: string) => void }) {
  return (
    <button className="role" style={{ ['--rc' as string]: p.col }} onClick={() => p.onClick(p.role)}>
      <span className="ri"><Svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" html={p.icon} /></span>
      <span className="t"><b>{p.title}</b><small>{p.sub}</small></span>
      <svg className="go" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M9 6l6 6-6 6" /></svg>
    </button>
  );
}
