# ADR 018: Centralize persisted preferences, not all React state

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-05-14.
Record: architecture decision.

Status: accepted.

## Context

Editor drafts and server responses have different lifetimes from
saved workspace preferences.

## Selected boundary

Centralize defaultSort and showCompleted ownership while keeping
transient drafts local and derived rows derived.

Supersedes [global-state-preference](003-global-state-preference.md).

## Alternatives not selected

### Alternative 1
The early global-state model creates coupling between unrelated
editors.

### Alternative 2
Scattered preference owners can restore conflicting defaults.

## Consequences

- Supersedes global-state-preference.
- No new state library is required by this decision.

## Decision-specific qualification

A saved preference becomes a default for a newly mounted task
view. It is not a continuous command to rewrite every active
local selection whenever the parent accepts settings.


## Review dimensions

- Affected domain: Separate preferences, drafts, and server
  state.
- Chronology position: decision 18 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if preferences must synchronize into an already active
view. Specify which deliberate local choices may be overwritten
before introducing an effect that continuously reapplies
accepted defaults.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-react-state/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
