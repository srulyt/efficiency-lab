# A reordered row keeps its task identity

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-11-06.
Record: focused maintenance knowledge.

## Working distinction

Tasks uses task.id as the React key and closes action handlers
over the task object. The display position is never the address
used in PATCH or DELETE.

## Source interpretation

Changing a sort or receiving a revision can place the same task
at another position. A test that deletes the first rendered row
without identifying it cannot prove the intended task was
removed.

## Discriminating evidence

Generated identities include a UUID after the task prefix; seed
identities use three numeric digits. Test setup must retain
returned IDs rather than predict the next seed-like value.

## Overgeneralization to avoid

Duplicate titles are a useful contrast because they separate
accessible presentation from persistence identity. Titles alone
are not suitable lookup keys.

## Counterexample

A useful interaction contrast edits a task, changes ordering,
then invokes another row action. This exposes closures or editor
state tied to previous positions without requiring a large
fixture.

## Reproduction boundary

Do not infer mutation success from the first row's changed text.
Identify the returned or selected record, then establish whether
the same identity appears, moves, or disappears under the
current predicate.

## Change implication

An accessible label may contain a duplicate title while its
handler still uses a unique identifier. Tests should use
available context rather than demand that display names become
globally unique.

## Trace capsule

- Entry: `src/frontend/Tasks.tsx`
- Boundary: `DELETE /api/tasks/:id`
- Inspection symbol: `deleteTask`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Capture the returned identifier.
- Reorder before the action.
- Contrast duplicate display titles.

## Related canonical records

- [Decision rationale](../adr/009-server-owned-identifiers.md).
- [Acceptance ledger](../specifications/task-deletion/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-react-components/SKILL.md).

## Residual boundary

The test need not assert a specific generated UUID. It must
establish that the identity returned for one record remains the
target after view ordering or membership changes. Do not use the
generated suffix as an ordering surrogate for creation time.

## Modeled worked cases

### Action targeting after a reorder

A task table contains two records titled Draft notes. One is high priority
in one project; the other is low priority elsewhere. After a sort change,
their positions reverse. Opening delete on the second visible row must
retain that record's identifier even if another refresh occurs before
confirmation.

An index key or a remembered position can attach state to the wrong task. A
name-based lookup is also ambiguous. The current task.id key and selected
Task object make the intended target explicit, while the request path
carries that identity through validation.

Inspect setDeleting, setEditor, rendered keys, and the final DELETE path.
Keep the unselected same-title task as the persistence contrast. A test
seeing one fewer row under a filter could pass even when the wrong resource
was deleted, so compare identifiers in a neutral view.

The modeled handoff separates readable names from stable targeting. Created
identifiers come from responses, whereas numeric seed IDs are used only with
their known fixtures. No uniqueness rule for titles or assumptions about
contiguous row numbers are introduced. A compact fixture and explicit
identity assertion explain more than a large screenshot whose row order is
incidental.
