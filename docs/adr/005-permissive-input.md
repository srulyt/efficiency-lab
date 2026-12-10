# ADR 005: Early tolerance of unknown write fields

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-08-07.
Record: architecture decision.

Status: superseded.

## Context

Early workshop forms changed rapidly and occasionally sent
unused draft properties.

## Selected boundary

The early validator ignored unknown fields while checking
recognized ones.

Superseded by [strict-write-validation](011-strict-write-validation.md).

## Alternatives not selected

### Alternative 1
Rejecting all unknown keys demanded tighter caller coordination.

### Alternative 2
Persisting all supplied keys would expose an uncontrolled
mutation surface.

## Consequences

- Ignored typos made failed intent hard to detect.
- The strict-write-validation decision now rejects unknown write
  keys.

## Decision-specific qualification

Unknown-field tolerance is retained only as historical context.
Current strict Zod objects reject typos, and a maintenance
reader should not revive permissiveness just to accommodate an
outdated example.


## Review dimensions

- Affected domain: Validate JSON at the write boundary.
- Chronology position: decision 5 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Treat new caller compatibility evidence as a reason to assess
the strict successor, not revive this old policy automatically.
The key question is whether unrecognized intent should remain
observable at the boundary.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-json-validation/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
