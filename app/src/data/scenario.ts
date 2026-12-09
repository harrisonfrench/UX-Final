// SAMPLE SCENARIO. A made-up story of the last 5 completed sprints (S19–S23) for
// each fictional team, written as if by a 402 SWEG team lead. Every committed work
// item is listed, so done ÷ committed rounds to the commitment-met % in teams.ts
// (checked in scenario.check). Team level only: no assignees, no names.

import type { TeamId } from './teams';

export interface NotDoneItem {
  /** "ID Title" */
  item: string;
  /** Where it stopped on the board on the last day. */
  status: 'To Do' | 'In Progress' | 'Code Review' | 'In Review';
  why: string;
}

export interface SprintScenario {
  sprint: string;
  dates: string;
  /** Calendar month the sprint ended in (for linking monthly KPIs). */
  month: string;
  goal: string;
  /** Committed at planning and Done by the last day. "ID Title" each. */
  doneItems: string[];
  /** Committed at planning but not Done. These carry over. */
  notDone: NotDoneItem[];
  /** Added after planning (unplanned work). Not part of the commitment. */
  added: string[];
  /** What happened, in the team lead's words. */
  events: string[];
  /** What the team decided at the retrospective. */
  takeaway: string;
}

export const SCENARIO_SPRINTS = ['S19', 'S20', 'S21', 'S22', 'S23'];

export const committedCount = (s: SprintScenario) => s.doneItems.length + s.notDone.length;
export const doneCount = (s: SprintScenario) => s.doneItems.length;

