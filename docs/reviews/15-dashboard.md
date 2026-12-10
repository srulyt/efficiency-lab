# Review 15: Dashboard shape and aggregate meaning

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-08-27.
Record: tabletop review.

## Deliberation 1

The modeled backend perspective proposed wrapping the projection for consistency,
while the caller review showed that direct fields were the established contract.
The explicit dashboard exception was retained rather than allowing visual symmetry
to break consumption.

## Deliberation 2

The data review required a truth table for count membership and a join contrast
across projects. A plausible total from an all-empty fixture would not expose
multiplication, archived-project exclusion, or a completed task incorrectly
counted as overdue.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/dashboard/acceptance.md).
- [Observation design](../specifications/dashboard/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-sql-queries/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### Explaining every contributor to a small aggregate

The review fixture has an empty project plus three tasks elsewhere: one in
progress, one completed, and one todo with a due date before a fixed backend
UTC day. The completed task also has an earlier date. Expected total is
three, inProgress one, completed one, and overdue one.

That truth table exposes incorrect overdue inclusion and empty-group
counting better than a large opaque snapshot. byProject should preserve the
empty group with zero through COUNT(t.id), and archived groups remain
eligible. The task screen's local search or project filter does not narrow
this global projection.

Inspect the aggregate query, grouped query, raw response shape, and
Dashboard's unavailable-state branch. Returning zeros after a request
failure would fabricate a successful business observation. A recentActivity
failure or missing field should not be hidden by treating the first object
value as the whole projection.

The modeled review asks for exact membership assertions and safe unavailable
feedback. It does not demand percentages, reporting filters, or production
analytics. A tiny fixture supports correctness; it is not capacity evidence,
and query-plan inspection cannot certify visual card readability or keyboard
navigation.

The handoff keeps actual execution separate from this authored expected
table. If current source satisfies the cases, return scoped no finding with
tested boundaries. If not, identify the contributing query or consumer and
smallest repair rather than rewrite the dashboard architecture to compensate
for an unclear assertion.
