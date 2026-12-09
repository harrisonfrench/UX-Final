// Every bar chart on the dashboard, in one place, so each bar can open its own
// details page: #/team/:team/bar/:chart/:key (key = the bar's label, e.g. S20).

import type { DrillView, KpiId } from './kpis';
import type { Period } from './metrics';
import { MONTHS, PULSE_QUESTIONS, SPRINTS, STORY_SIZES, TEAM_DATA, UNPLANNED_SOURCES, type TeamId } from './teams';

export type BarChartId = 'commit' | 'unpl' | 'esc' | 'size' | 'pulseq' | 'source';

export interface BarChartDef {
  id: BarChartId;
  title: string;
  view: DrillView;
  /** KPI the chart belongs to (definition, decision, gaming guard). */
  kpi: KpiId;
  /** trend = one bar per sprint or month; breakdown = one bar per category. */
  kind: 'trend' | 'breakdown';
  /** What one bar stands for, e.g. "sprint". */
  barName: string;
  labels: string[];
  values: (team: TeamId, period: Period) => number[];
  format: (v: number) => string;
  /** Points or units word for differences, e.g. "pts". */
  diffUnit: (abs: number) => string;
  /** Apply the KPI's on-target / watch thresholds to each bar. */
  hasStatus: boolean;
  /** Show the org median for this bar. Off where teams size work differently. */
  orgMedian: boolean;
  /** Plain description of each category (breakdown charts). */
  about?: Record<string, string>;
  /** Where the numbers come from for this chart. */
  scope: string;
}

const pct = (v: number) => `${v}%`;
const pts = (a: number) => (a === 1 ? ' pt' : ' pts');

/** Average cycle time by story size; the 12-sprint window is slightly lower. */
export function cycleBySize(team: TeamId, period: Period): number[] {
  return TEAM_DATA[team].cycleBySize.map((v) => Math.round(v * (period === 12 ? 0.97 : 1) * 10) / 10);
}

export const BAR_CHARTS: Record<BarChartId, BarChartDef> = {
  commit: {
    id: 'commit', title: 'Sprint commitment met', view: 'delivery', kpi: 'commit', kind: 'trend', barName: 'sprint',
    labels: SPRINTS, values: (t) => TEAM_DATA[t].commit, format: pct, diffUnit: pts, hasStatus: true, orgMedian: true,
    scope: 'Work items committed at sprint planning and how many were Done on the last day of the sprint.',
  },
  unpl: {
    id: 'unpl', title: 'Unplanned work', view: 'health', kpi: 'unpl', kind: 'trend', barName: 'sprint',
    labels: SPRINTS, values: (t) => TEAM_DATA[t].unpl, format: pct, diffUnit: pts, hasStatus: true, orgMedian: true,
    scope: 'Story points added to the sprint after planning, as a share of all points in the sprint.',
  },
  esc: {
    id: 'esc', title: 'Escaped defects', view: 'quality', kpi: 'esc', kind: 'trend', barName: 'month',
    labels: MONTHS, values: (t) => TEAM_DATA[t].esc, format: String, diffUnit: (a) => (a === 1 ? ' defect' : ' defects'), hasStatus: true, orgMedian: true,
    scope: 'Bug tickets linked to a released version and opened during the calendar month.',
  },
  size: {
    id: 'size', title: 'Cycle time by story size', view: 'delivery', kpi: 'cycle', kind: 'breakdown', barName: 'story size',
    labels: STORY_SIZES, values: cycleBySize, format: (v) => `${v.toFixed(1)} d`, diffUnit: (a) => (a === 1 ? ' day' : ' days'),
    hasStatus: false, orgMedian: false,
    scope: 'Average days from In Progress to Done for items of this size, over the selected sprints.',
    about: {
      Small: 'About a day or two of work, such as a config change or a small bug fix.',
      Medium: 'A few days of work, such as a new screen or a parser change.',
      Large: 'Up to a full sprint. Often touches more than one part of the system.',
      'Extra large': 'More than a sprint should hold. Split these before sprint planning.',
    },
  },
  pulseq: {
    id: 'pulseq', title: 'Pulse by question', view: 'health', kpi: 'pulse', kind: 'breakdown', barName: 'question',
    labels: PULSE_QUESTIONS, values: (t) => TEAM_DATA[t].pulseByQuestion, format: (v) => v.toFixed(1), diffUnit: () => '',
    hasStatus: true, orgMedian: true,
    scope: 'Average answer to this question in the November 2026 anonymous survey, on a 1–5 scale.',
    about: {
      Workload: '“My workload this sprint was manageable.”',
      Collaboration: '“The team works well together and helps each other.”',
      'Tools & environment': '“Our tools and environment let me do my job without delays.”',
      'Clarity of goals': '“I understand what we are building and why.”',
    },
  },
  source: {
    id: 'source', title: 'Where unplanned work came from', view: 'health', kpi: 'unpl', kind: 'breakdown', barName: 'source',
    labels: UNPLANNED_SOURCES, values: (t) => TEAM_DATA[t].unplBySource, format: pct, diffUnit: pts, hasStatus: false, orgMedian: true,
    scope: 'Points added after planning in Sprint 23 with this label, as a share of all points in the sprint.',
    about: {
      'Urgent fixes': 'Production or test-environment problems that could not wait for the next sprint.',
      'Meetings & demos': 'Demos, program reviews and meetings added after sprint planning.',
      Training: 'Required or scheduled training that took time from sprint work.',
      'Admin requests': 'Paperwork, access requests, data calls and other admin tasks.',
    },
  },
};

export function isBarChartId(v: string | undefined): v is BarChartId {
  return v != null && v in BAR_CHARTS;
}

export function barPath(team: TeamId, chart: BarChartId, key: string, period: Period): string {
  return `/team/${team}/bar/${chart}/${encodeURIComponent(key)}${period === 12 ? '?period=12' : ''}`;
}
