# ADR 008: Keep task statuses as a closed domain

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-10-02.
Record: architecture decision.

Status: accepted.

## Context

List filters and summary counts must agree on status meaning.

## Selected boundary

The wire values are todo, in_progress, and completed.

## Alternatives not selected

### Alternative 1
Free-form status text makes aggregates ambiguous.

### Alternative 2
Localized labels as wire values couple transport to
presentation.

## Consequences

- Render human-readable labels separately.
- Reject invalid enum values before persistence.

## Decision-specific qualification

The readable status record changes presentation only. The
validator and SQL checks continue to use the exact closed wire
spellings, keeping copy edits separate from data migrations.


## Review dimensions

- Affected domain: Preserve strict TypeScript contracts.
- Chronology position: decision 8 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if the product adds another progress state. Identify
effects on filters, labels, counts, validation, and fixtures
before broadening a closed union solely to accept an unfamiliar
caller value.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-typescript/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
