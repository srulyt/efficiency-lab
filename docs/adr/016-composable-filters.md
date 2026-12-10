# ADR 016: Compose task filters without mutating tasks

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-04-02.
Record: architecture decision.

Status: accepted.

## Context

Search, status, project, and priority controls need independent
reset behavior.

## Selected boundary

Treat collection conditions as composable read predicates and
keep their state distinct from task fields.

## Alternatives not selected

### Alternative 1
One combined opaque filter string is hard to reset selectively.

### Alternative 2
Persisting filter selections on every task conflates view state
and data.

## Consequences

- Clearing one condition preserves the remaining conditions.
- A row can correctly disappear after an edit changes its
  membership.

## Decision-specific qualification

Selective option clearing differs from the explicit Clear
filters affordance. The latter resets several view conditions,
while an individual selector should not silently act as
reset-all.


## Review dimensions

- Affected domain: Separate preferences, drafts, and server
  state.
- Chronology position: decision 16 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if the product adds a new logical composition mode.
Preserve the existing intersection until that decision specifies
selective clearing, empty results, and interaction with
completed visibility.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-react-state/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
