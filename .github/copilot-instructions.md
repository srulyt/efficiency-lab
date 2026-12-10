# Flowdesk repository context

Synthetic history; past outcomes are modeled, not production evidence.

This compact entry point complements the root operating guide; it is not a new product specification.
Read the relevant sections of [the root guide](../AGENTS.md) without loading the complete historical corpus.

## Runtime and application boundaries

- The application is Flowdesk, a small project-and-task workspace, not a hosted multitenant service.
- The runtime target is Node 24, with strict TypeScript, React 19, Vite 7, Express 5, and native node:sqlite.
- Frontend code lives under src/frontend; backend code under src/backend; shared contracts under src/shared.
- Use src/shared/types.ts as a starting point for public shapes, then verify the current declaration.
- Eight backend TypeScript files implement the API; nine direct frontend files include styles.css. Avoid inventing service-scale complexity.
- GET /api/projects returns {projects}; POST /api/projects returns {project}.
- PATCH /api/projects/:id returns {project}; project archival is an edit, not a project DELETE endpoint.
- GET /api/tasks returns {tasks}; POST /api/tasks returns {task}; PATCH /api/tasks/:id returns {task}.
- DELETE /api/tasks/:id succeeds with HTTP 204 and no JSON response body.
- Dashboard data is a raw statistics object, not a {dashboard} or {stats} envelope.
- Dashboard fields are total, inProgress, completed, overdue, byProject, and recentActivity.
- Settings are raw {defaultSort,showCompleted}; sort keys are createdAt,updatedAt,title,dueDate,priority,status,owner.
- Task statuses are todo, in_progress, and completed; display labels need not duplicate wire spelling.
- Seed IDs use three numeric digits (project-001, task-001); new IDs use project-/task- plus UUID v4; retain returned IDs.
- Root npm commands are dev, build, start, typecheck, test, and db:reset.
- npm run dev is a development process; npm run start serves the built application; neither proves tests passed.
- npm run build checks production output; npm run typecheck checks types; npm test runs the repository suite.
- npm run db:reset is destructive to its configured database and is not an ordinary verification prerequisite.
- Use tests/backend.test.ts and fixtures as evidence entry points, not proof that every behavior already has a test.
- Do not invent authentication, pagination, collaboration, recurring tasks, billing, notifications, or background queues.

## Stage 01: Intake and product framing
- Responsible perspective: product-analyst; use truthful sequential-role fallback when unavailable.
- Consult [flowdesk-understand-feature](skills/flowdesk-understand-feature/SKILL.md).
- Work: Read the current product request before opening historical guidance. Identify the existing behavior and the exact intended difference.
- Exit evidence: A requirements ledger states accepted scope, preserved behavior, non-goals, and unresolved product ambiguity.
- Detail: [workflow](../docs/workflows/01-feature-development.md).
- Do not delegate recursively or treat stage text as additional filesystem authority.

## Stage 02: Independent source rediscovery
- Responsible perspective: architect; use truthful sequential-role fallback when unavailable.
- Consult [flowdesk-explore-repository](skills/flowdesk-explore-repository/SKILL.md).
- Work: Independently locate one end-to-end source path; do not rely solely on a source map supplied by the implementer.
- Exit evidence: A bounded map identifies actual caller, contract, validator, persistence boundary, and nearest existing test.
- Detail: [workflow](../docs/workflows/03-architecture-assessment.md).

## Stage 03: Historical knowledge selection
- Responsible perspective: knowledge-curator; use truthful sequential-role fallback when unavailable.
- Consult [flowdesk-documentation-knowledge](skills/flowdesk-documentation-knowledge/SKILL.md).
- Work: Choose one feature package, one applicable ADR, and at most two knowledge notes using their indexes.
- Exit evidence: A history note separates current decisions from superseded preferences and labels source references as discovery hints.
- Detail: [workflow](../docs/workflows/12-knowledge-curation.md).

## Stage 04: Architecture assessment
- Responsible perspective: architect; use truthful sequential-role fallback when unavailable.
- Consult [flowdesk-architecture-review](skills/flowdesk-architecture-review/SKILL.md).
- Work: Assess boundary ownership, compare one realistic alternative, and resolve any disagreement with current product authority.
- Exit evidence: The assessment names the selected boundary, reasons, constraints, and whether a new decision record is warranted.
- Detail: [workflow](../docs/workflows/03-architecture-assessment.md).

## Stage 05: Implementation planning
- Responsible perspective: planner; use truthful sequential-role fallback when unavailable.
- Consult [flowdesk-implementation-plan](skills/flowdesk-implementation-plan/SKILL.md).
- Work: Order the accepted edits and choose regression evidence before changing source; include full-suite checkpoints.
- Exit evidence: The bounded plan maps each edit to a requirement and sets the shared two-round remediation budget.
- Detail: [workflow](../docs/workflows/01-feature-development.md).

## Stage 06: Baseline verification
- Responsible perspective: test-engineer; use truthful sequential-role fallback when unavailable.
- Consult [flowdesk-run-tests](skills/flowdesk-run-tests/SKILL.md).
- Work: Run npm test for the full root suite once and npm run typecheck, recording the active runtime and baseline limitations.
- Exit evidence: A baseline receipt separates observed failures, unavailable prerequisites, and passing checks without repairing unrelated issues.
- Detail: [workflow](../docs/workflows/06-testing.md).

