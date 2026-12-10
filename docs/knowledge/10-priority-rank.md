# Priority rank is not alphabetic order

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-01-22.
Record: focused maintenance knowledge.

## Working distinction

The shared domain is low, medium, high, while the SQL expression
maps them to zero, one, two. Ascending and descending choose
which end is first without changing those meanings.

## Source interpretation

The API defaults order to asc; Tasks initializes order to desc.
Tests should state which caller they exercise rather than
calling one ordering universally default.

## Discriminating evidence

A priority filter and a priority sort answer membership and
sequence questions respectively. They can reuse values while
requiring different assertions.

## Overgeneralization to avoid

Badge bars are decorative. The visible Low, Medium, or High
label carries meaning without relying on color or icon height.

## Counterexample

If an ordering test expects high first, state descending
explicitly. Otherwise it may accidentally test the browser's
initial direction while claiming to verify the API's default
ascending behavior.

## Reproduction boundary

A task whose priority changes may move in two independent ways:
outside a selected priority subset or to a different position
within a sort. Receipt context determines which observation is
expected.

## Change implication

The low-to-high mapping is shared domain meaning, not a
measurement of task effort. Do not infer scheduling estimates,
urgency formulas, or automatic progress changes from a priority
label.

## Additional compatibility qualification

A sort direction change reverses rank order, not the identity of
the selected priority filter. Observe those controls
independently when a user reports that high-priority work moved
unexpectedly.

## Trace capsule

- Entry: `src/shared/types.ts`
- Boundary: `PATCH /api/tasks/:id`
- Inspection symbol: `listTasks`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Separate rank and direction.
- Name the caller's default order.
- Retain textual badge meaning.

## Related canonical records

- [Decision rationale](../adr/013-priority-domain-order.md).
- [Acceptance ledger](../specifications/task-priorities/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-tables-lists/SKILL.md).

## Residual boundary

A priority value is not a forecast of delivery effort. Ranking,
filter membership, and display are supported; calculated urgency
or automatic rescheduling remains outside the current task
contract.

## Modeled worked cases

### Equal priorities still need deterministic order

Three fictional tasks share a priority, and the user sorts by that key. The
server's rank expression determines the primary category order, while ID
ascending is the stable tie-breaker. Input order, title spelling, or update
timing should not accidentally decide the equal-priority rows.

Direction and rank are separate choices. Reversing the primary expression
does not imply reversing every tie-breaker, and alphabetical ordering of the
wire words is not a substitute for the explicit domain expression. The
caller's local initial direction also differs from the API's default when
order is omitted.

Inspect the allowed SQL expression map, order parsing, and final ORDER BY. A
useful fixture includes an equal-rank pair and a contrasting priority.
Retain IDs from creation rather than expecting lexical UUID order to match
insertion order; the expected tie outcome should be computed from the actual
returned values.

The modeled handoff preserves textual badge meaning independently of visual
bars and color. It does not invent urgency formulas or user-defined
priorities. A table observation can show rendered order, while an API
assertion establishes query order; neither by itself proves that icon
contrast or keyboard operation was reviewed.
