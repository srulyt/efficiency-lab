# ADR 017: Bind search text as data

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-04-23.
Record: architecture decision.

Status: accepted.

## Context

Search input contains arbitrary punctuation and should not
become query syntax.

## Selected boundary

Bind data values in SQL and constrain any dynamic identifiers to
supported choices.

## Alternatives not selected

### Alternative 1
Escaping strings by hand duplicates fragile parsing logic.

### Alternative 2
Constructing SQL directly from labels trusts the wrong boundary.

## Consequences

- Quote-like search fixtures remain ordinary data.
- This is not a promise of advanced search syntax.

## Decision-specific qualification

Bound parameters protect query structure; explicit LIKE escaping
additionally treats percent, underscore, and backslash
literally. Those are related but distinct search guarantees.


## Review dimensions

- Affected domain: Review SQLite query meaning.
- Chronology position: decision 17 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if advanced wildcard or search-language semantics are
requested. Such behavior must be explicit because literal
escaping currently protects an ordinary text-query
interpretation rather than an operator language.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-sql-queries/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
