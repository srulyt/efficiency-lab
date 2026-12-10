# ADR 003: Early preference for a single global interface state

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-07-03.
Record: architecture decision.

Status: superseded.

## Context

The earliest prototype had few controls and duplicated state
initialization.

## Selected boundary

The early team preferred one global container for interface
selections and drafts.

Superseded by [centralized-preferences](018-centralized-preferences.md).

## Alternatives not selected

### Alternative 1
Independent local state reduced setup but appeared harder to
coordinate.

### Alternative 2
Server-only state could not represent unsaved editor text.

## Consequences

- This decision is historical, not current guidance.
- The later preference-boundary ADR narrows centralization to
  persisted preferences.

## Decision-specific qualification

The superseded record explains an early coordination concern,
not a current mandate. Its successor deliberately separates
persistent preferences from drafts, server records, and purely
local open-control state.


## Review dimensions

- Affected domain: Separate preferences, drafts, and server
  state.
- Chronology position: decision 3 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Use this record only to understand the early coordination
concern. Any future state centralization proposal must be
assessed against the accepted successor and the distinct
lifetimes of drafts, preferences, and server records.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-react-state/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
