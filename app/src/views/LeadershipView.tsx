import { Link } from 'react-router-dom';
import { KPIS, KPI_GROUPS, KPI_ORDER } from '../data/kpis';
import { attentionItems, latestValue, orgMedianLatest, shortValue, statusOf, valueParts } from '../data/metrics';
import { DATA_AS_OF, TEAMS, teamName, type Team } from '../data/teams';
import { pathFor, useNav } from '../hooks/useNav';
import { CountUp } from '../components/CountUp';
import { useDialogs } from '../components/DialogContext';
import { Icon } from '../components/Icon';
import { PageHeader } from '../components/PageHeader';
import { StatusChip } from '../components/StatusChip';

const initials = (t: Team) => t.name.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).map((w) => w[0]).join('');

/** Blue hero: status summary across every team and KPI, with the % on target ring. */
function Hero() {
  const { period } = useNav();
  const { openExport } = useDialogs();
  const items = attentionItems();
  const total = TEAMS.length * KPI_ORDER.length;
  const count = (s: number) => TEAMS.reduce((n, t) => n + KPI_ORDER.filter((k) => statusOf(k, t.id) === s).length, 0);
  const stats = [
    { n: count(0), label: 'On target', icon: 'check' as const },
    { n: count(1), label: 'Watch', icon: 'warn' as const },
    { n: count(2), label: 'Off target', icon: 'x' as const },
  ];
  const pct = Math.round((stats[0].n / total) * 100);
  // Team badges sit on the ring, A–Z clockwise from the top. Not a ranking.
  const angle = (i: number) => -90 + (i * 360) / TEAMS.length - 30;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-main">
        <span className="hero-pill"><span className="hero-dot" aria-hidden />Sample data · {TEAMS.length} teams · {KPI_ORDER.length} KPIs each</span>
        <h2 className="hero-title" id="hero-title">{items.length} team KPIs need <em>attention</em></h2>
        <p className="hero-sub">Latest value for every team on every KPI. Data as of {DATA_AS_OF}.</p>
        <div className="hero-stats">
          {stats.map((st) => (
            <div className="hero-stat" key={st.label}>
              <CountUp className="hero-stat-num" value={String(st.n)} />
              <span className="hero-stat-label"><Icon name={st.icon} size={12} />{st.label}</span>
            </div>
          ))}
        </div>
        <div className="hero-actions">
          <button className="pill-light" onClick={() => openExport(period)}><Icon name="download" />Export for leadership review</button>
          <Link className="pill-ghost" to={pathFor('guide', 'ai', period)}><Icon name="book" />KPI guide</Link>
        </div>
      </div>
      <div className="ring-wrap">
        <svg className="ring" viewBox="0 0 120 120" role="img" aria-label={`${pct}% of ${total} team KPIs are on target.`}>
          <circle cx="60" cy="60" r="50" className="ring-track" />
          <circle cx="60" cy="60" r="50" className="ring-fill" pathLength={100} style={{ ['--p' as string]: pct }} />
        </svg>
        <div className="ring-center" aria-hidden>
          <CountUp className="ring-num" value={`${pct}%`} />
          <span className="ring-label">on target</span>
        </div>
        {TEAMS.map((t, i) => (
          <Link key={t.id} className="orbit" to={pathFor('overview', t.id, period)} aria-label={`${t.name} team overview`} title={t.name}
            style={{ ['--a' as string]: `${angle(i)}deg` }}>
            {initials(t)}
          </Link>
        ))}
      </div>
    </section>
  );
}

export function LeadershipView() {
  const { period } = useNav();
  const items = attentionItems();

  return (
    <>
      <PageHeader
        title="Leadership overview"
        accent="overview"
        subtitle="Status of every team on all 9 KPIs. Select a team to see its trends."
        showLogo
      />
      <Hero />

      {/* L4: Needs attention first (leads' top decision: spot problems early). */}
      <section className="card" aria-labelledby="attn">
        <div className="card-head-text">
          <h2 className="card-title" id="attn">Needs attention</h2>
          <p className="card-sub">KPIs off target or on watch, worst first. Select one to open the team’s drill-down.</p>
        </div>
        <ul className="attention-list">
          {items.map((it) => {
            const k = KPIS[it.kpi];
            const [num, unit] = valueParts(it.kpi, it.team);
            return (
              <li key={it.team + it.kpi}>
                <Link className="attention-row" to={pathFor(k.view, it.team, period)}>
                  <span className="row-ico" aria-hidden><Icon name={k.view === 'delivery' ? 'flag' : k.view === 'quality' ? 'shield' : 'heart'} size={16} /></span>
                  <span className="attention-text">
                    <span className="what">{teamName(it.team)} · {k.name}</span>
                    <span className="detail">{num}{unit ? ` ${unit}` : ''} (target {k.targetLabel.toLowerCase()})</span>
                  </span>
                  <StatusChip status={it.status} />
                  <span className="row-go" aria-hidden><Icon name="upright" size={14} /></span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* L1: teams A–Z, no ranking. L2: icon + word + color. L3: org median row. */}
      <section className="card" aria-labelledby="grid">
        <div className="card-head-text">
          <h2 className="card-title" id="grid">All teams at a glance</h2>
          <p className="card-sub">Latest value and status. Teams are listed A–Z. This is not a ranking.</p>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="table status-grid">
            <thead>
              <tr className="group-row">
                <th scope="col" aria-hidden />
                {KPI_GROUPS.map((g) => <th key={g.group} colSpan={g.kpis.length} scope="colgroup">{g.group}</th>)}
              </tr>
              <tr>
                <th scope="col">Team</th>
                {KPI_ORDER.map((k) => <th key={k} scope="col">{KPIS[k].name}</th>)}
              </tr>
            </thead>
            <tbody>
              {TEAMS.map((t) => (
                <tr key={t.id}>
                  <th scope="row" className="team-cell" style={{ background: 'none', fontSize: 14 }}>
                    <Link to={pathFor('overview', t.id, period)}>{t.name}<Icon name="arrow" size={14} /></Link>
                  </th>
                  {KPI_ORDER.map((k) => (
                    <td key={k}>
                      <CountUp className="cell-value" value={shortValue(k, latestValue(k, t.id))} />
                      <StatusChip status={statusOf(k, t.id)} small />
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="median-row">
                <th scope="row" style={{ background: 'var(--subtle)', fontSize: 13 }}>Org median</th>
                {KPI_ORDER.map((k) => <td key={k}>{shortValue(k, orgMedianLatest(k))}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
        <div className="legend-row">
          <StatusChip status={0} small /><StatusChip status={1} small /><StatusChip status={2} small />
          <span className="footnote">Status is always shown with an icon and a word, never color alone.</span>
        </div>
      </section>
    </>
  );
}
