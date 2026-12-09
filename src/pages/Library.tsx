import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { deleteDoc, doc, writeBatch } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { BOARD, ICON, LOCK, nTopics, SEC, SICON, SUB, SUBJECT_KEYS, TOTAL_LESSONS, TOTAL_TOPICS, type ClassNo, type SectionKey, type SubjectKey } from '../lib/content';
import { useSession } from '../lib/session';
import { useLinks } from '../lib/useLinks';
import { okUrl } from '../lib/util';
import { Html, Meter, Modal, Svg, useToast } from '../components/ui';
import Paywall from '../components/Paywall';

const CHEV = '<path d="M6 9l6 6 6-6"/>';

export default function Library({ sec }: { sec: SectionKey }) {
  const s = useSession();
  const nav = useNavigate();
  const [sp, setSp] = useSearchParams();
  const sub = (SUBJECT_KEYS.includes(sp.get('sub') as SubjectKey) ? sp.get('sub') : 'phy') as SubjectKey;
  const cls = (sp.get('cls') === '12' ? 12 : 11) as ClassNo;
  const focus = sp.get('ch');
  const [open, setOpen] = useState<Set<number>>(() => new Set(focus != null ? [+focus] : []));
  const [edit, setEdit] = useState<{ ch: number; j: number } | null>(null);
  const [pay, setPay] = useState(false);
  const accRef = useRef<HTMLDivElement>(null);
  const { meta, urls } = useLinks(s.teacher || s.paid);
  const S = SEC[sec], v = SUB[sub], L = v[cls];
  const pre = `${sec}-${sub}-${cls}-`;
  const ready = (p: string) => Object.keys(meta).filter((k) => k.startsWith(p)).length;
  const n = nTopics(sub, cls), d = ready(pre);

  useEffect(() => {
    if (focus == null) return;
    const el = accRef.current?.children[+focus] as HTMLElement | undefined;
    if (el) setTimeout(() => el.scrollIntoView({ block: 'start', behavior: 'smooth' }), 60);
  }, [focus]);

  const pick = (k: SubjectKey, c: ClassNo) => { setOpen(new Set()); setSp({ sub: k, cls: String(c) }, { replace: true }); };
  const toggle = (i: number) => setOpen((o) => { const x = new Set(o); if (x.has(i)) x.delete(i); else x.add(i); return x; });
  const canWatch = (j: number) => !!s.profile && (j === 0 || s.paid || s.teacher);
  const lockClick = () => {
    if (!s.user) nav('/signin', { state: { next: '/' + sec + '?' + sp.toString() } });
    else setPay(true);
  };

  return (
    <>
      <section id="hero"><div className="wrap hero"><div>
        <span className="kick"><Svg viewBox="0 0 24 24" html={SICON[sec]} />{S.label}</span>
        <h1>{S.label} for NEET &amp; JEE</h1>
        <p className="lead">Choose a subject and class, then open any lesson to find the {S.kind} for each topic.</p>
        <div className="facts"><span><b>4</b>subjects</span><span><b>{TOTAL_LESSONS}</b>lessons</span><span><b>{TOTAL_TOPICS}</b>topics</span><span><b>{ready(sec + '-')}</b>{S.kind}s ready</span></div>
      </div><Html html={BOARD} /></div></section>
      <main className="wrap" id="app" style={{ minHeight: '55vh' }}>
        <div className="picker" style={{ ['--c' as string]: v.c }}>
          <div className="sp" role="tablist" aria-label="Subject">
            {SUBJECT_KEYS.map((k) => (
              <button key={k} role="tab" aria-selected={k === sub} className={k === sub ? 'on' : ''} style={{ ['--c' as string]: SUB[k].c }} onClick={() => pick(k, cls)}>
                <i><Svg viewBox="0 0 64 64" html={ICON[k]} /></i><span>{SUB[k].name}<small>{SUB[k][11].length + SUB[k][12].length} lessons</small></span>
              </button>
            ))}
          </div>
          <div className="cl" role="tablist" aria-label="Class">
            {([11, 12] as ClassNo[]).map((c) => <button key={c} role="tab" aria-selected={c === cls} className={c === cls ? 'on' : ''} onClick={() => pick(sub, c)}>Class {c}</button>)}
          </div>
        </div>
        <div className="sumr" style={{ ['--c' as string]: v.c }}>
          <h2>{v.name} · Class {cls}</h2>
          <span className="mute">{L.length} lessons · {d} of {n} {S.kind}s ready</span>
          <Meter a={d} b={n} />
          <button onClick={() => setOpen(open.size === L.length ? new Set() : new Set(L.map((_, i) => i)))}>{open.size === L.length ? 'Collapse all' : 'Expand all'}</button>
        </div>
        <div className="accs" style={{ ['--c' as string]: v.c }} ref={accRef}>
          {L.map((l, i) => {
            const o = open.has(i), k = ready(pre + i + '-');
            return (
              <div key={i} className={'acc' + (o ? ' open' : '')}>
                <button className="ah" aria-expanded={o} onClick={() => toggle(i)}>
                  <span className="no">{i + 1}</span>
                  <span className="t"><b>{l.ch}</b><small>{l.t.length} topics · {k ? k + ' ready' : 'coming soon'}</small></span>
                  <span className="mini"><Meter a={k} b={l.t.length} /></span>
                  <Svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" html={CHEV} />
                </button>
                {o && <div className="ab">{l.t.map((t, j) => {
                  const key = pre + i + '-' + j, m = meta[key], url = urls[key];
                  return (
                    <div className="tr" key={j}>
                      <span className={'d' + (m ? ' ok' : '')}>{m ? '✓' : j + 1}</span>
                      <div className="t">
                        <b>{t}{sec === 'lectures' && j === 0 && <span className="chip on free">Free</span>}</b>
                        <span>{m ? m.note || 'Ready' : 'No link added yet'}</span>
                      </div>
                      <div className="act">
                        {m && (sec !== 'lectures' || canWatch(j)) && url && okUrl(url) ? (
                          <a className="btn go" href={url} target="_blank" rel="noopener noreferrer"><Svg width="15" height="15" viewBox="0 0 24 24" html={SICON[sec]} />{S.verb}</a>
                        ) : m && sec === 'lectures' ? (
                          <button className="lockb" onClick={lockClick}><Html html={LOCK} />{s.user ? 'Unlock' : 'Sign in to watch'}</button>
                        ) : null}
                        {s.teacher && <button onClick={() => setEdit({ ch: i, j })}>{m ? 'Edit' : '+ Add link'}</button>}
                      </div>
                    </div>
                  );
                })}</div>}
              </div>
            );
          })}
        </div>
        {s.teacher && <p className="small mute" style={{ margin: '-36px 0 56px' }}>Teachers: open a lesson and use “+ Add link” to paste a YouTube, Google Drive, PDF or test link (https). Students only see the {S.verb} button.</p>}
      </main>
      <Modal open={!!edit} onClose={() => setEdit(null)}>
        {edit && <EditLink sec={sec} sub={sub} cls={cls} ch={edit.ch} j={edit.j} note={meta[pre + edit.ch + '-' + edit.j]?.note || ''} url={urls[pre + edit.ch + '-' + edit.j] || ''} has={!!meta[pre + edit.ch + '-' + edit.j]} onDone={() => setEdit(null)} />}
      </Modal>
      <Paywall open={pay} onClose={() => setPay(false)} />
    </>
  );
}

