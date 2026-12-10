# Review 14: Order changes preserve action identity

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-07-30.
Record: tabletop review.

## Deliberation 1

The modeled code review followed a row action after reordering instead of stopping
at comparator output. The important failure condition was a correct-looking row
whose event target still used an obsolete position.

## Deliberation 2

The performance discussion then examined input mutation before adding memoization.
Avoiding an unnecessary copy is not an improvement if sorting a shared array
changes another consumer's view. Output meaning and ownership precede duration
comparisons.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/task-sorting/acceptance.md).
- [Observation design](../specifications/task-sorting/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-performance-review/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### Stable order without assuming creation-order UUIDs

A test sorts tasks with equal titles and expects insertion order. The server
actually uses case-insensitive title ordering followed by ID ascending.
Generated IDs are UUID-prefixed, so lexical order need not match creation
sequence. A failing insertion-order assertion can therefore be a test
mistake rather than an application defect.

Inspect the closed sort-expression map, accepted order enum, null handling,
and final tie-breaker. Use actual returned IDs to derive expected ties.
Include titles differing only in case if the case-insensitive rule matters,
and include dated/undated tasks only when dueDate behavior is the concern.

A proposed client-side resort may appear to fix one screenshot while
diverging from the server on nulls or ties. Prefer one ordering owner unless
requirements establish another boundary. API order defaults ascending when
omitted, while Tasks' initial local direction is descending; receipts should
state which caller is under examination.

The modeled review separates unsupported test assumptions from real
comparator defects. It does not weaken assertions to any order or change the
contract to make one fixture pass. A focused deterministic case should fail
if the accepted tie or null policy is removed.

The handoff names the specific key/direction and whether rendering was
observed. It does not add pagination, manual row order, or performance
claims. Stable identity remains separate from visible position, so
edit/delete targeting receives its own contrast when a sorting change
touches action callbacks.
