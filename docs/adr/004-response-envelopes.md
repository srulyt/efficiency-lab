# ADR 004: Use project and task response envelopes

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-07-24.
Record: architecture decision.

Status: accepted.

## Context

Collection and item callers need an explicit distinction without
guessing from array shape.

## Selected boundary

Use {projects}, {project}, {tasks}, and {task} for their
corresponding resource responses.

## Alternatives not selected

### Alternative 1
Top-level arrays would be compact but unlike item shapes.

### Alternative 2
One universal data wrapper would obscure the named resource
boundary.

## Consequences

- Dashboard statistics remain a separately documented raw
  object.
- DELETE task remains bodyless with HTTP 204.

## Decision-specific qualification

The envelope decision has two deliberate exceptions: raw
dashboard and settings projections, and a bodyless task
deletion. Uniform method handling must preserve those exceptions
rather than erase them.


## Review dimensions

- Affected domain: Preserve HTTP endpoint contracts.
- Chronology position: decision 4 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if consumers require an intentionally versioned
representation change. A desire for stylistic symmetry is
insufficient; every affected caller and the explicit
raw/bodyless exceptions would need a coherent compatibility
decision.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-rest-endpoints/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
