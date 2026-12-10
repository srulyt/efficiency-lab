# Calendar dates need explicit clock assumptions

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-03-12.
Record: focused maintenance knowledge.

## Working distinction

The validator rejects impossible dates by formatting a
UTC-parsed candidate back to YYYY-MM-DD. A string matching the
shape alone is insufficient.

## Source interpretation

Dashboard overdue uses the backend clock's UTC date. Task row
styling uses localToday. Near a timezone boundary those displays
can disagree even when storage is unchanged; record that
observation rather than silently choosing a new product rule.

## Discriminating evidence

Null represents no due date and is sorted last in both
directions. It does not become an epoch date or a validation
error.

## Overgeneralization to avoid

Freeze the relevant clock in a test. A static old-looking date
paired with the real current day is not reproducible evidence.

## Counterexample

Separate date validity from overdue interpretation. A perfectly
valid future calendar date can fail an incorrect business
predicate, while an impossible date should be rejected before
any summary calculation.

## Reproduction boundary

The same due date can appear near a browser/backend day boundary
without storage corruption. Include the relevant clock context
before deciding whether a display difference is a defect or a
requirement ambiguity.

## Change implication

Undated tasks belong in ordinary totals even though they never
satisfy the dueDate less-than comparison. Excluding them from
all dashboard calculations would conflate scheduling absence
with task absence.

## Additional compatibility qualification

Comparing valid ISO calendar strings is different from comparing
localized display text. A readability improvement to date
formatting should not become an accidental change to the
server's predicate.

## Trace capsule

- Entry: `src/backend/validation.ts`
- Boundary: `PATCH /api/tasks/:id`
- Inspection symbol: `dashboard`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Freeze the backend day.
- State the browser timezone.
- Retain null ordering.

## Related canonical records

- [Decision rationale](../adr/015-date-meaning.md).
- [Acceptance ledger](../specifications/task-due-dates/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-unit-tests/SKILL.md).

## Residual boundary

This record identifies differing clock interpretations without
changing either automatically. Resolving a timezone-edge product
expectation requires a current decision rather than an
incidental formatting adjustment.

## Modeled worked cases

### One instant, two calendar days

Take a modeled instant just after midnight UTC when a browser west of UTC is
still on the previous local day. A task due on that previous day can be
overdue under the dashboard's backend UTC comparison while its local row
styling does not yet mark it late. The discrepancy is a boundary assumption,
not invalid date storage.

The current source uses UTC day for dashboard counting and localToday for
row emphasis. Preserve that observation as a compatibility limitation rather
than silently declaring one interpretation universal. Completed tasks are
excluded from overdue counts, and null means no date.

Inspect the injected backend clock and browser date helper separately. A
deterministic test names the instant, browser timezone assumption, due date,
and status. An unqualified Date.now fixture can expire or behave differently
across hosts, making a once-green assertion misleading.

The modeled handoff records both owners and the product question if unified
meaning is requested. It does not add time-of-day scheduling, locale
parsing, reminders, or timezone storage. Calendar validation still rejects
impossible dates before overdue meaning is considered, so a
valid-but-boundary-sensitive date should not be misclassified as a
validation failure.
