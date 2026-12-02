import { useCallback, useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';
const KEY = 'sweg-theme';

const listeners = new Set<() => void>();
const read = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

function apply(next: Theme) {
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem(KEY, next); } catch { /* private mode */ }
  listeners.forEach((l) => l());
}

/** Reads a duration token like "560ms" from tokens.css. */
function token(name: string, fallback: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

/**
 * Organic blob outline, centred on (cx, cy), as an SVG path with a fixed command list
 * (M + 8 C + Z) so the browser can interpolate between keyframes.
 */
function blob(cx: number, cy: number, r: number, t: number): string {
  const n = 8;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    // Two out-of-phase waves give the uneven, liquid edge seen in the reference.
    const wobble = 1 + 0.22 * Math.sin(a * 2 + t * 5) + 0.12 * Math.sin(a * 3 - t * 7);
    const rr = Math.max(0.5, r * wobble);
    return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr];
  });
  const f = (v: number) => v.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    // Catmull-Rom to cubic Bezier for a smooth closed curve.
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return `path('${d} Z')`;
}

/**
 * Switches theme. The new theme grows out of the toggle button as a liquid blob
 * (View Transitions API + animated clip-path), like the reference recording.
 * Fallbacks: circle reveal if path() clip is unsupported, instant switch with no API,
 * and a plain cross-fade for prefers-reduced-motion.
 */
export function switchTheme(next: Theme, origin?: HTMLElement | null) {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> ; finished: Promise<void> } };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!doc.startViewTransition) { apply(next); return; }

  const root = document.documentElement;
  root.classList.add(reduce ? 'vt-fade' : 'vt-blob');
  const vt = doc.startViewTransition(() => apply(next));
  vt.finished.finally(() => root.classList.remove('vt-fade', 'vt-blob'));
  if (reduce) return;

  const box = origin?.getBoundingClientRect();
  const cx = box ? box.left + box.width / 2 : 40;
  const cy = box ? box.top + box.height / 2 : innerHeight - 40;
  const far = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy));
  const duration = parseFloat(token('--dur-theme', '560ms')) || 560;
  const easing = token('--ease-theme', 'ease-in-out');

  vt.ready.then(() => {
    const usePath = CSS.supports('clip-path', "path('M0 0 L1 0 L1 1 Z')");
    const steps = 14;
    const clipPath = usePath
      ? Array.from({ length: steps + 1 }, (_, i) => blob(cx, cy, (far * 1.45 * i) / steps, i / steps))
      : [`circle(0px at ${cx}px ${cy}px)`, `circle(${far}px at ${cx}px ${cy}px)`];
    root.animate({ clipPath }, { duration, easing, fill: 'both', pseudoElement: '::view-transition-new(root)' });
  });
}

export function useTheme() {
  const theme = useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    read,
  );
  const toggle = useCallback((origin?: HTMLElement | null) => switchTheme(read() === 'dark' ? 'light' : 'dark', origin), []);
  return { theme, toggle };
}

export const THEME_STORAGE_KEY = KEY;
