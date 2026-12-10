import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { attentionItems } from '../data/metrics';
import { DATA_AS_OF, DATA_SOURCES, TEAMS, type TeamId } from '../data/teams';
import { pathFor, useNav } from '../hooks/useNav';
import { useDialogs } from './DialogContext';
import { Icon } from './Icon';

interface Props {
  title: string;
  /** Part of the title shown in the accent color (must be a substring of title). */
  accent?: string;
  subtitle: string;
  /** Show the team tabs (team-level views only). */
  teamTabs?: boolean;
  /** Show the period toggle (hidden on the KPI guide). */
  periodToggle?: boolean;
  /** Show the Export for leadership review button. */
  exportButton?: 'primary' | 'secondary';
  extra?: ReactNode;
  /** Where each team tab links to. Defaults to the same view for that team. */
  teamPath?: (team: TeamId) => string;
  /** Show the 402 SWEG emblem inline to the right of the page title. */
  showLogo?: boolean;
}

function Title({ title, accent }: { title: string; accent?: string }) {
  const at = accent ? title.lastIndexOf(accent) : -1;
  if (!accent || at < 0) return <>{title}</>;
  return <>{title.slice(0, at)}<span className="accent">{accent}</span>{title.slice(at + accent.length)}</>;
}

/** Title, then filters in one row in the same place on every screen (annotation T1). */
export function PageHeader({ title, accent, subtitle, teamTabs = false, periodToggle = true, exportButton, teamPath, showLogo = false }: Props) {
  const { view, team, period, lastTeam } = useNav();
  const { openExport } = useDialogs();
  const current = team ?? lastTeam;

  return (
    <header className="page-head">
      <div className="page-head-top">
        <div>
          <h1 className={`page-title${showLogo ? ' page-title-logo-row' : ''}`}>
            {showLogo ? (
              <>
                <span><Title title={title} accent={accent} /></span>
                <img className="page-title-logo" src={logo} alt="" aria-hidden="true" width={249} height={256} />
              </>
            ) : (
              <Title title={title} accent={accent} />
            )}
          </h1>
          <p className="page-sub">{subtitle}</p>
        </div>
        {exportButton && (
          <button className={`btn${exportButton === 'primary' ? ' btn-primary' : ''}`} onClick={() => openExport(period)}>
            <Icon name="download" />Export for leadership review
          </button>
        )}
      </div>
      {(teamTabs || periodToggle) && (
        <div className="filters">
          {teamTabs && (
            <div className="filter">
              <span className="filter-label" id="team-label">Team</span>
              <div className="seg" role="group" aria-labelledby="team-label">
                {TEAMS.map((t) => {
                  const n = attentionItems([t.id]).length;
                  return (
                    <Link key={t.id} to={teamPath ? teamPath(t.id) : pathFor(view, t.id, period)} aria-current={t.id === current ? 'page' : undefined}
                      aria-label={`${t.name}, ${n} ${n === 1 ? 'KPI needs' : 'KPIs need'} attention`}>
                      {t.name}<span className="seg-count" aria-hidden>{n}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
          {periodToggle && (
            <div className="filter">
              <span className="filter-label" id="period-label">Period</span>
              <div className="seg" role="group" aria-labelledby="period-label">
                {([6, 12] as const).map((p) => (
                  <Link key={p} to={pathFor(view, current, p)} aria-current={p === period ? 'page' : undefined}>Last {p} sprints</Link>
                ))}
              </div>
            </div>
          )}
          <span className="freshness">Data as of {DATA_AS_OF} · {DATA_SOURCES.join(' · ')}</span>
        </div>
      )}
    </header>
  );
}
