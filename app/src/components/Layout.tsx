import { useLayoutEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { attentionItems } from '../data/metrics';
import { pathFor, useNav } from '../hooks/useNav';
import { useTheme } from '../hooks/useTheme';
import { Icon } from './Icon';
import { NAV } from './navItems';
import { DialogProvider } from './DialogContext';
import { TopBar } from './TopBar';
import logo from '../assets/logo.png';

/** How long the entrance animations run before the view drops the .entering class. */
const ENTER_MS = 2200;

export function Layout() {
  const { view, period, lastTeam } = useNav();
  const location = useLocation();
  const { theme, toggle } = useTheme();
  const scrollRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const viewKey = location.pathname + location.search;
  // The view stays in its entrance state until the stagger has finished.
  const [settledKey, setSettledKey] = useState<string | null>(null);
  const entering = settledKey !== viewKey;
  const activeIdx = NAV.findIndex((n) => n.view === view);
  const attention = attentionItems().length;

  // Page change: number each card and table row so CSS can stagger them, reset scroll.
  useLayoutEffect(() => {
    const root = viewRef.current;
    if (!root) return;
    root.querySelectorAll<HTMLElement>('.page-head, .hero, .card').forEach((el, i) => el.style.setProperty('--i', String(i)));
    root.querySelectorAll('table').forEach((t) =>
      t.querySelectorAll<HTMLElement>('tbody tr').forEach((tr, r) => tr.style.setProperty('--r', String(r))));
    root.querySelectorAll<HTMLElement>('.attention-list li').forEach((li, r) => li.style.setProperty('--r', String(r)));
    scrollRef.current?.scrollTo({ top: 0 });
    const t = window.setTimeout(() => setSettledKey(viewKey), ENTER_MS);
    return () => window.clearTimeout(t);
  }, [viewKey]);

  const focusSearch = () => document.getElementById('global-search')?.focus();

  return (
    <DialogProvider>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <div className="backdrop" aria-hidden />
      <div className="shell">
        <div className="backdrop-emblem" aria-hidden />
        <nav className="sidebar" aria-label="Dashboard views">
          <img className="brand-logo" src={logo} alt="402nd Software Engineering Group" width={40} height={41} />
          <div className="nav-list">
            {activeIdx >= 0 && <span className="nav-glow" style={{ ['--idx' as string]: activeIdx }} aria-hidden><span className="nav-tab" /></span>}
            {NAV.map((n) => (
              <Link key={n.view} className="nav-item" to={pathFor(n.view, lastTeam, period)} aria-label={n.label} aria-current={view === n.view ? 'page' : undefined}>
                <Icon name={n.icon} size={18} />
                <span className="tip" aria-hidden>
                  {n.label}
                  {n.view === 'leader' && attention > 0 && <b>{attention}</b>}
                </span>
              </Link>
            ))}
          </div>
          <div className="nav-foot">
            <button className="nav-item" onClick={focusSearch} aria-label="Search (Ctrl or Command K)">
              <Icon name="search" size={18} />
              <span className="tip" aria-hidden>Search <b>⌘K</b></span>
            </button>
            <button ref={toggleRef} className="nav-item" onClick={() => toggle(toggleRef.current)}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
              <span className="tip" aria-hidden>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
            </button>
          </div>
        </nav>
        <div className="content" ref={scrollRef}>
          <TopBar />
          <main className="main" id="main" tabIndex={-1}>
            <div key={viewKey} ref={viewRef} className={`view${entering ? ' entering' : ''}`}>
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </DialogProvider>
  );
}
