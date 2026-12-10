# ADR 002: Separate project identity from the project label

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-06-19.
Record: architecture decision.

Status: accepted.

## Context

Project names are editable, while task relationships must remain
stable.

## Selected boundary

Use stable project identifiers as relationships and names as
display values.

## Alternatives not selected

### Alternative 1
Joining tasks by project label makes renames destructive.

### Alternative 2
Recreating a project for every rename loses a coherent
lifecycle.

## Consequences

- Fixtures use project-001 as an identity example.
- Selectors can refresh labels without changing selected
  relationships.

## Decision-specific qualification

The generated project key may contain a UUID while the seed uses
three digits. Neither format makes the human label a
relationship key, and tests must retain the actual returned
identity.


## Review dimensions

- Affected domain: Name domain concepts consistently.
- Chronology position: decision 2 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if the product explicitly introduces project merging or
identity migration. A label correction alone is insufficient,
because existing task relationships already survive ordinary
rename through stable identifiers.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-naming/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
