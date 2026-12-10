# Review 13: Priority filtering without mutation

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-06-25.
Record: tabletop review.

## Deliberation 1

The modeled frontend perspective noticed that a priority editor and priority
filter can share options without sharing event meaning. The review specifically
examined whether a read control could accidentally invoke a task PATCH callback.

## Deliberation 2

The test perspective proposed records that each passed only some selected
conditions. That fixture can distinguish AND-style composition from replacement or
OR behavior, whereas several identical matching tasks would produce reassuring but
weak evidence.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/priority-filter/acceptance.md).
- [Observation design](../specifications/priority-filter/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-integration-tests/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### Clear one selector without erasing unrelated intent

A proposed filter helper calls resetFilters whenever a selector receives its
empty option. Clearing priority would then also remove search, project, and
status choices and restore completed visibility from preferences. That is
broader than the selected gesture even though the explicit Clear filters
action intentionally does those things.

Trace priority's onChange separately from resetFilters and URLSearchParams
construction. The server composes accepted conditions with AND. A task
disappearing after a valid priority change may be correct subset
reconciliation, while loss of unrelated controls would be a frontend
behavior regression.

Use a fixture with one task matching all conditions, one that differs in
priority, and one excluded by project. After clearing priority, only records
satisfying the remaining conditions should appear. Compare retained IDs and
control values so an accidentally unfiltered list cannot pass on count
alone.

The modeled handoff identifies a trigger and user consequence rather than a
preference for a particular helper shape. It leaves local sort/direction
intact under the existing reset policy and does not save temporary filters
to settings. An API-only test can establish intersection but not which
handler the empty option invokes.

Disposition is based on the actual diff and executed scope. If the helper
preserves selective clearing, no blocker is invented. This review supplies a
precise contrast for the already implemented filter, not a challenge
enhancement, saved-view design, or permission model.
