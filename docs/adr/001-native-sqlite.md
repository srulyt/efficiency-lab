# ADR 001: Use native SQLite for the workshop workspace

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-06-05.
Record: architecture decision.

Status: accepted.

## Context

A local workshop needs deterministic persistence without a
separate hosted service.

## Selected boundary

Use Node's native node:sqlite behind the backend database
boundary; target Node 24.

## Alternatives not selected

### Alternative 1
A hosted relational service adds credentials and provisioning.

### Alternative 2
An ORM introduces a second mapping layer before the domain
requires it.

## Consequences

- Keep schema initialization, row mapping, and connection
  lifecycle explicit.
- Test databases remain disposable and isolated from personal
  workspace data.

## Decision-specific qualification

The native database choice does not make file lifecycle
implicit. Connection closing, fixture ownership, and startup
failure remain explicit responsibilities even though no separate
database service must be provisioned.


## Review dimensions

- Affected domain: Review SQLite query meaning.
- Chronology position: decision 1 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if a current requirement needs persistence capabilities
that native local SQLite cannot demonstrate, such as a genuinely
shared remote data boundary. Measure that need before choosing a
service or mapping dependency.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-sql-queries/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
