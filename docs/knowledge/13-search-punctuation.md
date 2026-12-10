# Search punctuation remains ordinary data

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-04-30.
Record: focused maintenance knowledge.

## Working distinction

listTasks escapes backslash, percent, and underscore before
placing a search value between SQL LIKE wildcards. The binding
protects SQL structure; the escaping additionally preserves
literal matching for those characters.

## Source interpretation

Matching covers title, description, and owner, not project name.
A phrase found only in a project label should not be used as
evidence that task search is broken.

## Discriminating evidence

The browser debounces for 250 milliseconds, then useResource
aborts obsolete reads and ignores stale completions.

## Overgeneralization to avoid

A useful search fixture separates a literal percent sign from
arbitrary text. Quote punctuation alone tests parameter safety
but does not establish wildcard behavior.

## Counterexample

A title-only positive fixture cannot establish description and
owner matching. Use separate small contrasts when those
supported fields are relevant rather than assume a single
successful search proves every branch.

## Reproduction boundary

The search trim step means a whitespace-only input sends no
search condition. It should broaden to the remaining predicates,
not become a request to modify records or an invalid task title.

## Change implication

Project names are resolved for display but not included in the
search SQL. A new demand to search project labels requires
product authority and a changed acceptance scope, not a silent
join.

## Additional compatibility qualification

A debounce test should observe the settled query rather than
demand one request per character. Request-count expectations
that ignore the existing timer can misclassify intentional
coalescing as missing search behavior.

## Trace capsule

- Entry: `src/frontend/api.ts`
- Boundary: `GET /api/tasks?search=...`
- Inspection symbol: `listTasks`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Include literal wildcard characters.
- Search a supported field.
- Wait for the debounced value.

## Related canonical records

- [Decision rationale](../adr/017-parameterized-search.md).
- [Acceptance ledger](../specifications/task-search/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-sql-queries/SKILL.md).

## Residual boundary

Literal wildcard handling does not create a full search
language. No relevance ranking, remote index, or project-name
matching is promised by the current title/description/owner
predicate.

## Modeled worked cases

### A backslash is data before it is SQL syntax

A synthetic task description includes a backslash followed by an underscore.
The current search policy is literal substring matching across title,
description, and owner. That combination exercises escape-character handling
as well as wildcard escaping; testing only a percent sign would not expose
every relevant transformation.

listTasks escapes the escape character before escaping wildcard characters,
then binds the resulting value. The database receives a pattern chosen by
the application, not raw user text concatenated into SQL. Structural safety
and matching semantics remain separately explainable safeguards.

Inspect escaping order, ESCAPE usage, and URLSearchParams serialization. In
the browser, wait for the settled debounced term rather than assert against
the first keystroke. Include a task whose project name alone matches to
preserve the supported-field boundary.

The modeled knowledge handoff gives a compact punctuation contrast and says
whether it was executed. It does not invent regular-expression search, fuzzy
ranking, or a new search language. If source already behaves correctly, an
old narrative is corrected rather than rewriting the query to match a
mistaken expectation about wildcard expansion.
