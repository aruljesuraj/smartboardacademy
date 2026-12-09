import logo from '../assets/logo.png';
import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import {
  createUserWithEmailAndPassword, RecaptchaVerifier, sendPasswordResetEmail, signInWithEmailAndPassword,
  signInWithPhoneNumber, type ConfirmationResult,
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { HOMEOF, ROLES, useSession } from '../lib/session';
import { RICON } from '../lib/content';
import type { Profile, Role } from '../lib/types';
import { isEmail, normPhone } from '../lib/util';
import { Svg, useToast } from '../components/ui';

type Step = 'phone' | 'otp' | 'email' | 'profile';

const ERR: Record<string, string> = {
  'auth/invalid-phone-number': 'That mobile number is not valid.',
  'auth/too-many-requests': 'Too many tries. Please wait a few minutes and try again.',
  'auth/invalid-verification-code': 'That code is not right.',
  'auth/code-expired': 'That code has expired. Send a new one.',
  'auth/invalid-credential': 'Wrong email or password.',
  'auth/wrong-password': 'Wrong email or password.',
  'auth/user-not-found': 'No account with that email. Choose “Create account”.',
  'auth/email-already-in-use': 'That email already has an account. Choose “Sign in”.',
  'auth/weak-password': 'Use at least 8 characters.',
  'auth/quota-exceeded': 'SMS limit reached for today. Try email sign-in or try later.',
  'auth/billing-not-enabled': 'SMS sign-in is not switched on for this site yet. Use email for now.',
  'auth/operation-not-allowed': 'This sign-in method is not switched on yet. Ask the academy.',
};
const msg = (e: unknown) => ERR[(e as { code?: string })?.code || ''] || 'Something went wrong. Please try again.';

export default function SignIn() {
  const s = useSession();
  const loc = useLocation();
  const st = (loc.state || {}) as { next?: string; as?: string };
  const asTeacher = st.as === 'teacher';
  const toast = useToast();

  const [step, setStep] = useState<Step>('phone');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const conf = useRef<ConfirmationResult | null>(null);
  const verifier = useRef<RecaptchaVerifier | null>(null);
  const recap = useRef<HTMLDivElement>(null);

  useEffect(() => () => { verifier.current?.clear(); verifier.current = null; }, []);

  // Signed in but no profile yet → ask for name and role.
  const needProfile = !!s.user && s.profileLoaded && !s.profile;
  useEffect(() => { if (needProfile) setStep('profile'); }, [needProfile]);

  if (s.user && s.profile) {
    const next = st.next && st.next !== '/signin' && st.next !== '/' ? st.next : HOMEOF[s.profile.role] || '/lectures';
    return <Navigate to={next} replace />;
  }

  const run = (f: () => Promise<void>) => async () => {
    setErr(''); setBusy(true);
    try { await f(); } catch (e) { setErr(msg(e)); }
    setBusy(false);
  };

  const sendOtp = run(async () => {
    const p = normPhone(phone);
    if (!p) return setErr('Enter a valid 10-digit mobile number.');
    // A fresh invisible reCAPTCHA for every send (Firebase needs this to stop SMS abuse).
    verifier.current?.clear();
    const el = document.createElement('div');
    recap.current!.replaceChildren(el);
    verifier.current = new RecaptchaVerifier(auth, el, { size: 'invisible' });
    conf.current = await signInWithPhoneNumber(auth, '+91' + p, verifier.current);
    setCode('');
    setStep('otp');
  });
  const verifyOtp = run(async () => {
    if (!/^\d{6}$/.test(code.trim())) return setErr('Enter the 6-digit code.');
    await conf.current!.confirm(code.trim());
  });
  const emailGo = run(async () => {
    if (!isEmail(email)) return setErr('Enter a valid email address.');
    if (pw.length < 8) return setErr('Use at least 8 characters for your password.');
    if (creating) await createUserWithEmailAndPassword(auth, email.trim(), pw);
    else await signInWithEmailAndPassword(auth, email.trim(), pw);
  });
  const forgot = run(async () => {
    if (!isEmail(email)) return setErr('Type your email first, then tap “Forgot password”.');
    await sendPasswordResetEmail(auth, email.trim());
    toast('Password reset email sent');
  });
  const createProfile = (role: Role) => run(async () => {
    if (name.trim().length < 2) return setErr('Enter your full name.');
    const u = auth.currentUser!;
    const p: Profile = { uid: u.uid, name: name.trim().slice(0, 60), role, created: Date.now() };
    const ph = u.phoneNumber ? normPhone(u.phoneNumber) : null;
    if (ph) p.phone = ph;
    if (u.email) p.email = u.email.toLowerCase();
    await setDoc(doc(db, 'users', u.uid), p);
    toast('Welcome to Smart Board, ' + p.name.split(' ')[0] + '!');
  })();

  const n = { phone: 1, email: 1, otp: 2, profile: 4 }[step];
  const enter = (f: () => void) => (e: React.KeyboardEvent) => { if (e.key === 'Enter') f(); };
  const Err = () => <div className="aerr" role="alert">{err}</div>;

  return (
    <div id="auth"><div className="aw">
      <Link className="alogo" to="/"><img src={logo} alt="Smart Board Academy for NEET and JEE — home" width={203} height={120} /></Link>
      <div className="acard">
        <div className="astep" aria-hidden="true">{[1, 2, 3, 4].map((k) => <i key={k} className={k <= n ? 'on' : ''} />)}</div>

        {step === 'phone' && <>
          {asTeacher && <span className="chip on" style={{ ['--c' as string]: 'var(--acc)', marginBottom: 8, display: 'inline-block' }}>Teacher</span>}
          <h2>{asTeacher ? 'Teacher sign in' : 'Sign in or create account'}</h2>
          <p className="mute">Use your mobile number. We send a one-time code by SMS. The same login works on your phone, tablet and computer.</p>
          <label htmlFor="aph">Mobile number</label>
          <input id="aph" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={14} placeholder="98xxxxxxxx" autoFocus
            value={phone} onChange={(e) => setPhone(e.target.value)} onKeyDown={enter(sendOtp)} />
          <Err />
          <button className="hot afull" id="send-otp" disabled={busy} onClick={sendOtp}>{busy ? 'Sending…' : 'Send code'}</button>
          <div className="arow"><button className="alink" onClick={() => { setErr(''); setStep('email'); }}>Use email and password instead</button></div>
        </>}

        {step === 'otp' && <>
          <h2>Verify it’s you</h2>
          <p className="mute">Enter the 6-digit code sent to <b>+91 ••••••{normPhone(phone)?.slice(-4)}</b>.</p>
          <label htmlFor="aotp">Code</label>
          <input id="aotp" inputMode="numeric" maxLength={6} autoComplete="one-time-code" autoFocus value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} onKeyDown={enter(verifyOtp)} />
          <Err />
          <button className="hot afull" disabled={busy} onClick={verifyOtp}>{busy ? 'Checking…' : 'Verify'}</button>
          <div className="arow">
            <button className="alink" disabled={busy} onClick={sendOtp}>Send the code again</button>
            <button className="alink" onClick={() => { setErr(''); setStep('phone'); }}>Use a different number</button>
          </div>
        </>}

        {step === 'email' && <>
          <h2>{creating ? 'Create account with email' : 'Sign in with email'}</h2>
          <label htmlFor="aem">Email</label>
          <input id="aem" type="email" autoComplete="email" autoFocus value={email} onChange={(e) => setEmail(e.target.value)} />
          <label htmlFor="apw">Password</label>
          <input id="apw" type="password" autoComplete={creating ? 'new-password' : 'current-password'} placeholder="At least 8 characters"
            value={pw} onChange={(e) => setPw(e.target.value)} onKeyDown={enter(emailGo)} />
          <Err />
          <button className="hot afull" disabled={busy} onClick={emailGo}>{creating ? 'Create account' : 'Sign in'}</button>
          <div className="arow">
            <button className="alink" onClick={() => { setErr(''); setCreating(!creating); }}>{creating ? 'I already have an account' : 'Create a new account'}</button>
            {!creating && <button className="alink" onClick={forgot}>Forgot password?</button>}
          </div>
          <div className="arow"><button className="alink" onClick={() => { setErr(''); setStep('phone'); }}>Use mobile number instead</button></div>
        </>}

        {step === 'profile' && <>
          <h2>{asTeacher ? 'Create your teacher account' : 'Who are you?'}</h2>
          <p className="mute">{asTeacher
            ? 'You can set question papers once the academy approves your teacher account.'
            : 'This decides what you can open on Smart Board.'}</p>
          <label htmlFor="anm">Full name</label>
          <input id="anm" autoComplete="name" autoFocus value={name} onChange={(e) => setName(e.target.value)} />
          <Err />
          {(asTeacher
            ? [['teacher', 'Set question papers for your class', 'var(--acc)']]
            : [['student', 'Watch lectures, take tests, see your rank', 'var(--phy)'], ['parent', "Follow your child's scores and ranks", 'var(--bio)'], ['teacher', 'Set question papers for your class', 'var(--acc)']]
          ).map(([k, d, col]) => (
            <button key={k} className="role" disabled={busy} style={{ ['--rc' as string]: col }} onClick={() => createProfile(k as Role)}>
              <span className="ri"><Svg viewBox="0 0 24 24" html={RICON[k].replace(/^<svg[^>]*>|<\/svg>$/g, '')} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" /></span>
              <span className="t"><b>{ROLES[k]}</b><small>{d}</small></span>
            </button>
          ))}
          <div className="arow"><button className="alink" onClick={async () => { await s.logout(); setStep('phone'); }}>Cancel and sign out</button></div>
        </>}
        <div ref={recap} />
      </div>
      <p className="anote"><Link to="/">← Back to home</Link></p>
    </div></div>
  );
}
