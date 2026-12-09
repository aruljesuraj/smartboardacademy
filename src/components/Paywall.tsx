import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { doc, setDoc } from 'firebase/firestore';
import QRCode from 'qrcode';
import { db } from '../lib/firebase';
import { useSession } from '../lib/session';
import type { PayReq } from '../lib/types';
import { okUrl } from '../lib/util';
import { Modal, useCopy, useToast } from './ui';

/** UPI paywall: student pays, sends the UTR, an admin approves it on the Payments page. */
export default function Paywall({ open, onClose }: { open: boolean; onClose: () => void }) {
  const s = useSession();
  const toast = useToast();
  const { copy, fallback } = useCopy();
  const [txn, setTxn] = useState('');
  const [qr, setQr] = useState('');
  const [sent, setSent] = useState(false);
  const P = s.paySettings || {};
  const upi = P.upi
    ? `upi://pay?pa=${encodeURIComponent(P.upi)}&pn=${encodeURIComponent(P.payee || 'Smart Board Academy')}&am=${encodeURIComponent(String(P.amount || ''))}&cu=INR&tn=${encodeURIComponent('Smart Board lectures')}`
    : '';
  useEffect(() => {
    if (!open || !upi) return;
    QRCode.toDataURL(upi, { margin: 1, width: 220 }).then(setQr).catch(() => setQr(''));
  }, [open, upi]);
  useEffect(() => { if (open) setSent(false); }, [open]);

  const pending = !!(s.payreq && (!s.access || s.payreq.at > (s.access.at || 0)));
  const rejected = s.access?.status === 'rejected';
  let body;
  if (s.paid) {
    body = <><h2>You have full access</h2><p>Your payment is approved — enjoy every lecture!</p><div className="bar"><button className="pri" onClick={onClose}>OK</button></div></>;
  } else if (!P.amount || !(P.upi || okUrl(P.link))) {
    body = <><h2>Unlock all lectures</h2><p>Online payment isn't set up yet. Please contact Smart Board Academy to get full access.</p>
      <div className="bar">{s.admin && <Link className="btn hot" to="/payments" onClick={onClose}>Set up payments</Link>}<button className="pri" onClick={onClose}>OK</button></div></>;
  } else if (sent) {
    body = <><h2>Thank you!</h2><p>Your payment details were sent. Every lecture unlocks on all your devices as soon as the academy checks and approves your payment.</p><div className="bar"><button className="pri" onClick={onClose}>OK</button></div></>;
  } else if (pending) {
    body = <><h2>Payment sent — waiting for approval</h2><p>We received your payment details (reference <b>{s.payreq!.txn}</b>, ₹{s.payreq!.amount}). Every lecture unlocks as soon as the academy approves it.</p><div className="bar"><button className="pri" onClick={onClose}>OK</button></div></>;
  } else {
    const submit = async () => {
      const t = txn.trim();
      if (t.length < 6) return toast('Enter the transaction reference number');
      const p = s.profile!;
      const rec: PayReq = { uid: p.uid, name: p.name, contact: p.phone || p.email || '', txn: t.slice(0, 40), amount: P.amount!, at: Date.now() };
      try { await setDoc(doc(db, 'payreq', p.uid), rec); setSent(true); } catch { toast('Could not send. Please try again.'); }
    };
    body = <>
      <h2>Unlock all lectures</h2>
      {rejected && <div className="note" style={{ borderColor: 'var(--bad)', marginBottom: 10 }}>Your last payment could not be verified. Please pay again or contact the academy.</div>}
      <p className="mute" style={{ margin: 0 }}>The first video of every lesson is free. Pay once to watch every video.</p>
      <div className="price">₹{P.amount}</div>
      {P.what && <p style={{ margin: '0 0 6px' }}>{P.what}</p>}
      {P.upi && <div className="payg">
        <div className="qr">{qr ? <img src={qr} alt="UPI QR code" width={160} height={160} /> : 'Pay to the UPI ID shown'}</div>
        <div><b>Scan with any UPI app</b><span className="small mute">GPay, PhonePe, Paytm, BHIM</span>
          <div className="upid">UPI ID: <b>{P.upi}</b></div>
          <button onClick={() => copy(P.upi!)}>Copy UPI ID</button>
          <a className="btn" href={upi} style={{ marginTop: 6 }}>Open UPI app</a>
        </div>
      </div>}
      {okUrl(P.link) && <a className="btn pri" href={P.link} target="_blank" rel="noopener noreferrer" style={{ width: '100%', margin: '4px 0 6px' }}>Pay online</a>}
      <label htmlFor="ptx">After paying, enter the UPI transaction / reference number</label>
      <input id="ptx" placeholder="12-digit UTR number" inputMode="numeric" value={txn} onChange={(e) => setTxn(e.target.value)} />
      <div className="bar"><button className="hot" onClick={submit}>I have paid</button><button onClick={onClose}>Later</button></div>
    </>;
  }
  return <><Modal open={open} onClose={onClose}>{body}</Modal>{fallback}</>;
}
