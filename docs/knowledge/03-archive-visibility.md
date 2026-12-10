# Archival visibility differs from existence

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-09-18.
Record: focused maintenance knowledge.

## Working distinction

The same archived project participates in different views.
Projects defaults to active cards; task filtering includes
archived labels; a new task cannot be assigned to an archived
group; an existing task may retain its current archived group
while being edited.

## Source interpretation

checkAssignment receives the existing projectId during task
updates. That second argument encodes a deliberate preservation
exception rather than an accidental bypass of archival.

## Discriminating evidence

The preservation rule does not allow assigning another task into
the archived project. A contrast needs both a task already there
and a task elsewhere; testing only one side misses the boundary.

## Overgeneralization to avoid

Dashboard grouping includes archived projects. Hiding an
archived card must not remove its tasks from global counts or
activity.

## Counterexample

An archived project's existing task can still change its title
or status. Testing only task creation would miss a validator
that wrongly rejects all writes involving an archived
relationship.

## Reproduction boundary

Conversely, an existing task in an active project cannot be
reassigned to the archived one merely because it already exists.
The preservation exception applies to retaining the same
relationship.

## Change implication

Use an archived project with a preserved task when checking
aggregate grouping. A dataset containing archived projects
without tasks cannot expose a query that incorrectly drops the
historical workload.

## Trace capsule

- Entry: `src/frontend/Projects.tsx`
- Boundary: `PATCH /api/projects/:id`
- Inspection symbol: `checkAssignment`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Separate active choice from historical reference.
- Exercise the retained-assignment exception.
- Reject a newly archived assignment.

## Related canonical records

- [Decision rationale](../adr/007-archival-preservation.md).
- [Acceptance ledger](../specifications/project-archival/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-tables-lists/SKILL.md).

## Residual boundary

Restoration is not part of this package. The accepted
observation concerns archived state, preserved tasks, and
assignment rules; a future restore action needs its own visible
behavior and acceptance.

## Modeled worked cases

### One archived group, two different assignments

Project Cedar is archived after Task Red already belongs to it. Task Blue
belongs to an active project. Editing Red's description while retaining
Cedar is allowed; attempting to move Blue into Cedar is rejected. The same
archived identifier can therefore be accepted or rejected depending on
whether the relationship is retained.

This is not inconsistent validation. The server receives the existing
project identity when checking assignment, and TaskForm includes the edited
task's current project among otherwise active choices. A global
archived=false filter applied to every select would make the accepted
retained-edit journey unnecessarily difficult.

Inspect checkAssignment and its create/update callers. Use one creation
attempt as a third contrast: new tasks cannot begin in Cedar either. Confirm
that rejection leaves Blue's relationship unchanged, rather than only
asserting an error status. Existing tasks and dashboard groups remain
visible through their relevant global views.

The modeled knowledge exit preserves archival as lifecycle state, not
deletion or access revocation. It explicitly avoids inventing project
restoration, account permissions, or cascading task removal. The next
maintainer gets a three-sided rule with evidence owners rather than a vague
statement that archived projects are hidden, which would be true in one
screen and false in another.
