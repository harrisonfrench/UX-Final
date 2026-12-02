import { useEffect, useRef, useState } from 'react';

const NUM = /\d+(?:\.\d+)?/;

function ms(name: string, fallback: number): number {
  const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
  return Number.isFinite(v) ? v : fallback;
}

/**
 * Counts the first number in `value` up from 0 when the view loads, then shows `value`
 * exactly. Screen readers only ever get the final text. The start is delayed to match its
 * card's entrance (the card's --i index, set by Layout).
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = value.match(NUM);
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [text, setText] = useState(() => (match && !reduce ? value.replace(NUM, match[0].replace(/\d/g, '0')) : value));

  useEffect(() => {
    if (!match || reduce) { setText(value); return; }
    const target = parseFloat(match[0]);
    const decimals = match[0].includes('.') ? match[0].split('.')[1].length : 0;
    const host = ref.current?.closest<HTMLElement>('[style*="--i"]');
    const i = host ? parseFloat(host.style.getPropertyValue('--i')) || 0 : 0;
    const entering = !!ref.current?.closest('.entering');
    const delay = entering ? ms('--delay-first', 120) + i * ms('--stagger-card', 60) : 0;
    const dur = ms('--dur-count', 800);
    let raf = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / dur));
      const eased = 1 - Math.pow(1 - p, 3);
      setText(p >= 1 ? value : value.replace(NUM, (target * eased).toFixed(decimals)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span className={className} ref={ref}>
      <span aria-hidden>{text}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
