// SAMPLE SCENARIO. A made-up story of the last 5 completed sprints (S19–S23) for
// each fictional team, written as if by a 402 SWEG team lead. Counts match
// teams.ts exactly (done ÷ committed rounds to the commitment-met %), so the bar
// details pages and the charts always agree. Team level only: no names.

import type { TeamId } from './teams';

export interface SprintScenario {
  sprint: string;
  dates: string;
  /** Calendar month the sprint ended in (for linking monthly KPIs). */
  month: string;
  goal: string;
  committed: number;
  done: number;
  /** What happened, in the team lead's words. */
  events: string[];
  /** A few of the items that carried over to the next sprint. */
  carried: string[];
  /** What the team decided at the retrospective. */
  takeaway: string;
}

export const SCENARIO_SPRINTS = ['S19', 'S20', 'S21', 'S22', 'S23'];

export const SCENARIO: Record<TeamId, SprintScenario[]> = {
  // Delivery stays on target while build and test quality slip.
  ai: [
    {
      sprint: 'S19', dates: 'Aug 31 – Sep 11', month: 'Sep', goal: 'Load the new navigation database format into the flight display build.',
      committed: 25, done: 22,
      events: [
        'Pipeline pass rate dipped to 91% after a display render test started failing at random.',
        'Unplanned work was 15%, mostly urgent fixes left over from the August release.',
      ],
      carried: ['AVI-371 Nav database checksum check', 'AVI-375 Update loader error messages'],
      takeaway: 'Keep an eye on the flaky render test. No change to the plan.',
    },
    {
      sprint: 'S20', dates: 'Sep 14 – Sep 25', month: 'Sep', goal: 'Finish the nav database loader and hand it to the test team.',
      committed: 23, done: 21,
      events: [
        'Pipeline pass rate fell below the 90% target for the first time (89%).',
        'Two small fixes were merged without new unit tests to close the sprint on time. Coverage on new code dropped to 79%.',
      ],
      carried: ['AVI-382 Loader performance check', 'AVI-384 Display test cleanup'],
      takeaway: 'Add “tests written” to the definition of done.',
    },
    {
      sprint: 'S21', dates: 'Sep 28 – Oct 9', month: 'Oct', goal: 'Support the October release of the display software.',
      committed: 27, done: 24,
      events: [
        'The flaky render test failed about 1 in 5 runs. The team re-ran pipelines instead of fixing it. Pass rate 86%.',
        'Release work pushed test writing to “later”. Coverage on new code 77%.',
      ],
      carried: ['AVI-398 Fix flaky display render test', 'AVI-390 Release notes for test team', 'AVI-393 Map layer toggle'],
      takeaway: 'Ship the release first, then come back to the flaky test.',
    },
    {
      sprint: 'S22', dates: 'Oct 12 – Oct 23', month: 'Oct', goal: 'Start the new file format parser for the nav database.',
      committed: 20, done: 18,
      events: [
        'The test team found bugs in the October release. Escaped defects reached 4 for the month, above the target of 2.',
        'Pipeline pass rate 84%. The flaky test (AVI-398) is still open.',
      ],
      carried: ['AVI-398 Fix flaky display render test', 'AVI-405 Parser unit tests'],
      takeaway: 'Quality is now on the watch list. Raise it at the next leadership review.',
    },
    {
      sprint: 'S23', dates: 'Oct 26 – Nov 6', month: 'Nov', goal: 'Finish the new file format parser.',
      committed: 25, done: 22,
      events: [
        'Delivery still on target (88%), but pipeline pass rate is down to 81% and coverage to 74%.',
        'Change failure rate rose to 18% in October: more deployments needed a hotfix.',
        'Unplanned work 15%, about half of it urgent fixes for escaped defects.',
      ],
      carried: ['AVI-412 Update nav database parser for new file format', 'AVI-398 Fix flaky display render test', 'AVI-409 Parser edge cases'],
      takeaway: 'Set aside 15% of Sprint 24 to fix flaky tests and add missing tests before new feature work.',
    },
  ],
  // Commitments missed sprint after sprint: work waits in Code Review and meetings, demos and training eat the sprint.
  mp: [
    {
      sprint: 'S19', dates: 'Aug 31 – Sep 11', month: 'Sep', goal: 'Add fuel constraints to the route planner.',
      committed: 20, done: 14,
      events: [
        'Items waited 3 or more days for code review. Only two people on the team can approve changes to the route planner.',
        'Two leadership demos were added mid-sprint. Unplanned work 28%.',
      ],
      carried: ['MPL-198 Fuel burn table import', 'MPL-201 Route planner validation', 'MPL-204 Weather overlay refresh'],
      takeaway: 'Plan fewer items next sprint to leave room for demos.',
    },
    {
      sprint: 'S20', dates: 'Sep 14 – Sep 25', month: 'Sep', goal: 'Finish fuel constraints and start the mission plan PDF export.',
      committed: 22, done: 15,
      events: [
        'Required annual training took about two days of team time in the middle of the sprint.',
        'Median cycle time reached 8.1 days. Most of the wait was in Code Review.',
      ],
      carried: ['MPL-201 Route planner validation', 'MPL-210 PDF export layout', 'MPL-212 Crew schedule mapping'],
      takeaway: 'Put training on the sprint calendar at planning, not after.',
    },
    {
      sprint: 'S21', dates: 'Sep 28 – Oct 9', month: 'Oct', goal: 'Catch up on carried-over work and ship the route planner update.',
      committed: 26, done: 18,
      events: [
        'The team committed to more items to catch up, which made the miss bigger.',
        'The code review queue grew to 7 items at once. Unplanned work 30%.',
      ],
      carried: ['MPL-210 PDF export layout', 'MPL-214 Refresh weather overlay', 'MPL-216 Map label clean-up'],
      takeaway: 'Stop adding items to catch up. Look at why reviews are slow.',
    },
    {
      sprint: 'S22', dates: 'Oct 12 – Oct 23', month: 'Oct', goal: 'Ship the mission plan PDF export.',
      committed: 24, done: 16,
      events: [
        'Three customer demos and a program review were added after planning. Meetings and demos became the largest source of unplanned work. Unplanned work 32%.',
        'Pipeline and quality stayed on target. The problem is flow, not code quality.',
      ],
      carried: ['MPL-221 Route planner: add fuel constraint', 'MPL-230 Export mission plan to PDF', 'MPL-214 Refresh weather overlay'],
      takeaway: 'Ask leadership to batch demo requests into one slot per sprint.',
    },
    {
      sprint: 'S23', dates: 'Oct 26 – Nov 6', month: 'Nov', goal: 'Finish the PDF export and import the crew schedule file.',
      committed: 25, done: 17,
      events: [
        'MPL-221, MPL-230 and MPL-214 sat in Code Review for a week or more and carried into Sprint 24.',
        'Unplanned work 31%: meetings and demos 12%, training 9%, urgent fixes 6%, admin requests 4%.',
        'Median cycle time 8.6 days, the highest of the year. The November pulse survey fell to 3.4, lowest on workload.',
      ],
      carried: ['MPL-221 Route planner: add fuel constraint', 'MPL-230 Export mission plan to PDF', 'MPL-233 Import crew schedule file'],
      takeaway: 'Add a daily 30-minute review slot and cap mid-sprint demos at one. Check the effect in Sprint 24.',
    },
  ],
  // Healthy and improving: small stories, a planned buffer, fast reviews.
  ts: [
    {
      sprint: 'S19', dates: 'Aug 31 – Sep 11', month: 'Sep', goal: 'Run the new simulation harness in the pipeline.',
      committed: 17, done: 15,
      events: [
        'The new simulation harness ran in the pipeline for the first time. Pass rate held at 94%.',
        'The team kept a 15% buffer at planning for unplanned work and used 12%.',
      ],
      carried: ['TSM-131 Harness log export', 'TSM-134 Scenario file validation'],
      takeaway: 'Keep the planning buffer. It worked.',
    },
    {
      sprint: 'S20', dates: 'Sep 14 – Sep 25', month: 'Sep', goal: 'Add three new test scenarios for the radar model.',
      committed: 19, done: 17,
      events: [
        'Two large stories were split before planning, so nothing sat in progress for long. Median cycle time 3.9 days.',
        'Code reviews were picked up the same day on average.',
      ],
      carried: ['TSM-140 Radar clutter scenario', 'TSM-142 Results dashboard filter'],
      takeaway: 'Split anything larger than “Large” before planning.',
    },
    {
      sprint: 'S21', dates: 'Sep 28 – Oct 9', month: 'Oct', goal: 'Speed up nightly simulation runs.',
      committed: 20, done: 18,
      events: [
        'Nightly runs went from 6 hours to 4 hours after the harness update.',
        'Unplanned work steady at 12%.',
      ],
      carried: ['TSM-147 Parallel run settings', 'TSM-149 Run history clean-up'],
      takeaway: 'No changes. Share the review-same-day habit with other teams.',
    },
    {
      sprint: 'S22', dates: 'Oct 12 – Oct 23', month: 'Oct', goal: 'Support the October integration test event.',
      committed: 22, done: 20,
      events: [
        'One escaped defect in October, found by the test team and fixed within 2 days.',
        'Pipeline pass rate 95%, coverage on new code 85%.',
      ],
      carried: ['TSM-151 Integration event report', 'TSM-153 Timeout settings'],
      takeaway: 'Add a test for the escaped defect so it cannot come back.',
    },
    {
      sprint: 'S23', dates: 'Oct 26 – Nov 6', month: 'Nov', goal: 'Handle timeouts in the simulation harness and update run reports.',
      committed: 20, done: 18,
      events: [
        'All 9 KPIs on target. Commitment met 90%, cycle time 3.8 days, pipeline 96%.',
        'Unplanned work 12%, mostly urgent fixes (5%) and meetings and demos (4%).',
      ],
      carried: ['TSM-155 Handle timeouts in simulation harness', 'TSM-158 Report export format'],
      takeaway: 'Keep doing what works. TSM-155 is the only item older than 5 days.',
    },
  ],
};

export function scenarioFor(team: TeamId, sprint: string): SprintScenario | undefined {
  return SCENARIO[team].find((s) => s.sprint === sprint);
}
