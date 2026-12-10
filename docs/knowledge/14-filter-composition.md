# Clear one filter without clearing the workspace

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-05-07.
Record: focused maintenance knowledge.

## Working distinction

The backend joins all supplied task conditions with AND.
Separate controls remain separate state values in Tasks, so
selecting one does not overwrite another.

## Source interpretation

The Clear filters button is intentionally broader than selecting
an empty option in a single filter. It also restores
showCompleted from settings while leaving the active sort
choices intact.

## Discriminating evidence

The frontend avoids a completed-status/Open tasks contradiction
through event handlers. A direct API request can still express
it, producing the empty intersection.

## Overgeneralization to avoid

Count labels in Tasks describe the returned subset. Dashboard
counts describe the whole database, so those numbers need not
agree while filtering.

## Counterexample

Construct at least one task that passes search but fails status
and another that passes status but fails search. This exposes OR
composition that a single common matching record cannot
distinguish.

## Reproduction boundary

The explicit reset-all affordance intentionally restores
completed visibility from preferences. A single empty selector
option has a narrower effect, so tests should name which control
was used.

## Change implication

Sorting can remain unchanged while filters reset. Do not equate
reset-all view conditions with resetting every piece of
task-screen state, especially values that the current handler
deliberately leaves alone.

## Trace capsule

- Entry: `src/frontend/Tasks.tsx`
- Boundary: `GET /api/tasks?status=...`
- Inspection symbol: `taskQuerySchema`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Build a nontrivial intersection.
- Distinguish clear-one from clear-all.
- Compare subset and dashboard counts.

## Related canonical records

- [Decision rationale](../adr/016-composable-filters.md).
- [Acceptance ledger](../specifications/status-filter/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-react-state/SKILL.md).

## Residual boundary

The backend's empty intersection is a valid result, not a
validation failure. The browser avoids one contradictory
combination for usability without redefining how direct API
predicates compose.

## Modeled worked cases

### Removing one condition versus resetting the view

A user selects a project, high priority, and a search phrase, then clears
only the project selector. Priority and search remain active. The explicit
Clear filters action is broader: it resets the filter controls and restores
completed visibility from settings, while retaining sort and direction.

These gestures answer different intentions. Automatically resetting
everything on an empty select would erase unrelated choices. Conversely,
making Clear filters remove only one predicate would leave a confusing
supposedly cleared subset. The server still composes whatever valid
conditions it receives with AND.

Inspect each onChange handler, resetFilters, and the URLSearchParams effect.
Use tasks whose memberships distinguish the remaining predicates. Compare
expected IDs, not just a count that could remain unchanged after different
conditions are removed. Dashboard totals are global and should not be
rewritten to equal the task subset.

The modeled handoff preserves selective and broad reset meanings with one
fixture. It does not add saved views or silently persist temporary filters.
The browser observation proves control behavior only when actually operated;
an API test can establish intersection but cannot claim the toolbar or reset
affordance was usable.
