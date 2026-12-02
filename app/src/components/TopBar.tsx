import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { KPIS, KPI_ORDER } from '../data/kpis';
import { attentionItems } from '../data/metrics';
import { TEAMS } from '../data/teams';
import { pathFor, useNav, type View } from '../hooks/useNav';
import { useDialogs } from './DialogContext';
import { Icon, type IconName } from './Icon';
import { NAV } from './navItems';

interface Result { id: string; label: string; hint: string; icon: IconName; go: () => void }

const TEAM_VIEWS: View[] = ['overview', 'delivery', 'quality', 'health'];
const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

/** Search that jumps to any view, team or KPI definition. Ctrl/⌘ K focuses it. */
function Search() {
  const navigate = useNavigate();
  const { period } = useNav();
  const { openKpi } = useDialogs();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const all = useMemo<Result[]>(() => {
    const label = (v: View) => NAV.find((n) => n.view === v)!;
    return [
      { id: 'leader', label: 'Leadership overview', hint: 'All teams', icon: 'grid', go: () => navigate(pathFor('leader', 'ai', period)) },
      ...TEAMS.flatMap((t) => TEAM_VIEWS.map((v) => ({
        id: `${t.id}-${v}`, label: `${t.name} · ${label(v).label}`, hint: 'Team view', icon: label(v).icon,
        go: () => navigate(pathFor(v, t.id, period)),
      }))),
      { id: 'guide', label: 'KPI guide', hint: 'Definitions', icon: 'book', go: () => navigate(pathFor('guide', 'ai', period)) },
      ...KPI_ORDER.map((k) => ({ id: `kpi-${k}`, label: KPIS[k].name, hint: 'KPI definition', icon: 'info' as IconName, go: () => openKpi(k) })),
    ];
  }, [navigate, openKpi, period]);

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return (words.length ? all.filter((r) => words.every((w) => r.label.toLowerCase().includes(w))) : all).slice(0, 8);
  }, [all, q]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); inputRef.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const choose = (r: Result | undefined) => {
    if (!r) return;
    r.go();
    setQ('');
    setOpen(false);
    inputRef.current?.blur();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setActive((a) => Math.min(results.length - 1, a + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(results[active]); }
    else if (e.key === 'Escape') { setOpen(false); setQ(''); }
  };

  const showList = open && results.length > 0;
  return (
    <div className="search" role="search">
      <Icon name="search" size={16} />
      <input
        ref={inputRef}
        id="global-search"
        type="text"
        role="combobox"
        aria-expanded={showList}
        aria-controls="search-list"
        aria-activedescendant={showList ? `sr-${results[active]?.id}` : undefined}
        aria-autocomplete="list"
        aria-label="Search views, teams and KPIs"
        placeholder="Search views, teams, KPIs…"
        value={q}
        onChange={(e) => { setQ(e.target.value); setActive(0); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        onKeyDown={onKeyDown}
      />
      <kbd aria-hidden>⌘K</kbd>
      {showList && (
        <ul className="search-list" id="search-list" role="listbox" aria-label="Results">
          {results.map((r, i) => (
            <li key={r.id} id={`sr-${r.id}`} role="option" aria-selected={i === active}
              onMouseDown={(e) => { e.preventDefault(); choose(r); }} onMouseEnter={() => setActive(i)}>
              <span className="search-ico"><Icon name={r.icon} size={14} /></span>
              <span className="search-label">{r.label}</span>
              <span className="search-hint">{r.hint}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function TopBar() {
  const { view, period, lastTeam } = useNav();
  const nav = NAV.find((n) => n.view === view)!;
  const count = attentionItems().length;
  return (
    <header className="topbar">
      <div className="topbar-title">
        <span className="date-line">{today}</span>
        <span className="crumb"><Icon name={nav.icon} size={18} />{nav.label}</span>
      </div>
      <div className="topbar-actions">
        <Search />
        <Link className="round-btn" to={pathFor('leader', lastTeam, period)} aria-label={`${count} KPIs need attention. Open the leadership overview.`}>
          <Icon name="bell" size={18} />
          {count > 0 && <span className="round-badge" aria-hidden>{count}</span>}
        </Link>
        <span className="sample-pill" title="Teams and numbers are made up for this prototype. Team-level data only.">
          <Icon name="database" size={14} />Sample data
        </span>
      </div>
    </header>
  );
}