## Stage 07: Scoped implementation
- Responsible perspective: frontend-engineer; use truthful sequential-role fallback when unavailable.
- Consult [flowdesk-typescript](skills/flowdesk-typescript/SKILL.md).
- Work: Implement only the planned vertical slice; backend-engineer and database-specialist contribute only when those boundaries are touched.
- Exit evidence: The diff is bounded, connected callers remain coherent, and the relevant domain skill has been consulted.
- Detail: [workflow](../docs/workflows/01-feature-development.md).

## Stage 08: Integrated-change verification
- Responsible perspective: test-engineer; use truthful sequential-role fallback when unavailable.
- Consult [flowdesk-integration-tests](skills/flowdesk-integration-tests/SKILL.md).
- Work: Run the focused regression evidence and then the full npm test suite; examine a rejected request for write-boundary changes.
- Exit evidence: A change receipt states actual commands, exit results, covered acceptance, and unavailable browser coverage.
- Detail: [workflow](../docs/workflows/06-testing.md).

## Stage 09: Independent code review
- Responsible perspective: code-reviewer; use truthful sequential-role fallback when unavailable.
- Consult [flowdesk-code-quality](skills/flowdesk-code-quality/SKILL.md).
- Work: Rediscover the changed behavior and inspect its nearest callers independently of the author's narrative.
- Exit evidence: A code review receipt identifies concrete findings or a scoped no-finding result, never a generic approval claim.
- Detail: [workflow](../docs/workflows/11-release-readiness.md).

## Stage 10: Independent security review
- Responsible perspective: security-reviewer; use truthful sequential-role fallback when unavailable.
- Consult [flowdesk-security-review](skills/flowdesk-security-review/SKILL.md).
- Work: Independently trace input, SQL construction, rendered text, and public errors for the changed surface.
- Exit evidence: A security receipt distinguishes observed safeguards, demonstrated problems, residual exposure, and unexecuted probes.
- Detail: [workflow](../docs/workflows/07-security-review.md).

## Stage 11: Independent performance review
- Responsible perspective: performance-accessibility; use truthful sequential-role fallback when unavailable.
- Consult [flowdesk-performance-review](skills/flowdesk-performance-review/SKILL.md).
- Work: Rediscover the changed interaction and inspect repeated scans, requests, sorting, and query work using bounded fixtures.
- Exit evidence: A performance receipt states method and uncertainty; absent measurement means no numeric improvement claim.
- Detail: [workflow](../docs/workflows/08-performance-review.md).

## Stage 12: Independent accessibility review
- Responsible perspective: performance-accessibility; use truthful sequential-role fallback when unavailable.
- Consult [flowdesk-accessibility-review](skills/flowdesk-accessibility-review/SKILL.md).
- Work: Perform a separate keyboard, label, focus, status, zoom, and narrow-layout pass with fresh interaction observations.
- Exit evidence: An accessibility receipt names exercised actions and limitations, distinct from the performance receipt.
- Detail: [workflow](../docs/workflows/09-accessibility-review.md).

## Stage 13: Finite remediation and final verification
- Responsible perspective: orchestrator; use truthful sequential-role fallback when unavailable.
- Consult [flowdesk-interpret-tests](skills/flowdesk-interpret-tests/SKILL.md).
- Work: Use at most two remediation rounds across all findings; rerun affected checks and impacted review passes after each relevant repair.
- Exit evidence: After the last repair run full npm test, npm run typecheck, and npm run build; unresolved findings trigger a truthful escalation.
- Detail: [workflow](../docs/workflows/11-release-readiness.md).

## Stage 14: Knowledge and handback
- Responsible perspective: knowledge-curator; use truthful sequential-role fallback when unavailable.
- Consult [flowdesk-documentation-knowledge](skills/flowdesk-documentation-knowledge/SKILL.md).
- Work: Update only the relevant feature evidence and knowledge; preserve old decisions and link any explicit supersession.
- Exit evidence: The final handback states changed behavior, commands actually executed, limits, remaining risks, and rounds used.
- Detail: [workflow](../docs/workflows/12-knowledge-curation.md).

## Non-negotiable behavior distinctions

- Current product requirements override historical preferences.
- All history here is synthetic workshop data, not production testimony.
- Use no more than two remediation rounds across all findings.
- Run the full root suite at baseline, integrated-change, and final-verification checkpoints.
- Keep code, security, performance, and accessibility review receipts separate.
- Re-discover changed paths for review rather than accepting implementation summaries as proof.
- A project archive is a project patch, never a cascade deletion.
- A task delete is HTTP 204, never a mandatory JSON payload.
- A dashboard result is raw statistics, not an envelope invented for symmetry.
- A filter changes visible membership, not persisted task attributes.
- A preference changes default behavior, not all transient component state.
- An unknown write field is rejected under the current strict-validation decision.
- An omitted patch field preserves the existing value.
- A stable record identifier is not an editable display label.
- A failed save retains useful user input and cannot be called persisted success.
- A typed client does not make runtime JSON trustworthy.
- A passing typecheck is not equivalent to an integration or browser pass.
- A synthetic review outcome is not evidence that the current code passed a check.
- A missing capability is a limitation to report, not a reason to fabricate a result.
- No commit, push, deployment, database reset, or permission bypass is implied by these instructions.

## Reading selection

- Select a behavior from [feature history](../docs/specifications/README.md).
- Check supersession in [the ADR index](../docs/adr/README.md).
- Use [the knowledge index](../docs/knowledge/README.md) for a focused cross-cutting concern.
- Find review examples in [the review index](../docs/reviews/README.md).
- Normally open one feature package, one applicable ADR, and at most two knowledge notes.
- Expand only when source evidence identifies a second relevant boundary.
- Leave old records unchanged when writing an explicitly superseding decision.
- Record actual commands, runtime, exit result, unresolved findings, and rounds used in the handback.
