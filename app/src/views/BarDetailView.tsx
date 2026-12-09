import { Link, Navigate, useParams } from 'react-router-dom';
import { BarChart, HBarChart } from '../components/Charts';
import { useDialogs } from '../components/DialogContext';
import { Icon } from '../components/Icon';
import { NAV } from '../components/navItems';
import { PageHeader } from '../components/PageHeader';
import { StatusChip } from '../components/StatusChip';
import { BAR_CHARTS, barPath, isBarChartId, type BarChartDef, type BarChartId } from '../data/bars';
import { KPIS } from '../data/kpis';
import { median, statusForValue } from '../data/metrics';
import { SCENARIO, SCENARIO_SPRINTS, carriedIn, committedCount, doneCount, scenarioFor, type NotDoneItem, type SprintScenario } from '../data/scenario';
import { TEAMS, TEAM_DATA, teamName, type TeamId } from '../data/teams';
import { pathFor, useNav } from '../hooks/useNav';

/** Axis settings for the context chart, same as on the drill-down views. */
const SCALE: Partial<Record<BarChartId, { max: number; ticks: number[]; target: { value: number; label: string }; barMax?: number }>> = {
  commit: { max: 100, ticks: [0, 50, 100], target: { value: 85, label: 'Target 85%' } },
  unpl: { max: 40, ticks: [0, 20, 40], target: { value: 20, label: 'Target ≤20%' } },
  esc: { max: 6, ticks: [0, 3, 6], target: { value: 2, label: 'Target ≤2' }, barMax: 40 },
};

/** #/team/:team/bar/:chart/:key. Unknown chart or bar goes back to the team overview. */
export function BarDetailRoute({ team }: { team: TeamId }) {
  const { chart, key } = useParams();
  const { period } = useNav();
  if (!isBarChartId(chart) || !key || !BAR_CHARTS[chart].labels.includes(key)) return <Navigate to={pathFor('overview', team, period)} replace />;
  return <BarDetailView key={`${team}-${chart}-${key}`} team={team} chart={chart} barKey={key} />;
}

