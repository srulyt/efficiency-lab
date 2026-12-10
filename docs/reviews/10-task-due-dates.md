# Review 10: Date boundaries and deterministic checks

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-03-26.
Record: tabletop review.

## Deliberation 1

The modeled test perspective rejected an overdue example whose expected result
depended on the day the review was read. An explicit clock and a completed-task
contrast made the rule reproducible and separated progress meaning from date age.

## Deliberation 2

The frontend discussion identified implicit timezone conversion as a possible
source of a shifted calendar day. The disposition was to preserve the established
representation, not to choose a new timezone policy or add a scheduler during a
date-field review.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/task-due-dates/acceptance.md).
- [Observation design](../specifications/task-due-dates/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-unit-tests/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### A valid date can still reveal a timezone assumption

The modeled review considers a date-only value near the UTC/local day
boundary. Server validation accepts a real YYYY-MM-DD or null, rejecting
calendar-invalid values through UTC round-trip. Dashboard overdue uses the
backend UTC day, while row styling uses localToday. Those facts describe
separate validity and interpretation boundaries.

A proposed fix that rejects yesterday's date would change the product by
preventing legitimate overdue work. A proposed timestamp conversion could
shift a date-only meaning unnecessarily. The review first records which
observable inconsistency is actually in scope and whether requirements
demand unified timezone interpretation.

Use a fixed instant, a stated browser timezone, unfinished and completed
tasks, and an absent date. The completed task is excluded from overdue
counts even when dated earlier. Null remains absent and sorts last in both
dueDate directions under the accepted ordering policy.

Inspect validation, dashboard comparison, local date helper, and SQL
ordering independently. One happy-path browser date control cannot protect
direct callers or establish aggregate meaning. An API assertion without
controlled time can become fragile later and should not be treated as
durable evidence.

The modeled handoff distinguishes current compatibility limitation from an
implemented defect and gives any proposed policy change back to
product/architecture. It invents no reminders, time-of-day scheduling, or
real timezone incident. Only executed current checks receive pass status;
this case supplies the contrasts and reasoning to interpret them.