function EditLink(p: { sec: SectionKey; sub: SubjectKey; cls: ClassNo; ch: number; j: number; note: string; url: string; has: boolean; onDone: () => void }) {
  const toast = useToast();
  const [url, setUrl] = useState(p.url);
  const [note, setNote] = useState(p.note);
  const key = `${p.sec}-${p.sub}-${p.cls}-${p.ch}-${p.j}`;
  const locked = p.sec === 'lectures' && p.j > 0; // first video of each lesson is free
  const save = async () => {
    if (!okUrl(url.trim())) return toast('Link must start with https://');
    try {
      const b = writeBatch(db);
      b.set(doc(db, 'linkMeta', key), { note: note.trim().slice(0, 80), locked });
      b.set(doc(db, 'links', key), { url: url.trim(), locked });
      await b.commit();
      p.onDone();
    } catch { toast('Could not save — only approved teachers can add links'); }
  };
  const remove = async () => {
    try { await Promise.all([deleteDoc(doc(db, 'linkMeta', key)), deleteDoc(doc(db, 'links', key))]); p.onDone(); } catch { toast('Could not remove'); }
  };
  return <>
    <h2>{SUB[p.sub][p.cls][p.ch].t[p.j]}</h2>
    <p className="mute small">{SEC[p.sec].label} · {SUB[p.sub].name} Class {p.cls}{locked ? ' · paid members only' : p.sec === 'lectures' ? ' · free video' : ''}</p>
    <label htmlFor="lu">Link (must start with https://)</label>
    <input id="lu" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://youtube.com/…" />
    <label htmlFor="ln">Short note for students (optional)</label>
    <input id="ln" value={note} onChange={(e) => setNote(e.target.value)} placeholder="45 min · by R. Kumar" />
    <div className="bar">
      <button className="pri" onClick={save}>Save</button>
      {p.has && <button onClick={remove}>Remove</button>}
      <button onClick={p.onDone}>Cancel</button>
    </div>
  </>;
}