function BarDetailView({ team, chart, barKey }: { team: TeamId; chart: BarChartId; barKey: string }) {
  const { period } = useNav();
  const { openKpi } = useDialogs();
  const def = BAR_CHARTS[chart];
  const k = KPIS[def.kpi];
  const values = def.values(team, period);
  const i = def.labels.indexOf(barKey);
  const v = values[i];
  const name = teamName(team);
  const status = def.hasStatus ? statusForValue(def.kpi, v) : null;
  const viewLabel = NAV.find((n) => n.view === def.view)!.label;
  const go = (j: number) => barPath(team, chart, def.labels[j], period);
  const decimals = chart === 'size' || chart === 'pulseq';
  const diffText = (a: number) => `${decimals ? a.toFixed(1) : Math.round(a)}${def.diffUnit(a)}`;

  // The sprint story behind this bar, if the sample scenario covers it.
  const sprint: SprintScenario | undefined =
    def.barName === 'sprint' ? scenarioFor(team, barKey) : chart === 'source' ? scenarioFor(team, 'S23') : undefined;
  const monthSprints = chart === 'esc' ? SCENARIO[team].filter((s) => s.month === barKey) : [];

  const compare = comparisons(def, team, period, i, diffText);
  const scale = SCALE[chart];

  return (
    <>
      <Link className="link back-link" to={pathFor(def.view, team, period)}><Icon name="back" size={14} />Back to {viewLabel}</Link>
      <PageHeader title={`${barKey} · ${def.title}`} accent={barKey}
        subtitle={`${name}. What this ${def.barName} means, what happened, and what to look at next. Sample data.`}
        teamTabs periodToggle={false} teamPath={(t) => barPath(t, chart, barKey, period)} />

      <div className="grid-3">
        {/* The number itself */}
        <article className="card kpi-card featured">
          <span className="kpi-name">{def.title} · {barKey}</span>
          <div className="detail-value">
            <span className="kpi-number">{def.format(v)}</span>
            {chart === 'pulseq' && <span className="kpi-unit">out of 5</span>}
            {chart === 'esc' && <span className="kpi-unit">{v === 1 ? 'defect' : 'defects'}</span>}
          </div>
          <span className="delta">{name}</span>
          <div className="kpi-foot">
            {status != null ? <StatusChip status={status} /> : <span />}
            <span className="kpi-target">{def.hasStatus ? `Target ${k.targetLabel}` : def.barName === 'source' ? 'Part of unplanned work' : 'Planning guide'}</span>
          </div>
        </article>

        {/* How it compares */}
        <section className="card" aria-labelledby="cmp">
          <h2 className="card-title" id="cmp">How it compares</h2>
          <dl className="detail-dl">
            {compare.map(([dt, dd, tone]) => (
              <div key={dt}><dt>{dt}</dt><dd className={tone ? `delta ${tone}` : undefined} style={tone ? { fontSize: 14 } : undefined}>{dd}</dd></div>
            ))}
          </dl>
        </section>

        {/* Decision it supports (hard rule 3) */}
        <section className="card" aria-labelledby="why">
          <h2 className="card-title" id="why">Decision it supports</h2>
          <p className="detail-lead">{k.question}</p>
          <p className="footnote">{nextStep(def, status)}</p>
          <button className="link" style={{ border: 0, background: 'none', padding: 0, cursor: 'pointer', alignSelf: 'flex-start' }} onClick={() => openKpi(def.kpi)}>
            <Icon name="info" size={14} />Full {k.name.toLowerCase()} definition
          </button>
        </section>
      </div>

      {sprint && <SprintCard s={sprint} team={team} chart={chart} lead={meaning(def, team, period, barKey, v, sprint, diffText)} />}

      <div className="grid-2">
        <section className="card" aria-labelledby="means">
          <h2 className="card-title" id="means">{sprint ? 'How this number is worked out' : 'What this bar means'}</h2>
          {!sprint && <p className="detail-lead">{meaning(def, team, period, barKey, v, sprint, diffText)}</p>}
          <dl className="detail-dl">
            <div><dt>How it is worked out</dt><dd>{sprint && chart === 'commit' ? `${doneCount(sprint)} done ÷ ${committedCount(sprint)} committed × 100 = ${v}%. Counts items, not story points. Items added after planning do not count.` : k.formula}</dd></div>
            <div><dt>What is counted</dt><dd>{def.scope}</dd></div>
            <div><dt>Data source</dt><dd>{k.source}</dd></div>
            <div><dt>How it could be gamed</dt><dd>{k.gaming}</dd></div>
          </dl>
        </section>

        <section className="card" aria-labelledby="ctx">
          <div className="card-head-text">
            <h2 className="card-title" id="ctx">Where this {def.barName} sits</h2>
            <p className="card-sub">Select any other bar to open its details.</p>
          </div>
          {def.kind === 'trend' && scale ? (
            <BarChart labels={def.labels} values={values} max={scale.max} ticks={scale.ticks} format={def.format} target={scale.target} barMax={scale.barMax}
              selected={i} hrefFor={go} ariaLabel={`${def.title} for every ${def.barName}, ${barKey} highlighted at ${def.format(v)}.`} />
          ) : (
            <HBarChart items={def.labels.map((l, j) => ({ label: l, value: values[j] }))} max={chart === 'pulseq' ? 5 : chart === 'source' ? 15 : Math.max(18, values[3])}
              format={def.format} selected={barKey} hrefFor={(l) => barPath(team, chart, l, period)}
              ariaLabel={`${def.title}, ${barKey} highlighted at ${def.format(v)}.`} />
          )}
        </section>
      </div>

      {monthSprints.length > 0 && (
        <section className="card" aria-labelledby="month">
          <div className="card-head-text">
            <h2 className="card-title" id="month">Sprints that ended in {barKey} <span className="scenario-tag">Sample scenario</span></h2>
            <p className="card-sub">What the team was doing when these defects were found.</p>
          </div>
          <ul className="scenario-list">
            {monthSprints.map((s) => (
              <li key={s.sprint}><Link className="link" to={barPath(team, 'commit', s.sprint, period)}>{s.sprint} ({s.dates})</Link> {s.events[0]}</li>
            ))}
          </ul>
        </section>
      )}

      <nav className="step-nav" aria-label={`Other ${def.barName}s`}>
        <StepLink to={i > 0 ? go(i - 1) : null} label={i > 0 ? def.labels[i - 1] : ''} dir="prev" />
        <StepLink to={i < def.labels.length - 1 ? go(i + 1) : null} label={i < def.labels.length - 1 ? def.labels[i + 1] : ''} dir="next" />
      </nav>
    </>
  );
}

