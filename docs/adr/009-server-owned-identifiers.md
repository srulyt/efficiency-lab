# ADR 009: Return server-owned identifiers after creation

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-10-23.
Record: architecture decision.

Status: accepted.

## Context

Creation flows need stable identity before reconciling records
across views.

## Selected boundary

Use the identifier returned in the resource envelope and treat
it as opaque.

## Alternatives not selected

### Alternative 1
Browser counters can collide with fixtures.

### Alternative 2
Display names are mutable and may not be unique.

## Consequences

- Fixtures may use task-001 without promising that generation
  scheme for all records.
- Row actions address identifiers rather than positions.

## Decision-specific qualification

The seed's numeric suffix is convenient authored data, not a
generation counter. New project and task identities are
UUID-prefixed, so sequential-ID assumptions do not belong in
creation callers.


## Review dimensions

- Affected domain: Maintain React component boundaries.
- Chronology position: decision 9 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if identity ownership moves outside the backend.
Establish collision, reconciliation, and fixture implications
before replacing returned UUID-prefixed IDs with browser
counters or editable display labels.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-react-components/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
