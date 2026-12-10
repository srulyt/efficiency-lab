# ADR 019: Use disposable integration database state

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-06-04.
Record: architecture decision.

Status: accepted.

## Context

Integration tests must not depend on the developer's current
workspace contents.

## Selected boundary

Use the existing isolated test database harness and close
resources on failure.

## Alternatives not selected

### Alternative 1
Resetting the default application database is destructive.

### Alternative 2
Sharing mutable fixtures across tests creates order dependence.

## Consequences

- npm run db:reset remains an explicit data operation, not a
  test repair loop.
- Stable fixture IDs are scoped to each isolated setup.

## Decision-specific qualification

An unseeded isolated database still initializes its settings
row. That deterministic setup is not leaked user state and
should not be removed to satisfy a mistaken empty-database
assertion.


## Review dimensions

- Affected domain: Exercise real API and persistence boundaries.
- Chronology position: decision 19 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if integration tests require a persistent
multi-connection scenario. Explain isolation and cleanup for
that case rather than replacing disposable fixtures with
uncontrolled personal workspace state.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-integration-tests/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
