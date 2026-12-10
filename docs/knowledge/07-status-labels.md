# Status labels and wire values serve different audiences

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-12-11.
Record: focused maintenance knowledge.

## Working distinction

statusLabels provides readable text while the database and
validator retain underscore-separated wire values. Changing copy
does not require a storage migration.

## Source interpretation

Tasks.changeStatus sends a one-field patch, which is an
especially useful real example of partial-update preservation.

## Discriminating evidence

A selected completed filter turns on completed visibility in the
UI. Conversely, selecting Open tasks clears a completed filter.
The API itself composes both predicates and can return an empty
result for a contradictory request.

## Overgeneralization to avoid

Do not make the server silently override one condition merely
because the browser normally avoids it. Browser interaction
policy and API predicate semantics are different boundaries.

## Counterexample

Changing In progress copy must not alter in_progress requests.
Inspect the option value and displayed text independently
instead of assuming a readable label should be serialized back
into the domain.

## Reproduction boundary

A task can leave a selected subset immediately after its status
save. Preserve a clear success observation so the correct
disappearance is not confused with an unavailable list or failed
mutation.

## Change implication

An invalid enum value supplied directly to the route bypasses
browser constraints. That test belongs to runtime validation,
while keyboard operation of the select belongs to interaction
evidence.

## Additional compatibility qualification

A task updatedAt timestamp can advance during a status-only
patch without changing owner or project. Preservation assertions
should focus on omitted domain fields rather than rejecting
expected mutation metadata.

## Trace capsule

- Entry: `src/frontend/Tasks.tsx`
- Boundary: `PATCH /api/tasks/:id`
- Inspection symbol: `updateTask`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Compare label with wire spelling.
- Check completed-visibility interaction.
- Preserve one-field patch semantics.

## Related canonical records

- [Decision rationale](../adr/008-task-status-enum.md).
- [Acceptance ledger](../specifications/task-status/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-typescript/SKILL.md).

## Residual boundary

No custom status or transition permission is implied. The three
stored states remain the whole domain, while the review concerns
label separation and the existing interaction with visibility.

## Modeled worked cases

### Human-readable text is not the wire enum

The interface displays an in-progress label with readable spacing, while
requests and stored tasks use in_progress. A form that sends the visible
option label instead of its value will be rejected by the strict schema.
Changing the server to accept every display spelling would couple transport
to presentation copy.

The same task can leave an in-progress view after being marked completed.
That is membership behavior, not proof that the status failed. Completed
visibility is another condition; choosing the completed filter in the UI
enables it, while contradictory direct API predicates can legitimately
intersect to no records.

Inspect option values, TaskStatus, taskFields.status, and query
construction. A useful observation compares the outgoing value, accepted
task, and current subset. A neutral read can establish persistence
separately from whether the edited row remains visible.

The modeled handoff preserves canonical enum spellings and readable labels
at their respective boundaries. It does not add states, automatic
transitions, or a workflow engine. Future maintenance should ask which layer
changed when copy is revised; a label-only correction should not require
database migration or expanded coercion simply because user-facing words
differ from stable wire values.