export const SCENARIO: Record<TeamId, SprintScenario[]> = {
  // Delivery stays on target while build and test quality slip.
  ai: [
    {
      sprint: 'S19', dates: 'Aug 31 – Sep 11', month: 'Sep', goal: 'Load the new navigation database format into the flight display build.',
      doneItems: [
        'AVI-349 Loader: read compressed nav files', 'AVI-350 Display model: add procedure type', 'AVI-351 Parser config file',
        'AVI-352 Parse header block of new nav file', 'AVI-353 Parse waypoint records', 'AVI-354 Parse airway records',
        'AVI-355 Map new record fields to display model', 'AVI-356 Unit tests for waypoint parser', 'AVI-357 Unit tests for airway parser',
        'AVI-358 Loader: reject files with a bad version tag', 'AVI-362 Loader progress indicator', 'AVI-363 Build script for new data folder',
        'AVI-364 Pipeline: nav data validation stage', 'AVI-365 Refactor display model constructor', 'AVI-366 Remove unused legacy loader code',
        'AVI-367 Interface control document draft', 'AVI-368 Sample nav files for test fixtures', 'AVI-369 Review checklist for loader changes',
        'AVI-370 Fix units on fuel page', 'AVI-372 Log loader timing in build output', 'AVI-373 Update developer setup guide',
        'AVI-374 Waypoint search: accept lowercase input',
      ],
      notDone: [
        { item: 'AVI-371 Nav database checksum check', status: 'In Progress', why: 'Waiting on a format spec update from the data provider.' },
        { item: 'AVI-375 Update loader error messages', status: 'To Do', why: 'Not started. Time went to urgent fixes.' },
        { item: 'AVI-378 Loader memory profiling', status: 'To Do', why: 'Not started. Time went to urgent fixes.' },
      ],
      added: ['AVI-359 Urgent fix: altitude rounding on approach page', 'AVI-360 Urgent fix: map labels overlap at 40 NM', 'AVI-361 Urgent fix: crash on empty flight plan'],
      events: [
        'Pipeline pass rate dipped to 91% after a display render test started failing at random.',
        'Unplanned work was 15%, mostly urgent fixes left over from the August release.',
      ],
      takeaway: 'Keep an eye on the flaky render test. No change to the plan.',
    },
    {
      sprint: 'S20', dates: 'Sep 14 – Sep 25', month: 'Sep', goal: 'Finish the nav database loader and hand it to the test team.',
      doneItems: [
        'AVI-371 Nav database checksum check', 'AVI-375 Update loader error messages', 'AVI-378 Loader memory profiling',
        'AVI-379 Loader: handle missing optional records', 'AVI-380 Parse procedure records', 'AVI-381 Unit tests for procedure parser',
        'AVI-383 Hand loader build to test team', 'AVI-385 Fix heading bug drift on primary display (no new test)', 'AVI-386 Fix stale ETA after route change (no new test)',
        'AVI-387 Release notes draft', 'AVI-388 Pipeline: cache dependencies', 'AVI-389 Approach page: show runway length',
        'AVI-391 Walkthrough with test team', 'AVI-392 Fix nav data date format', 'AVI-394 Show loader version on About screen',
        'AVI-395 Clean up compiler warnings in display module', 'AVI-396 Update interface control document', 'AVI-397 Loader: reject duplicate waypoint IDs',
        'AVI-399 Retire old nav data converter', 'AVI-400 Parser fuzz test inputs', 'AVI-401 Loader review with test team',
      ],
      notDone: [
        { item: 'AVI-382 Loader performance check', status: 'In Progress', why: 'Needs the test rig, which was booked by another team.' },
        { item: 'AVI-384 Display test clean-up', status: 'To Do', why: 'Pushed to make room for carried-over work.' },
      ],
      added: ['AVI-501 Urgent fix: map freezes on route reload', 'AVI-502 Answer test team questions on loader'],
      events: [
        'Pipeline pass rate fell below the 90% target for the first time (89%).',
        'Two fixes (AVI-385, AVI-386) were merged without new unit tests to close the sprint on time. Coverage on new code dropped to 79%.',
      ],
      takeaway: 'Add “tests written” to the definition of done.',
    },
    {
      sprint: 'S21', dates: 'Sep 28 – Oct 9', month: 'Oct', goal: 'Support the October release of the display software.',
      doneItems: [
        'AVI-382 Loader performance check', 'AVI-384 Display test clean-up', 'AVI-402 Release build: freeze dependencies',
        'AVI-403 Release build: sign artifacts', 'AVI-404 Fix terrain colors in night mode', 'AVI-406 Fix waypoint sort order',
        'AVI-407 Fix approach page scroll jump', 'AVI-408 Release checklist sign-off', 'AVI-410 Update operator manual screenshots',
        'AVI-411 Fix altitude tape flicker', 'AVI-413 Release: tag and archive build', 'AVI-414 Release: hand off to test team',
        'AVI-415 Fix fuel page rounding regression', 'AVI-416 Update known-issues list', 'AVI-417 Fix route line color contrast',
        'AVI-418 Smoke test release on test rig', 'AVI-419 Fix wind arrow direction on map', 'AVI-420 Interface control document for release',
        'AVI-421 Fix focus after dialog closes', 'AVI-422 Pipeline: release branch rules', 'AVI-423 Fix airport search timeout',
        'AVI-424 Release retrospective notes', 'AVI-425 Fix map scale bar label', 'AVI-426 Close out release tickets',
      ],
      notDone: [
        { item: 'AVI-398 Fix flaky display render test', status: 'In Progress', why: 'Pipelines were re-run instead. Set aside for the release.' },
        { item: 'AVI-390 Release notes for test team', status: 'In Review', why: 'Waiting on the final build number.' },
        { item: 'AVI-393 Map layer toggle', status: 'To Do', why: 'Pushed for release work.' },
      ],
      added: ['AVI-503 Urgent fix: release build signing error', 'AVI-504 Test team data request'],
      events: [
        'The flaky render test failed about 1 in 5 runs. The team re-ran pipelines instead of fixing it. Pass rate 86%.',
        'Release work pushed test writing to “later”. Coverage on new code 77%.',
      ],
      takeaway: 'Ship the release first, then come back to the flaky test.',
    },
    {
      sprint: 'S22', dates: 'Oct 12 – Oct 23', month: 'Oct', goal: 'Start the new file format parser for the nav database.',
      doneItems: [
        'AVI-390 Release notes for test team', 'AVI-393 Map layer toggle', 'AVI-427 New parser: file reader',
        'AVI-428 New parser: header', 'AVI-429 New parser: waypoints', 'AVI-434 Root-cause notes for escaped defects',
        'AVI-435 Fix map pan lag', 'AVI-436 Update build image', 'AVI-437 Fix lint errors in parser module',
        'AVI-438 Parser logging', 'AVI-439 Developer guide for new parser', 'AVI-440 Fix test data paths in pipeline',
        'AVI-441 Retire old waypoint cache', 'AVI-442 Parser review with test team', 'AVI-465 New parser: magnetic variation table',
        'AVI-466 New parser: airport records', 'AVI-467 New parser: runway records', 'AVI-468 Parser config migration',
      ],
      notDone: [
        { item: 'AVI-398 Fix flaky display render test', status: 'In Progress', why: 'Still open. Fixes for escaped defects came first.' },
        { item: 'AVI-405 Parser unit tests', status: 'To Do', why: 'Parser code first, tests left for later.' },
      ],
      added: [
        'AVI-430 Escaped defect: wrong magnetic variation on map', 'AVI-431 Escaped defect: approach page crash on long names',
        'AVI-432 Escaped defect: stale fuel total', 'AVI-433 Hotfix release 1.4.1',
      ],
      events: [
        'The test team found bugs in the October release. Escaped defects reached 4 for the month, above the target of 2.',
        'Pipeline pass rate 84%. The flaky test (AVI-398) is still open.',
      ],
      takeaway: 'Quality is now on the watch list. Raise it at the next leadership review.',
    },
    {
      sprint: 'S23', dates: 'Oct 26 – Nov 6', month: 'Nov', goal: 'Finish the new file format parser.',
      doneItems: [
        'AVI-405 Parser unit tests', 'AVI-443 New parser: airways', 'AVI-444 New parser: procedures',
        'AVI-449 Fix pipeline timeout on display tests', 'AVI-450 Fix map zoom reset', 'AVI-451 Interface control document for parser',
        'AVI-452 Parser performance log', 'AVI-453 Fix airport list sort', 'AVI-454 Update known-issues list',
        'AVI-455 Fix runway label overlap', 'AVI-456 Clean up parser config', 'AVI-457 Fix crash on corrupt nav file',
        'AVI-458 Test fixtures for new format', 'AVI-459 Fix waypoint tooltip text', 'AVI-460 Upgrade compiler patch version',
        'AVI-461 Fix night-mode contrast on fuel page', 'AVI-462 Rollback notes for 1.4.2', 'AVI-463 Parser demo to program office',
        'AVI-469 New parser: holding patterns', 'AVI-470 New parser: navaid records', 'AVI-471 Parser: file size check',
        'AVI-472 Parser: progress reporting',
      ],
      notDone: [
        { item: 'AVI-412 Update nav database parser for new file format', status: 'In Review', why: 'Large change. Review started late in the sprint.' },
        { item: 'AVI-398 Fix flaky display render test', status: 'In Progress', why: 'Third sprint carried over.' },
        { item: 'AVI-409 Parser edge cases', status: 'To Do', why: 'Waiting on AVI-412.' },
      ],
      added: [
        'AVI-445 Escaped defect: route line missing after reload', 'AVI-446 Escaped defect: wrong ETA units',
        'AVI-447 Hotfix release 1.4.2', 'AVI-448 Hotfix release 1.4.3',
      ],
      events: [
        'Delivery still on target (88%), but pipeline pass rate is down to 81% and coverage to 74%.',
        'Change failure rate rose to 18% in October: more deployments needed a hotfix.',
        'Unplanned work 15%, about half of it urgent fixes for escaped defects.',
      ],
      takeaway: 'Set aside 15% of Sprint 24 to fix flaky tests and add missing tests before new feature work.',
    },
  ],
  // Commitments missed sprint after sprint: work waits in Code Review and meetings, demos and training eat the sprint.
  mp: [
    {
      sprint: 'S19', dates: 'Aug 31 – Sep 11', month: 'Sep', goal: 'Add fuel constraints to the route planner.',
      doneItems: [
        'MPL-180 Fuel calculator: aircraft profiles', 'MPL-181 Route table: sort by fuel', 'MPL-182 Fuel calculator config',
        'MPL-185 Route planner: fuel field on each leg', 'MPL-186 Fuel calculator: basic burn rate', 'MPL-187 Fuel calculator: climb and descent burn',
        'MPL-188 Show fuel per leg in route table', 'MPL-189 Fix map pan on large routes', 'MPL-190 Fix time zone on mission start time',
        'MPL-193 Fuel data file format notes', 'MPL-194 Fix waypoint drag snapping', 'MPL-195 Pipeline: fuel calculator test stage',
        'MPL-196 Fix aircraft list sort', 'MPL-197 User guide: fuel fields',
      ],
      notDone: [
        { item: 'MPL-198 Fuel burn table import', status: 'Code Review', why: 'Waited 4 days for a reviewer.' },
        { item: 'MPL-201 Route planner validation', status: 'Code Review', why: 'Waited 3 days for a reviewer.' },
        { item: 'MPL-204 Weather overlay refresh', status: 'In Progress', why: 'Paused for leadership demo prep.' },
        { item: 'MPL-205 Route planner: save draft routes', status: 'In Progress', why: 'Paused for leadership demo prep.' },
        { item: 'MPL-206 Fuel reserve settings screen', status: 'To Do', why: 'Not started.' },
        { item: 'MPL-207 Unit tests for fuel calculator', status: 'To Do', why: 'Not started.' },
      ],
      added: ['MPL-191 Leadership demo: route planner walkthrough', 'MPL-192 Leadership demo: follow-up questions', 'MPL-199 Urgent fix: wrong date in PDF footer', 'MPL-301 Demo follow-up: export route image'],
      events: [
        'Items waited 3 or more days for code review. Only two people on the team can approve changes to the route planner.',
        'Two leadership demos were added mid-sprint. Unplanned work 28%.',
      ],
      takeaway: 'Plan fewer items next sprint to leave room for demos.',
    },
    {
      sprint: 'S20', dates: 'Sep 14 – Sep 25', month: 'Sep', goal: 'Finish fuel constraints and start the mission plan PDF export.',
      doneItems: [
        'MPL-183 Route planner: alternate airport field', 'MPL-184 Fuel calculator: taxi fuel', 'MPL-198 Fuel burn table import',
        'MPL-204 Weather overlay refresh', 'MPL-205 Route planner: save draft routes', 'MPL-207 Unit tests for fuel calculator',
        'MPL-209 Fix route import from old file format', 'MPL-217 Fix fuel rounding on long legs', 'MPL-218 Fix map legend overlap',
        'MPL-219 PDF export requirements notes', 'MPL-220 Fix login timeout message', 'MPL-222 Pipeline: speed up UI tests',
        'MPL-223 Fix crash on empty aircraft list', 'MPL-224 Update fuel table sample data', 'MPL-225 Fix unit label on fuel column',
      ],
      notDone: [
        { item: 'MPL-201 Route planner validation', status: 'Code Review', why: 'Second sprint waiting for review.' },
        { item: 'MPL-206 Fuel reserve settings screen', status: 'In Progress', why: 'Started late, after training.' },
        { item: 'MPL-210 PDF export layout', status: 'In Progress', why: 'Lost two days to annual training.' },
        { item: 'MPL-211 PDF export: page header', status: 'To Do', why: 'Waiting on MPL-210.' },
        { item: 'MPL-212 Crew schedule mapping', status: 'To Do', why: 'Not started.' },
        { item: 'MPL-213 Map: fuel warning on legs', status: 'Code Review', why: 'Waiting for a reviewer.' },
        { item: 'MPL-215 PDF export: unit tests', status: 'To Do', why: 'Waiting on MPL-210.' },
      ],
      added: ['MPL-208 Annual cyber awareness training (whole team)', 'MPL-226 Admin: quarterly access review', 'MPL-302 Training make-up session'],
      events: [
        'Required annual training took about two days of team time in the middle of the sprint.',
        'Median cycle time reached 8.1 days. Most of the wait was in Code Review.',
      ],
      takeaway: 'Put training on the sprint calendar at planning, not after.',
    },
    {
      sprint: 'S21', dates: 'Sep 28 – Oct 9', month: 'Oct', goal: 'Catch up on carried-over work and ship the route planner update.',
      doneItems: [
        'MPL-201 Route planner validation', 'MPL-206 Fuel reserve settings screen', 'MPL-213 Map: fuel warning on legs',
        'MPL-229 Route planner update: release build', 'MPL-231 Route planner update: release notes', 'MPL-232 Fix leg distance rounding',
        'MPL-234 Fix fuel field tab order', 'MPL-237 Fix crash on route with one waypoint', 'MPL-238 User guide: route planner',
        'MPL-239 Fix map marker contrast', 'MPL-240 Pipeline: fix flaky map test', 'MPL-242 Fix aircraft performance table import',
        'MPL-244 Update test fixtures', 'MPL-245 Fix route name length limit', 'MPL-276 Route planner: leg notes',
        'MPL-277 Route planner: export to file', 'MPL-278 Map: fuel range ring', 'MPL-279 Unit tests for fuel reserves',
      ],
      notDone: [
        { item: 'MPL-210 PDF export layout', status: 'Code Review', why: 'The review queue was 7 items deep.' },
        { item: 'MPL-211 PDF export: page header', status: 'In Progress', why: 'Waiting on MPL-210.' },
        { item: 'MPL-212 Crew schedule mapping', status: 'To Do', why: 'Not started again.' },
        { item: 'MPL-214 Refresh weather overlay', status: 'In Progress', why: 'The weather service changed its feed format.' },
        { item: 'MPL-215 PDF export: unit tests', status: 'To Do', why: 'Waiting on MPL-210.' },
        { item: 'MPL-216 Map label clean-up', status: 'Code Review', why: 'In the review queue.' },
        { item: 'MPL-227 Route planner: undo last change', status: 'Code Review', why: 'In the review queue.' },
        { item: 'MPL-228 Fuel reserve warnings in PDF', status: 'To Do', why: 'Not started.' },
      ],
      added: ['MPL-235 Program demo prep', 'MPL-236 Program demo', 'MPL-241 Admin: software inventory data call', 'MPL-243 Hotfix: wrong fuel units in export'],
      events: [
        'The team committed to more items to catch up, which made the miss bigger.',
        'The code review queue grew to 7 items at once. Unplanned work 30%.',
      ],
      takeaway: 'Stop adding items to catch up. Look at why reviews are slow.',
    },
    {
      sprint: 'S22', dates: 'Oct 12 – Oct 23', month: 'Oct', goal: 'Ship the mission plan PDF export.',
      doneItems: [
        'MPL-210 PDF export layout', 'MPL-211 PDF export: page header', 'MPL-216 Map label clean-up',
        'MPL-227 Route planner: undo last change', 'MPL-252 Fix export file name with spaces', 'MPL-253 Fix weather tile cache',
        'MPL-254 User guide: PDF export', 'MPL-255 Fix route color on dark map', 'MPL-256 Pipeline: PDF snapshot test',
        'MPL-257 Fix time format in route table', 'MPL-259 Fix scroll in waypoint list', 'MPL-280 PDF export: route map image',
        'MPL-281 PDF export: fuel table', 'MPL-282 PDF export: page numbers', 'MPL-283 Weather overlay: new feed parser',
        'MPL-284 Crew schedule file format notes',
      ],
      notDone: [
        { item: 'MPL-221 Route planner: add fuel constraint', status: 'Code Review', why: 'Waited 5 days for one of the two approvers.' },
        { item: 'MPL-230 Export mission plan to PDF', status: 'In Progress', why: 'Team time went to three customer demos.' },
        { item: 'MPL-214 Refresh weather overlay', status: 'Code Review', why: 'Waiting for review.' },
        { item: 'MPL-212 Crew schedule mapping', status: 'In Progress', why: 'Started late.' },
        { item: 'MPL-215 PDF export: unit tests', status: 'To Do', why: 'Waiting on MPL-230.' },
        { item: 'MPL-228 Fuel reserve warnings in PDF', status: 'To Do', why: 'Not started.' },
        { item: 'MPL-246 Weather overlay: legend', status: 'To Do', why: 'Waiting on MPL-214.' },
        { item: 'MPL-247 Fuel constraint tests', status: 'To Do', why: 'Waiting on MPL-221.' },
      ],
      added: [
        'MPL-248 Customer demo 1: prep and run', 'MPL-249 Customer demo 2: prep and run', 'MPL-250 Customer demo 3: prep and run',
        'MPL-251 Program review slides', 'MPL-258 Admin: training records update',
      ],
      events: [
        'Three customer demos and a program review were added after planning. Meetings and demos became the largest source of unplanned work. Unplanned work 32%.',
        'Pipeline and quality stayed on target. The problem is flow, not code quality.',
      ],
      takeaway: 'Ask leadership to batch demo requests into one slot per sprint.',
    },
    {
      sprint: 'S23', dates: 'Oct 26 – Nov 6', month: 'Nov', goal: 'Finish the PDF export and import the crew schedule file.',
      doneItems: [
        'MPL-212 Crew schedule mapping', 'MPL-215 PDF export: unit tests', 'MPL-228 Fuel reserve warnings in PDF',
        'MPL-267 Fix route table export to CSV', 'MPL-268 Fix login redirect loop', 'MPL-270 Fix map crash on zoom out',
        'MPL-271 Crew schedule sample file', 'MPL-272 Fix waypoint rename', 'MPL-273 Pipeline: split UI test stage',
        'MPL-274 User guide: fuel constraints', 'MPL-285 PDF export: cover page', 'MPL-286 PDF export: print settings',
        'MPL-287 Crew schedule: read file header', 'MPL-288 Crew schedule: map crew roles', 'MPL-289 Route planner: fuel constraint screen',
        'MPL-290 Weather overlay: feed error message', 'MPL-291 Unit tests for crew schedule reader',
      ],
      notDone: [
        { item: 'MPL-221 Route planner: add fuel constraint', status: 'Code Review', why: 'Second sprint in review. Only two people can approve route planner changes.' },
        { item: 'MPL-230 Export mission plan to PDF', status: 'Code Review', why: 'Entered review late in the sprint.' },
        { item: 'MPL-214 Refresh weather overlay', status: 'Code Review', why: 'Still waiting for review.' },
        { item: 'MPL-233 Import crew schedule file', status: 'In Progress', why: 'Paused for required training.' },
        { item: 'MPL-246 Weather overlay: legend', status: 'To Do', why: 'Waiting on MPL-214.' },
        { item: 'MPL-247 Fuel constraint tests', status: 'To Do', why: 'Waiting on MPL-221.' },
        { item: 'MPL-260 Crew schedule: conflict check', status: 'To Do', why: 'Waiting on MPL-233.' },
        { item: 'MPL-261 PDF export: signature block', status: 'To Do', why: 'Waiting on MPL-230.' },
      ],
      added: [
        'MPL-262 Required training: records management', 'MPL-263 Required training: OPSEC refresher', 'MPL-264 Leadership demo prep',
        'MPL-265 Leadership demo', 'MPL-266 Hotfix: weather overlay outage', 'MPL-269 Admin: equipment inventory',
        'MPL-275 Admin: access request for new test server',
      ],
      events: [
        'MPL-221, MPL-230 and MPL-214 sat in Code Review for a week or more and carried into Sprint 24.',
        'Unplanned work 31%: meetings and demos 12%, training 9%, urgent fixes 6%, admin requests 4%.',
        'Median cycle time 8.6 days, the highest of the year. The November pulse survey fell to 3.4, lowest on workload.',
      ],
      takeaway: 'Add a daily 30-minute review slot and cap mid-sprint demos at one. Check the effect in Sprint 24.',
    },
  ],
  // Healthy and improving: small stories, a planned buffer, fast reviews.
  ts: [
    {
      sprint: 'S19', dates: 'Aug 31 – Sep 11', month: 'Sep', goal: 'Run the new simulation harness in the pipeline.',
      doneItems: [
        'TSM-117 Harness: result file format', 'TSM-118 Harness: run in pipeline', 'TSM-119 Harness: collect results',
        'TSM-120 Harness: fail build on test failure', 'TSM-121 Harness: timeout settings', 'TSM-122 Unit tests for harness runner',
        'TSM-123 Fix scenario loader path on build server', 'TSM-124 Harness setup guide', 'TSM-125 Fix result chart axis labels',
        'TSM-126 Radar model: update clutter table', 'TSM-127 Fix flaky time-step test', 'TSM-129 Retire old run script',
        'TSM-130 Scenario tags', 'TSM-132 Results: export to CSV', 'TSM-133 Harness review with Avionics Integration',
      ],
      notDone: [
        { item: 'TSM-131 Harness log export', status: 'In Progress', why: 'Split from a larger story. Second half planned for S20.' },
        { item: 'TSM-134 Scenario file validation', status: 'To Do', why: 'Lowest priority. Left in the buffer on purpose.' },
      ],
      added: ['TSM-128 Urgent fix: nightly run stuck on large scenario'],
      events: [
        'The new simulation harness ran in the pipeline for the first time. Pass rate held at 94%.',
        'The team kept a 15% buffer at planning for unplanned work and used 12%.',
      ],
      takeaway: 'Keep the planning buffer. It worked.',
    },
    {
      sprint: 'S20', dates: 'Sep 14 – Sep 25', month: 'Sep', goal: 'Add three new test scenarios for the radar model.',
      doneItems: [
        'TSM-116 Radar scenario: weather effects', 'TSM-131 Harness log export', 'TSM-134 Scenario file validation',
        'TSM-135 Radar scenario: low-altitude target', 'TSM-136 Radar scenario: crossing targets', 'TSM-137 Radar scenario tests',
        'TSM-138 Radar model update, part 1', 'TSM-139 Radar model update, part 2', 'TSM-141 Fix scenario timer drift',
        'TSM-143 Scenario authoring guide', 'TSM-144 Fix results page load time', 'TSM-146 Pipeline: cache simulation assets',
        'TSM-148 Fix unit labels in results', 'TSM-150 Scenario run history', 'TSM-152 Fix CSV export header',
        'TSM-154 Clean up old scenario files', 'TSM-156 Interface notes for test team',
      ],
      notDone: [
        { item: 'TSM-140 Radar clutter scenario', status: 'In Progress', why: 'Waiting on clutter data from the radar lab.' },
        { item: 'TSM-142 Results dashboard filter', status: 'In Review', why: 'Reviewed the same day. One small fix left.' },
      ],
      added: ['TSM-145 Urgent fix: missing results after nightly run'],
      events: [
        'Two large stories were split before planning, so nothing sat in progress for long. Median cycle time 3.9 days.',
        'Code reviews were picked up the same day on average.',
      ],
      takeaway: 'Split anything larger than “Large” before planning.',
    },
    {
      sprint: 'S21', dates: 'Sep 28 – Oct 9', month: 'Oct', goal: 'Speed up nightly simulation runs.',
      doneItems: [
        'TSM-115 Nightly runs: summary log', 'TSM-140 Radar clutter scenario', 'TSM-142 Results dashboard filter',
        'TSM-157 Nightly runs: run scenarios in parallel', 'TSM-159 Nightly runs: reuse loaded terrain', 'TSM-160 Nightly runs: skip unchanged scenarios',
        'TSM-161 Measure nightly run time', 'TSM-162 Fix memory leak in long runs', 'TSM-163 Update harness version',
        'TSM-164 Fix flaky parallel test', 'TSM-166 Fix results sort order', 'TSM-167 Update run guide',
        'TSM-168 Show run time on results page', 'TSM-169 Unit tests for scheduler', 'TSM-170 Fix scenario tag search',
        'TSM-171 Retire old nightly script', 'TSM-172 Share review habit at SWEG tech forum', 'TSM-173 Fix log file rotation',
      ],
      notDone: [
        { item: 'TSM-147 Parallel run settings', status: 'In Progress', why: 'Needs one more test on the build server.' },
        { item: 'TSM-149 Run history clean-up', status: 'To Do', why: 'Low priority. Left in the buffer.' },
      ],
      added: ['TSM-165 Urgent fix: license server timeout'],
      events: [
        'Nightly runs went from 6 hours to 4 hours after the harness update.',
        'Unplanned work steady at 12%.',
      ],
      takeaway: 'No changes. Share the review-same-day habit with other teams.',
    },
    {
      sprint: 'S22', dates: 'Oct 12 – Oct 23', month: 'Oct', goal: 'Support the October integration test event.',
      doneItems: [
        'TSM-147 Parallel run settings', 'TSM-149 Run history clean-up', 'TSM-174 Integration event: scenario set',
        'TSM-175 Integration event: dry run', 'TSM-176 Integration event: on-site support', 'TSM-178 Regression test for time stamp defect',
        'TSM-179 Fix results export for large runs', 'TSM-180 Update scenario library index', 'TSM-181 Fix radar model rounding',
        'TSM-182 Unit tests for results export', 'TSM-184 Fix dark mode chart colors', 'TSM-185 Test team handoff notes',
        'TSM-186 Pipeline: coverage gate on new code', 'TSM-187 Fix scenario copy', 'TSM-188 Clean up event branches',
        'TSM-189 Event results archive', 'TSM-190 Fix harness exit code', 'TSM-191 Event retro actions',
        'TSM-208 Event scenario checklist', 'TSM-209 Results: event filter',
      ],
      notDone: [
        { item: 'TSM-151 Integration event report', status: 'In Progress', why: 'The event ended on the last day of the sprint.' },
        { item: 'TSM-153 Timeout settings', status: 'To Do', why: 'Planned for after the event.' },
      ],
      added: ['TSM-177 Escaped defect: wrong time stamp in results', 'TSM-183 Urgent fix: event network config'],
      events: [
        'One escaped defect in October (TSM-177), found by the test team and fixed within 2 days.',
        'Pipeline pass rate 95%, coverage on new code 85%.',
      ],
      takeaway: 'Add a test for the escaped defect so it cannot come back.',
    },
    {
      sprint: 'S23', dates: 'Oct 26 – Nov 6', month: 'Nov', goal: 'Handle timeouts in the simulation harness and update run reports.',
      doneItems: [
        'TSM-151 Integration event report', 'TSM-153 Timeout settings', 'TSM-192 Run reports: summary page',
        'TSM-193 Run reports: pass/fail by scenario', 'TSM-194 Run reports: trend over last 10 runs', 'TSM-195 Unit tests for run reports',
        'TSM-198 Fix chart legend overlap', 'TSM-199 Run report user guide', 'TSM-200 Harness: retry on network error',
        'TSM-201 Fix scenario import warnings', 'TSM-202 Pipeline: speed up report build', 'TSM-203 Fix results page paging',
        'TSM-204 Update scenario authoring guide', 'TSM-205 Clean up old reports', 'TSM-206 Fix time zone in report header',
        'TSM-207 Run reports demo to test team', 'TSM-210 Run reports: filter by tag', 'TSM-211 Run reports: link to logs',
      ],
      notDone: [
        { item: 'TSM-155 Handle timeouts in simulation harness', status: 'In Review', why: 'The reviewer asked for one more test.' },
        { item: 'TSM-158 Report export format', status: 'To Do', why: 'Waiting on the test team’s new template.' },
      ],
      added: ['TSM-196 Urgent fix: report crash on empty run', 'TSM-197 Urgent fix: wrong scenario name in report'],
      events: [
        'All 9 KPIs on target. Commitment met 90%, cycle time 3.8 days, pipeline 96%.',
        'Unplanned work 12%, mostly urgent fixes (5%) and meetings and demos (4%).',
      ],
      takeaway: 'Keep doing what works. TSM-155 is the only item older than 5 days.',
    },
  ],
};

export function scenarioFor(team: TeamId, sprint: string): SprintScenario | undefined {
  return SCENARIO[team].find((s) => s.sprint === sprint);
}

/** True when this item was carried over from the previous scenario sprint. */
export function carriedIn(team: TeamId, sprint: string, item: string): boolean {
  const i = SCENARIO_SPRINTS.indexOf(sprint);
  if (i <= 0) return false;
  const prev = scenarioFor(team, SCENARIO_SPRINTS[i - 1]);
  const id = item.split(' ')[0];
  return !!prev?.notDone.some((n) => n.item.split(' ')[0] === id);
}
