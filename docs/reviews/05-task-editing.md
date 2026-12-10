# Review 05: Partial editing preserves hidden fields

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-10-30.
Record: tabletop review.

## Deliberation 1

The modeled reviewer followed a title-only editor into a broad payload constructor
and asked what happened to values with no visible control. The critical
counterexample was an existing owner and due date, not another empty task. This
shifted the review from form appearance to partial-update meaning.

## Deliberation 2

A separate discussion concerned response reconciliation after row movement. The
architecture perspective required identity-based updates but did not claim
collaborative conflict resolution. The disposition stayed within the local
interaction and preserved uncertainty about unsupported overlapping edits.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/task-editing/acceptance.md).
- [Observation design](../specifications/task-editing/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-typescript/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### A full editor must not redefine partial PATCH

The review receives a form refactor and an author statement that all
editable fields are always sent. That is true of the current modal submit,
but not of the inline status action or direct partial clients. Treating the
statement as an API rule could turn omitted fields into defaults or reject
legitimate one-field operations.

Rediscover both callers, patchTaskSchema, and updateTask's merge. The key
distinction is presence. An explicit accepted value replaces; omission
preserves; null clears dueDate but is not an owner value. Strict unknown-key
and empty-patch rejection remain part of the accepted boundary.

A discriminating fixture starts with a nondefault owner, high priority, a
date, and an identified project. A title-only patch must preserve them. A
full editor save should also preserve the intended entered values, but it
does not prove omission semantics. Those two observations should not be
collapsed into one success claim.

If the proposed helper constructs complete defaults, the modeled finding
identifies actual data-loss risk and the exact caller. It does not request a
database migration or universal draft store. The repair belongs where intent
is changed, with relevant integrated checks after the coherent correction.

The final review packet states what was read and what ran, including any
unavailable form journey. It keeps required correctness separate from
optional code style. Later reviewers receive the same concrete
counterexample rather than a blanket approval inherited from the author's
green selected test or the fictional historical summary.