function StepLink({ to, label, dir }: { to: string | null; label: string; dir: 'prev' | 'next' }) {
  if (!to) return <span />;
  return (
    <Link className="btn" to={to}>
      {dir === 'prev' && <Icon name="back" size={14} />}
      {dir === 'prev' ? `Previous: ${label}` : `Next: ${label}`}
      {dir === 'next' && <Icon name="arrow" size={14} />}
    </Link>
  );
}

const STATUS_TAG: Record<NotDoneItem['status'], string> = {
  'To Do': 'Not started', 'In Progress': 'In progress', 'Code Review': 'In code review', 'In Review': 'In review',
};

function Item({ text, tag }: { text: string; tag?: string }) {
  const [id, ...rest] = text.split(' ');
  return <><span className="mono item-id">{id}</span> {rest.join(' ')}{tag && <> <span className="scenario-tag">{tag}</span></>}</>;
}

/** "What this bar means" for a scenario sprint: every committed item, done or not, plus what was added. */
function SprintCard({ s, team, chart, lead }: { s: SprintScenario; team: TeamId; chart: BarChartId; lead: string }) {
  const { period } = useNav();
  // Stay on the same chart when walking through the scenario sprints, if it is a per-sprint chart.
  const walkChart: BarChartId = BAR_CHARTS[chart].barName === 'sprint' ? chart : 'commit';
  const title = chart === 'source' ? `Sprint 23, item by item` : `What this bar means: ${s.sprint}, item by item`;
  return (
    <section className="card" aria-labelledby="means-sprint">
      <div className="card-head-text">
        <h2 className="card-title" id="means-sprint">{title} <span className="scenario-tag">Sample scenario</span></h2>
        <p className="card-sub">{s.dates} · Sprint goal: {s.goal}</p>
      </div>
      <p className="detail-lead">{lead}</p>
      <div className="scenario-stats">
        <div className="scenario-stat"><b>{committedCount(s)}</b><span>Committed at planning</span></div>
        <div className="scenario-stat"><b>{doneCount(s)}</b><span>Done by the last day</span></div>
        <div className="scenario-stat"><b>{s.notDone.length}</b><span>Not done, carried over</span></div>
        <div className="scenario-stat"><b>{s.added.length}</b><span>Added after planning</span></div>
      </div>
      <div className="item-cols">
        <div>
          <h3 className="group-label">Not done ({s.notDone.length})</h3>
          <ul className="item-list">
            {s.notDone.map((n) => (
              <li key={n.item}>
                <Item text={n.item} tag={STATUS_TAG[n.status]} />
                <span className="item-why">{n.why}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="group-label">Done ({doneCount(s)})</h3>
          <ul className="item-list">
            {s.doneItems.map((d) => <li key={d}><Item text={d} tag={carriedIn(team, s.sprint, d) ? 'Carried in' : undefined} /></li>)}
          </ul>
        </div>
        <div>
          <h3 className="group-label">Added after planning ({s.added.length})</h3>
          <ul className="item-list">
            {s.added.map((d) => <li key={d}><Item text={d} /></li>)}
          </ul>
          <p className="footnote" style={{ marginTop: 8 }}>Unplanned work. Not part of the commitment, so it does not raise or lower commitment met.</p>
        </div>
      </div>
      <div className="grid-2">
        <div>
          <h3 className="group-label">What happened</h3>
          <ul className="scenario-list">{s.events.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
        <p className="scenario-takeaway" style={{ alignSelf: 'start' }}><strong>Retro decision:</strong> {s.takeaway}</p>
      </div>
      <div className="filter">
        <span className="filter-label" id="walk">Scenario sprints</span>
        <div className="seg" role="group" aria-labelledby="walk">
          {SCENARIO_SPRINTS.map((sp) => (
            <Link key={sp} to={barPath(team, walkChart, sp, period)} aria-current={sp === s.sprint && walkChart === chart ? 'page' : undefined}>{sp}</Link>
          ))}
        </div>
      </div>
    </section>
  );
}

type Row = [string, string, ('better' | 'worse' | '')?];

function comparisons(def: BarChartDef, team: TeamId, period: 6 | 12, i: number, diffText: (a: number) => string): Row[] {
  const values = def.values(team, period);
  const v = values[i];
  const k = KPIS[def.kpi];
  const rows: Row[] = [];
  const round = (x: number) => Math.round(x * 10) / 10;

  if (def.kind === 'trend') {
    if (i > 0) {
      const prev = values[i - 1];
      const d = round(v - prev);
      const tone = d === 0 ? '' : Math.sign(d) * k.direction > 0 ? 'better' : 'worse';
      rows.push([`Change from ${def.labels[i - 1]}`, d === 0 ? `No change (${def.format(prev)})` : `${d > 0 ? '▲' : '▼'} ${diffText(Math.abs(d))} (was ${def.format(prev)})`, tone]);
    } else rows.push(['Change from previous', `First ${def.barName} shown`]);
    const avg = round(values.reduce((a, b) => a + b, 0) / values.length);
    rows.push([`Team average, ${def.labels[0]}–${def.labels[def.labels.length - 1]}`, def.format(avg)]);
  } else if (def.id === 'source') {
    const total = values.reduce((a, b) => a + b, 0);
    rows.push(['Share of all unplanned work in S23', `${Math.round((v / total) * 100)}% of the ${total}% total`]);
    const top = def.labels[values.indexOf(Math.max(...values))];
    rows.push(['Largest source for this team', top === def.labels[i] ? 'This one' : top]);
  } else if (def.id === 'pulseq') {
    const overall = TEAM_DATA[team].pulse[TEAM_DATA[team].pulse.length - 1];
    const d = round(v - overall);
    rows.push(['Team pulse score (all 4 questions)', `${overall.toFixed(1)} · this question is ${d === 0 ? 'the same' : `${Math.abs(d).toFixed(1)} ${d > 0 ? 'higher' : 'lower'}`}`, d > 0 ? 'better' : d < 0 ? 'worse' : '']);
    rows.push(['Survey responses', `${TEAM_DATA[team].pulseResponses} (results shown only with 5 or more)`]);
  } else if (def.id === 'size') {
    const small = values[0];
    rows.push(['Compared with Small items', i === 0 ? 'This is the baseline' : `${round(v / small)}× as long`]);
    rows.push(['Fits in one sprint (10 working days)?', v <= 10 ? 'Yes, on average' : 'No. Split before planning']);
  }

  if (def.orgMedian) {
    const med = round(median(TEAMS.map((t) => def.values(t.id, period)[i])));
    rows.push([`Org median for ${def.labels[i]} (a baseline, not a ranking)`, def.format(med)]);
  }
  return rows;
}

function vsTarget(def: BarChartDef, v: number, diffText: (a: number) => string): string {
  if (!def.hasStatus) return '';
  const k = KPIS[def.kpi];
  const gap = (v - k.target) * k.direction;
  if (gap >= 0) return ` That meets the target (${k.targetLabel}).`;
  return ` That is ${diffText(Math.abs(v - k.target))} ${k.direction > 0 ? 'below' : 'above'} the target (${k.targetLabel}).`;
}

function meaning(def: BarChartDef, team: TeamId, period: 6 | 12, key: string, v: number, s: SprintScenario | undefined, diffText: (a: number) => string): string {
  const name = teamName(team);
  const t = vsTarget(def, v, diffText);
  switch (def.id) {
    case 'commit':
      return s
        ? `In ${key} (${s.dates}), ${name} finished ${doneCount(s)} of the ${committedCount(s)} work items it committed to at sprint planning: ${v}%.${t}`
        : `In ${key}, ${name} finished ${v}% of the work items it committed to at sprint planning.${t}`;
    case 'unpl':
      return `${v}% of the work in ${key} was added after sprint planning, so it was not in the plan the team committed to.${t}`;
    case 'esc':
      return `${v === 1 ? '1 bug was' : `${v} bugs were`} found after release in ${key} 2026, by users, testers or other teams.${t}`;
    case 'size':
      return `${key} items took ${v.toFixed(1)} days on average from In Progress to Done over the last ${period} sprints. ${def.about![key]} Use it to plan work of this size, not to compare teams.`;
    case 'pulseq':
      return `In the November survey, the team’s average answer to ${def.about![key]} was ${v.toFixed(1)} out of 5.${t}`;
    case 'source':
      return `${key} took ${v}% of Sprint 23 away from planned work. ${def.about![key]}`;
  }
}

function nextStep(def: BarChartDef, status: number | null): string {
  if (def.id === 'size') return 'If a story is likely to take longer than a sprint, split it before planning.';
  if (def.id === 'source') return 'Raise the largest source at the retro or with leadership. Small, steady sources are normal.';
  if (status === 0) return 'On target. No action needed; keep watching the trend.';
  if (status === 1) return 'In the watch zone. Talk about it at the next retro before it becomes a problem.';
  return 'Off target. Find the cause with the team and agree one change for the next sprint.';
}
