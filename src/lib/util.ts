export const okUrl = (u: unknown) => /^https:\/\//i.test(String(u || ''));
export const rid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
export const fmtT = (s: number) => {
  s = Math.max(0, Math.floor(s));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(x).padStart(2, '0');
};
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
export async function sha(t: string) {
  return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
}
/** 10-digit Indian mobile from any input, or null. */
export function normPhone(v: string): string | null {
  const d = String(v || '').replace(/\D/g, '');
  const t = d.length === 12 && d.startsWith('91') ? d.slice(2) : d;
  return /^[6-9]\d{9}$/.test(t) ? t : null;
}
export const isEmail = (v: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim());
export const secs = (p: { sec?: string }) => String(p.sec || 'General').split(',').map((x) => x.trim()).filter(Boolean);
export function loadScript(src: string) {
  return new Promise<void>((ok, no) => {
    if (document.querySelector(`script[src="${src}"]`)) return ok();
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => ok();
    s.onerror = () => no(new Error('load failed'));
    document.head.append(s);
  });
}
export const testLink = (pid: string) => location.href.split('#')[0] + '#/t/' + pid;
