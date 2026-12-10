# Review 11: Search punctuation and predicate composition

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-04-30.
Record: tabletop review.

## Deliberation 1

The modeled security perspective separated bound SQL values from search-language
semantics. Parameterization prevents text from becoming SQL structure, but it does
not by itself define whether a wildcard character is literal. That second question
remains a current-contract discovery obligation.

## Deliberation 2

The product perspective also rejected resetting status whenever search changed. A
combined fixture was selected because isolated search examples would not reveal a
handler that discarded another active condition.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/task-search/acceptance.md).
- [Observation design](../specifications/task-search/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-sql-queries/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### A search match must come from a supported field

A synthetic project name contains the phrase cedar, but its task title,
description, and owner do not. Another task contains cedar in owner. The
current search should match the latter, not gain project-name semantics
merely because the former displays that label in the row.

Rediscover the debounced input, query trim, strict task query schema,
escaped LIKE bindings, and AND composition. A browser screenshot with one
matching row cannot reveal which field supplied the match. The fixture
therefore includes distinguishable supported-field and unsupported-label
contrasts.

Literal percent, underscore, and backslash behavior is assessed separately
from SQL structure. Parameter binding protects values from altering syntax;
escaping selects literal substring semantics. A passing quote-only negative
test would not establish wildcard policy, and a wildcard expectation should
not be repaired by concatenating raw SQL.

The modeled review also asks whether an older response can overwrite the
newer phrase. useResource's cleanup and current guard address display
ownership, but actual race observation requires an appropriate harness.
Source intent is not a benchmark or a completed browser test.

The handoff provides scoped correctness, security, and responsiveness
questions without blending their evidence. It does not add fuzzy ranking, a
remote index, full-text syntax, or client-side copied filtering. Any actual
change is justified by the demonstrated path, with relevant integrated
checks and bounded remediation rather than speculative search-platform work.
