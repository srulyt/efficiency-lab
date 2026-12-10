# ADR 022: Describe recent activity without audit claims

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-09-03.
Record: architecture decision.

Status: accepted.

## Context

The recent timeline is useful workshop feedback but has no
enterprise evidence guarantee.

## Selected boundary

Document the existing activity shape and chronology without
promising immutable audit history.

## Alternatives not selected

### Alternative 1
Calling it an audit trail implies unsupported durability and
identity controls.

### Alternative 2
Removing history entirely would discard an implemented feature.

## Consequences

- Do not invent real actors or incidents in examples.
- Check how deletion affects retained presentation before
  changing joins.

## Decision-specific qualification

Only task mutations currently record timeline entries. Project
rename and archival do not, and deletion preserves the
task-title snapshot while nulling the live relationship.


## Review dimensions

- Affected domain: Maintain bounded decision knowledge.
- Chronology position: decision 22 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if the timeline acquires real audit obligations. Define
actor identity, retention, integrity, and access expectations
explicitly rather than upgrading terminology while leaving the
underlying guarantees unchanged.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-documentation-knowledge/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
