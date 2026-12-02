import { Link } from 'react-router-dom';
import { KPIS, type KpiId } from '../data/kpis';
import { attentionItems, valueParts } from '../data/metrics';
import { CURRENT_SPRINT, teamName, type TeamId } from '../data/teams';
import { pathFor, useNav } from '../hooks/useNav';
import { Icon } from '../components/Icon';
import { KpiCard } from '../components/KpiCard';
import { PageHeader } from '../components/PageHeader';
import { StatusChip } from '../components/StatusChip';

const VIEW_NAME = { delivery: 'delivery', quality: 'quality & stability', health: 'team health' } as const;

function Group({ label, kpis, team, featureFirst = false }: { label: string; kpis: KpiId[]; team: TeamId; featureFirst?: boolean }) {
  return (
    <div>
      <h2 className="group-label">{label}</h2>
      <div className={kpis.length === 1 ? '' : kpis.length === 2 ? 'grid-2' : 'grid-3'}>
        {kpis.map((k, i) => <KpiCard key={k} kpi={k} team={team} featured={featureFirst && i === 0} />)}
      </div>
    </div>
  );
}

export function TeamOverview({ team }: { team: TeamId }) {
  const { period } = useNav();
  const items = attentionItems([team]);

  return (
    <>
      <PageHeader
        title={teamName(team)}
        accent={teamName(team).split(' ').slice(-1)[0]}
        subtitle="Team overview · current status of all 9 KPIs. Select a card to see its trend."
        teamTabs
        exportButton="secondary"
      />
      <div className="overview">
        {/* T2: four balanced KPI groups */}
        <div className="overview-groups">
          <Group label="Delivery" kpis={['commit', 'burn', 'cycle']} team={team} featureFirst />
          <Group label="Quality" kpis={['pipe', 'cov', 'esc']} team={team} />
          <div className="overview-row-split">
            <Group label="Stability" kpis={['cfr']} team={team} />
            <Group label="Team health" kpis={['pulse', 'unpl']} team={team} />
          </div>
        </div>
        {/* Deep navy feature card (reference "Calls" hero), same content as before. */}
        <aside className="card card-navy" aria-labelledby="attn-team">
          <div className="navy-head">
            <span className="ring-avatar" aria-hidden>{teamName(team).split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).map((w) => w[0]).join('')}</span>
            <div className="card-head-text">
              <h2 className="card-title" id="attn-team">Needs attention</h2>
              <p className="card-sub">Off target or on watch.</p>
            </div>
          </div>
          <div className="tag-row">
            <span className="tag tag-brand">{CURRENT_SPRINT.name} · day {CURRENT_SPRINT.day} of {CURRENT_SPRINT.length}</span>
            <span className="tag">Last {period} sprints</span>
          </div>
          {items.length === 0 && <p style={{ margin: 0 }}>All 9 KPIs are on target this period.</p>}
          <ul className="attention-list checklist">
            {items.map((it) => {
              const k = KPIS[it.kpi];
              const [num, unit] = valueParts(it.kpi, team);
              return (
                <li key={it.kpi}>
                  <div className="attention-stack">
                    <StatusChip status={it.status} />
                    <strong>{k.name}: {num}{unit ? ` ${unit}` : ''}</strong>
                    <Link className="link" to={pathFor(k.view, team, period)}>View {VIEW_NAME[k.view]} <Icon name="arrow" size={14} /></Link>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="navy-actions">
            {items[0] && <Link className="pill-light" to={pathFor(KPIS[items[0].kpi].view, team, period)}>Open {VIEW_NAME[KPIS[items[0].kpi].view]}<Icon name="upright" size={14} /></Link>}
            <Link className="pill-ghost" to={pathFor('guide', team, period)}>KPI guide</Link>
          </div>
          <p className="footnote">Change is measured from the first sprint or month in the selected period.</p>
        </aside>
      </div>
    </>
  );
}
