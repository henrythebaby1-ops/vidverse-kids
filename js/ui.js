// Small helpers shared by every screen.
import { things } from './art.js';
export const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const btn = (cls, pic, label, extra = '') => `<button class="${cls}" aria-label="${label}" ${extra}>${pic}</button>`;
export function party(n) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = $('#party');
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i'); p.innerHTML = things.star();
    p.style.cssText = `left:${Math.random() * 100}%;--x:${Math.random() * 160 - 80}px;--r:${Math.random() * 720 - 360}deg;width:${18 + Math.random() * 30}px;animation-delay:${Math.random() * 0.5}s`;
    p.onanimationend = () => p.remove(); box.append(p);
  }
}
