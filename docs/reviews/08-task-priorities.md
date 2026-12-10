# Review 08: Priority labels versus domain ordering

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-01-29.
Record: tabletop review.

## Deliberation 1

The modeled performance perspective warned that a fast alphabetic comparator could
still be semantically wrong. The review therefore required a contrast based on the
actual priority rank before any timing claim would matter.

## Deliberation 2

The accessibility discussion did not demand a new badge system. It asked whether
meaning remained available without color and whether the control's accepted values
matched the shared domain. Those are concrete checks that can be resolved without
redesigning every visual token.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/task-priorities/acceptance.md).
- [Observation design](../specifications/task-priorities/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-tables-lists/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### Rank, label, and decoration have separate responsibilities

A proposed priority badge cleanup removes the textual label and leaves three
bars whose height and color vary. The table still looks compact, but the
priority meaning now depends on decoration. At the same time, a sorting
change uses alphabetical order on wire values instead of the server's
explicit rank expression.

These are two different concerns and should produce separate evidence. The
visual representation needs readable meaning and accessible operation; the
query needs accepted enum parsing, domain rank, requested direction, and
deterministic ties. A screenshot cannot establish SQL order, and a sorted
API response cannot establish badge comprehensibility.

Use a small fixture with contrasting priorities and an equal-priority pair.
Retain generated IDs so tie order follows the actual ascending-ID rule
rather than assumed insertion order. Verify that changing priority through
the editor preserves owner, status, date, and project. A default-filled
fixture would hide accidental resets.

The modeled handoff labels the semantic sort defect as correctness and the
text-removal concern as accessibility, without merging them into a vague
quality score. If the current diff preserves both boundaries, return scoped
no finding rather than invent a blocker to justify the review.

No user-defined priorities, urgency algorithm, or cross-project planning
model is introduced. This is a review of the already implemented
low/medium/high field and its consumers. Executed tests, source inspection,
and proposed browser checks remain distinct in the final receipt.
