---
name: flowdesk-sql-queries
description: "Keep query predicates and row mapping aligned with the domain rather than string convenience."
---

# Review SQLite query meaning

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Native node:sqlite statements, task/project relationships,
sorting, and dashboard aggregates.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
The search predicate covers title, description, and owner only.

### Check 2
LIKE metacharacters are escaped in addition to binding the
value.

### Check 3
Sort expressions and direction come from closed allowlists.

### Check 4
Project grouping uses COUNT(t.id), preserving zero-task
projects.

### Check 5
Task sort ties use id ascending; activity recency ties use
sequence descending.

### Check 6
Verify each query's actual predicate before attributing a count
difference to caching.

## Additional contrasts

### Contrast 1
A LEFT JOIN can accidentally become an inner join when filtered
in the wrong place.

### Contrast 2
A display label is not a trusted column identifier.

## Boundary exercises

### Exercise 1
A percent sign in a search phrase must be examined as both a
bound data value and a LIKE metacharacter. Parameterization
prevents structural injection but does not by itself establish
literal substring meaning.

### Exercise 2
A left-joined project with no tasks must contribute zero rather
than one to count. COUNT(t.id) expresses that distinction;
COUNT(*) would count the retained project row even without a
task.

## Focused reasoning steps

- Check how NULL values affect filters, comparisons, and
  aggregates.
- Use deterministic tie behavior where the current product
  promises a stable order.

## Evidence contract

A small query truth table states which fixture rows should
appear and why.

## Scope boundary

No hosted database or ORM migration is implied by a local query
change.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Percent means a percent sign

A task title contains a literal percent sign and another contains ordinary
text in the corresponding position. Searching for the percent character
should follow the current literal substring policy, not match every task
through LIKE wildcard interpretation. Binding the parameter alone protects
structure but does not choose that matching rule.

listTasks escapes backslash, percent, and underscore before placing the term
between its own substring wildcards. The search applies to title,
description, and owner, with other supplied conditions joined by AND. A
project label is not an additional search field merely because it appears
beside the row.

Inspect the escaped value construction, ESCAPE clause, parameter bindings,
and caller query trim. A useful fixture contrasts literal punctuation, a
nonmatch, and a record excluded by project or status. Do not claim that a
quote-only test proves wildcard semantics, and do not build a replacement
SQL string by manually concatenating the search text.

The modeled handoff records two separate safeguards: structural binding and
literal metacharacter handling. It supplies expected membership rather than
a vague security approval. No search language, remote index, or relevance
ranking is inferred, and any current execution result must come from the
actual query harness rather than this authored example.

### An empty project is not one task

The dashboard must include a project with no tasks in byProject. A left join
retains that project row, but COUNT(*) would count it as one joined row even
though no task exists. COUNT(t.id) expresses the intended zero while
preserving the group.

The same fixture also includes an archived project with a preserved task.
Applying an active-project filter in the join or WHERE clause could silently
remove that workload, even though the Projects screen defaults to active
cards. Card visibility and global summary meaning are not the same
predicate.

Read the aggregate count query and the byProject query separately. Establish
which records contribute to total, each group, and unfinished overdue work
using an explicit clock. A single all-empty dataset can show numeric zeros
but cannot expose task multiplication or archived-group exclusion. SQL
syntax validity alone says little about these meanings.

The modeled handoff preserves the projection's raw top-level shape and gives
integration tests a small truth table. It does not introduce a reporting
service or claim performance gains from rewriting the join. Query-plan or
timing concerns need their own measured evidence after output correctness is
established.
