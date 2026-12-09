import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

/* ---------- toast ---------- */
const ToastCtx = createContext<(m: string) => void>(() => {});
export const useToast = () => useContext(ToastCtx);
export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<{ m: string; k: number } | null>(null);
  const show = useCallback((m: string) => setMsg({ m, k: Date.now() }), []);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 2600);
    return () => clearTimeout(t);
  }, [msg]);
  return (
    <ToastCtx.Provider value={show}>
      {children}
      {msg && <div className="toast" key={msg.k} role="status">{msg.m}</div>}
    </ToastCtx.Provider>
  );
}

/* ---------- modal dialog (native <dialog>) ---------- */
export function Modal({ open, onClose, children }: { open: boolean; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} onCancel={(e) => { e.preventDefault(); onClose(); }}>
      {open && children}
    </dialog>
  );
}

/** Copy text, or show it in a dialog when the clipboard is blocked. */
export function useCopy() {
  const toast = useToast();
  const [text, setText] = useState<string | null>(null);
  const copy = async (t: string) => {
    try { await navigator.clipboard.writeText(t); toast('Copied'); } catch { setText(t); }
  };
  const fallback = (
    <Modal open={text != null} onClose={() => setText(null)}>
      <h2>Copy this</h2>
      <textarea rows={5} readOnly value={text || ''} />
      <div className="bar"><button className="pri" onClick={() => setText(null)}>Done</button></div>
    </Modal>
  );
  return { copy, fallback };
}

export const Svg = ({ html, ...p }: { html: string } & React.SVGProps<SVGSVGElement>) => (
  <svg {...p} dangerouslySetInnerHTML={{ __html: html }} />
);
export const Html = ({ html, className }: { html: string; className?: string }) => (
  <span className={className} style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />
);
export const Loading = ({ text = 'Loading…' }: { text?: string }) => <p className="mute" style={{ margin: '40px 0' }}>{text}</p>;
export const Meter = ({ a, b }: { a: number; b: number }) => (
  <div className="meter"><i style={{ width: `${b ? Math.round((a / b) * 100) : 0}%` }} /></div>
);
