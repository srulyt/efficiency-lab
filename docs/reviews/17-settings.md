# Review 17: Preference save feedback and state ownership

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-10-29.
Record: tabletop review.

## Deliberation 1

The modeled architecture review distinguished centralizing persisted preferences
from centralizing every React state value. The later decision retained a single
preference owner while superseding the early broad global-state preference.

## Deliberation 2

The interface review challenged immediate success wording after a checkbox
changed. Local responsiveness was not enough to prove durability, so pending and
rejected save meaning remained explicit. No remote synchronization service was
introduced to answer that local concern.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/settings/acceptance.md).
- [Observation design](../specifications/settings/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-loading-states/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### A persisted default is not an active-control command

A hypothetical settings effect copies accepted preferences into Tasks on
every revision. Saving defaultSort is meant to initialize future task views,
but a user may have deliberately chosen another local sort. The effect would
erase that temporary choice after an unrelated task mutation.

Inspect PreferencesForm's draft and raw accepted response, App's
savedSettings, Tasks initialization, and revision consumers. showCompleted
is a boolean at the settings boundary and textual true/false in query
parameters. Coercing nonempty false text with Boolean would create another
distinct bug.

The discriminating journey saves preferences, mounts Tasks, changes a local
control, then refreshes data. It separately rejects a save to show that
draft feedback does not publish unaccepted settings. Sort direction is not
stored, so tests should not expect it to survive remount through an invented
order property.

The modeled review recommends preserving ownership lifetimes rather than
adopting global state for every input. An old global-state ADR is superseded
context, not permission to override current behavior. A compatibility note
about source limits remains distinct from an implementation requirement.

The handoff reports actual API and interaction coverage independently and
returns any defect with its precise trigger. It does not add cross-client
synchronization, saved filters, accounts, or offline persistence. A green
settings read alone cannot establish that the UI's save notice occurred at
the right boundary.
