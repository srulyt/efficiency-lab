---
name: flowdesk-typescript
description: "Make absence, invalid input, and transport uncertainty explicit without weakening strictness."
---

# Preserve strict TypeScript contracts

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Strict TypeScript at shared declarations, request parsing,
component props, and database mapping.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
Settings.showCompleted is boolean even though its task-query
representation is a string before parsing.

### Check 2
Task.dueDate admits null; Task.owner does not.

### Check 3
The status union and its readable-label record have related but
distinct roles.

### Check 4
A database integer must become an actual boolean in a Project or
Settings result.

### Check 5
request<T> asserts the decoded type; it does not validate JSON
at runtime.

### Check 6
Check public exports after a change rather than hiding a
mismatch with a double assertion.

## Additional contrasts

### Contrast 1
SQLite may represent a boolean differently from the API
contract.

### Contrast 2
A successful fetch can still carry an invalid body shape.

## Boundary exercises

### Exercise 1
A checkbox event supplies checked as a boolean, while a select
event supplies text. Passing both through a generic truthiness
conversion would turn the string false into true and violate the
intended query representation.

### Exercise 2
A partial patch type should not be converted into a complete
Task with default fields before merging. Such a conversion can
turn absent properties into explicit replacements while still
satisfying a convenient local annotation.

## Focused reasoning steps

- Preserve literal unions for task status instead of widening to
  arbitrary strings.
- Map database rows deliberately rather than casting an entire
  result to a domain object.

## Evidence contract

Compiler output and a runtime boundary assertion together cover
what neither can prove alone.

## Scope boundary

Do not introduce a second type source that drifts from
src/shared/types.ts.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Boolean preference versus textual query

Settings.showCompleted is stored and returned as a boolean. Tasks serializes
its local visibility into URLSearchParams, so the HTTP query contains true
or false text before taskQuerySchema transforms it. Treating every input
through Boolean(value) would turn the nonempty string false into true.

The type exercise follows the value across those boundaries rather than
demanding one representation everywhere. PreferencesForm should read a
checkbox's checked property, while a select or query parameter needs
explicit interpretation. The database row mapper separately converts its
integer representation back to a real boolean. These conversions have
different owners.

Evidence includes the shared Settings declaration, PreferencesForm's submit,
Tasks query construction, taskQuerySchema's enum and transform, and
getSettings's row conversion. A test of only the final TypeScript interface
cannot establish runtime parsing. Conversely, weakening the type to boolean

string would hide a boundary mismatch rather than explain it.

The modeled result keeps narrow types at each stage and gives the test role
a false-value contrast. The handoff specifies both accepted query spellings
and rejection of other text without adding a permissive coercion path. A
compiler pass remains useful but does not replace the request assertion that
demonstrates actual false behavior.

### Partial input is not a complete task

A helper accepts PatchTask and wants to pass it to a component expecting
Task. The tempting repair fills every absent property with a default, then
casts the result. That can compile locally while changing omission into
explicit replacement when the same object is later submitted.

Consider a stored task with a high priority, nondefault owner, and date. A
title-only patch should not become medium, Unassigned, and null merely
because the display component asked for complete data. The correct question
is whether the component needs a saved record, a draft model, or only a
smaller set of props.

Inspect the shared Task declaration, inferred patch type, and point where
existing persistence is merged. Preserve the distinction between optional
input properties and nullable dueDate. owner is not nullable. Runtime JSON
also remains unknown until the server validator accepts it; a type assertion
at the fetch boundary cannot manufacture that guarantee.

The modeled handoff asks for an explicit boundary model rather than an any
cast or complete-object fiction. It gives the reviewer a populated
preservation fixture and names the caller that needs narrowing. The decision
avoids adding a second competing domain type while allowing components to
express their actual prop needs.
