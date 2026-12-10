# ADR 006: Preserve omitted values in partial updates

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-08-28.
Record: architecture decision.

Status: accepted.

## Context

Project and task editors do not always expose every persisted
field.

## Selected boundary

PATCH changes supplied accepted fields and preserves omitted
fields.

## Alternatives not selected

### Alternative 1
Replacement semantics would erase hidden values.

### Alternative 2
Separate endpoints per field would multiply contracts without
demonstrated need.

## Consequences

- Explicit clearing follows each field's declared schema.
- Reject the entire invalid patch rather than committing a valid
  subset.

## Decision-specific qualification

Partial updates still reject the empty object. Preservation of
absent values is not equivalent to accepting an operation that
names no intended change at all.


## Review dimensions

- Affected domain: Preserve strict TypeScript contracts.
- Chronology position: decision 6 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if a current operation truly requires replacement rather
than partial semantics. Define which complete fields the caller
owns before changing omission behavior that protects existing
editors and inline status updates.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-typescript/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
