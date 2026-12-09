import logo from './assets/logo.png';
import { useState, type ReactNode } from 'react';
import { Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { firebaseConfigured } from './lib/firebase';
import { ROLES, useSession } from './lib/session';
import { LOGOUT_ICON, NAVICON } from './lib/entryHtml';
import { Html, Modal, useToast } from './components/ui';
import Entry from './pages/Entry';
import SignIn from './pages/SignIn';
import Library from './pages/Library';
import Practice from './pages/Practice';
import Results from './pages/Results';
import Payments from './pages/Payments';
import TestGate from './pages/TestGate';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Entry />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/:sec" element={<Shell><SectionRoute /></Shell>} />
      <Route path="/t/:pid" element={<Shell><TestGate /></Shell>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function SectionRoute() {
  const { pathname } = useLocation();
  const sec = pathname.slice(1);
  if (['lectures', 'tests', 'materials', 'mindmaps'].includes(sec)) return <Library key={sec} sec={sec as never} />;
  if (sec === 'practice') return <Practice />;
  if (sec === 'results') return <Results />;
  if (sec === 'payments') return <Payments />;
  return <Navigate to="/lectures" replace />;
}

const NAV: [string, string][] = [['lectures', 'Lectures'], ['tests', 'Tests'], ['materials', 'Study materials'], ['mindmaps', 'Mind maps']];

function Shell({ children }: { children: ReactNode }) {
  const s = useSession();
  const nav = useNavigate();
  const loc = useLocation();
  const toast = useToast();
  const [askOut, setAskOut] = useState(false);
  const p = s.profile;
  const name = p?.name;
  const status = p
    ? ROLES[p.role] + (s.admin ? ' · Admin' : s.teacher ? ' · Teacher access' : p.role !== 'teacher' ? (s.paid ? ' · Full access' : ' · Free videos') : ' · Waiting for approval')
    : 'Sign in to watch lectures';
  const mode = !firebaseConfigured ? 'Firebase not configured' : !s.ready ? 'Connecting…' : s.admin ? 'Admin access' : s.teacher ? 'Teacher access' : s.user ? 'Student access' : 'Signed out';
  return (
    <div className="shell">
      <aside className="side">
        <Link className="logo" to="/"><img src={logo} alt="Smart Board Academy for NEET and JEE" width={298} height={176} /></Link>
        <nav className="tabs">
          <NavLink to="/" className="homeb" end><Html html={NAVICON.home} />Home</NavLink>
          <span className="grp">Learn</span>
          {NAV.map(([k, l]) => (
            <NavLink key={k} to={'/' + k} className={({ isActive }) => (isActive ? 'on' : '')}><Html html={NAVICON[k]} />{l}</NavLink>
          ))}
          <span className="grp">Exams</span>
          <NavLink to="/practice" className={({ isActive }) => (isActive ? 'on' : '')}><Html html={NAVICON.practice} />My practice tests</NavLink>
          <NavLink to="/results" className={({ isActive }) => (isActive ? 'on' : '')}><Html html={NAVICON.results} /><span>{p?.role === 'parent' ? "My child's results" : 'My results'}</span></NavLink>
          {s.admin && <NavLink to="/payments" className={({ isActive }) => (isActive ? 'on' : '')}><Html html={NAVICON.payments} />Payments &amp; members</NavLink>}
        </nav>
        <div className="who">
          <span className="av">{name ? name.trim()[0].toUpperCase() : '?'}</span>
          <span className="wn"><b>{name || 'Not signed in'}</b><small>{status}</small></span>
        </div>
        <button className="logout" onClick={() => (s.user ? setAskOut(true) : nav('/signin', { state: { next: loc.pathname } }))}>
          <Html html={LOGOUT_ICON} /><span>{s.user ? 'Log out' : 'Sign in'}</span>
        </button>
        <span className="mode">{mode}</span>
      </aside>
      <div className="col">
        {!firebaseConfigured && (
          <div className="wrap"><div className="note" style={{ margin: '20px 0 0', borderColor: 'var(--bad)' }}>
            <b>Firebase is not connected.</b> Add the VITE_FIREBASE_* values (see README) and rebuild. Sign-in and saving will not work until then.
          </div></div>
        )}
        {children}
        <footer><div className="wrap"><span><b style={{ color: 'var(--ink)' }}>Smart Board Academy</b> · for NEET and JEE</span><span>Physics · Chemistry · Biology · Maths — Class 11 &amp; 12</span></div></footer>
      </div>
      <Modal open={askOut} onClose={() => setAskOut(false)}>
        <h2>Log out?</h2>
        <p><b>{name || 'You'}</b> will be signed out on this device. Your account, payments and results stay saved and are still there on your other devices.</p>
        <div className="bar">
          <button className="hot" onClick={async () => { await s.logout(); setAskOut(false); toast('Logged out'); nav('/'); }}>Log out</button>
          <button onClick={() => setAskOut(false)}>Cancel</button>
        </div>
      </Modal>
    </div>
  );
}

/** Page = hero band + main content, matching the original layout. */
export function Page({ hero, children }: { hero: ReactNode; children: ReactNode }) {
  return (
    <>
      {hero}
      <main className="wrap" id="app" style={{ minHeight: '55vh' }}>{children}</main>
    </>
  );
}
export function HeroSmall({ title, sub, c }: { title: ReactNode; sub?: ReactNode; c?: string }) {
  return (
    <section id="hero" className="sm" style={{ ['--c' as string]: c || 'var(--board)' }}>
      <div className="wrap hsm"><h1>{title}</h1>{sub && <p>{sub}</p>}</div>
    </section>
  );
}
