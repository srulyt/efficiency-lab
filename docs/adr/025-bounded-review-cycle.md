# ADR 025: Bound the role-based review and remediation cycle

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-11-19.
Record: architecture decision.

Status: accepted.

## Context

Multiple specialist perspectives are useful only when their
evidence and stop conditions are explicit.

## Selected boundary

Use fourteen finite stages, at most two remediation rounds, and
truthful sequential-role fallback.

## Alternatives not selected

### Alternative 1
Recursive delegation can lose responsibility and never converge.

### Alternative 2
A single unstructured pass can miss security or interaction
boundaries.

## Consequences

- Independent code, security, performance, and accessibility
  reviews have bounded scopes.
- Unavailable checks and unresolved findings remain visible in
  the final handback.

## Decision-specific qualification

The repair cap belongs to the whole assignment. Returning a
finding from another perspective or relabeling a pass does not
create another pair of permitted remediation rounds.


## Review dimensions

- Affected domain: Plan a bounded change.
- Chronology position: decision 25 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if the current review protocol demonstrably cannot reach
an actionable bounded handback. Changing the cap requires an
explicit policy decision, not a specialist silently restarting
the same repair cycle.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-implementation-plan/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
