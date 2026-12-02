import { Link } from 'react-router-dom';
import { KPIS, KPI_ORDER, REJECTED_METRICS } from '../data/kpis';
import { PageHeader } from '../components/PageHeader';
import { CountUp } from '../components/CountUp';
import { useDialogs } from '../components/DialogContext';
import { Icon } from '../components/Icon';
import { pathFor, useNav } from '../hooks/useNav';

/** Tile styles rotate like the reference card grid: blue, light glass, deep navy. */
const STYLES = ['tile-brand', 'tile-glass', 'tile-navy'] as const;

/** G1: every KPI documented. G2: rejected metrics and why. */
export function GuideView() {
  const { lastTeam, period } = useNav();
  const { openKpi } = useDialogs();
  return (
    <>
      <PageHeader title="KPI guide" accent="guide" subtitle="What each KPI means, how it is calculated, and how it could be gamed. Every KPI is team-level only." periodToggle={false} />
      <div className="guide">
        <ul className="guide-grid" aria-label="KPI definitions">
          {KPI_ORDER.map((id, i) => {
            const k = KPIS[id];
            return (
              <li key={id} className={`card guide-tile ${STYLES[i % 3]}`}>
                <div className="guide-top">
                  <span className="type-badge">{k.group}</span>
                  <h2 className="guide-name">{k.name}</h2>
                  <p className="guide-def">{k.definition}</p>
                  <p className="guide-formula">{k.formula}</p>
                </div>
                <dl className="guide-dl">
                  <div><dt>Source</dt><dd>{k.source}</dd></div>
                  <div><dt>Decision it supports</dt><dd>{k.question}</dd></div>
                  <div><dt>Target</dt><dd>{k.targetLabel}</dd></div>
                  <div><dt>Gaming risk and guard</dt><dd>{k.gaming}</dd></div>
                </dl>
                <div className="guide-foot">
                  <span className="guide-meta">{k.group} · team level</span>
                  <button className="round-sm" onClick={() => openKpi(id)} aria-label={`Open ${k.name} definition`}><Icon name="info" size={14} /></button>
                  <Link className="round-sm" to={pathFor(k.view, lastTeam, period)} aria-label={`Open ${k.name} trend`}><Icon name="upright" size={14} /></Link>
                </div>
              </li>
            );
          })}
        </ul>
        <section className="card collections" aria-labelledby="rejected">
          <div className="card-head-text">
            <h2 className="card-title" id="rejected">Metrics we chose not to show</h2>
            <p className="card-sub">Each was considered and rejected for a reason.</p>
          </div>
          <dl className="rejected-list">
            {REJECTED_METRICS.map((r) => (
              <div key={r.name} className="rejected-row">
                <span className="row-ico" aria-hidden><Icon name="x" size={14} /></span>
                <div>
                  <dt>{r.name}</dt>
                  <dd>{r.reason}</dd>
                </div>
              </div>
            ))}
          </dl>
          <p className="collections-total"><CountUp className="collections-num" value={String(KPI_ORDER.length)} /> KPIs in use, {REJECTED_METRICS.length} rejected</p>
        </section>
      </div>
    </>
  );
}
