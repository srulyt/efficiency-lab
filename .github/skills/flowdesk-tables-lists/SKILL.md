---
name: flowdesk-tables-lists
description: "Maintain item identity, meaningful order, and clear collection feedback."
---

# Keep task collections coherent

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Task rows, project selectors, dashboard groupings, and recent
activity entries.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
Task query conditions are constructed with URLSearchParams, not
hand-joined user strings.

### Check 2
The server returns the selected order, so a second browser
comparator can introduce disagreement.

### Check 3
The task table names actions with the task title while targeting
the task identifier.

### Check 4
Project names resolve through a map keyed by projectId.

### Check 5
The empty-result action clears filters; an unfiltered empty
workspace offers task creation.

### Check 6
Inspect a row mutation after sorting because visual position is
not persistence identity.

## Additional contrasts

### Contrast 1
A project label changing should not orphan its task
relationship.

### Contrast 2
A sorted row action must still target its own task identifier.

## Boundary exercises

### Exercise 1
Two tasks can share a title, owner, and project while retaining
separate identities. A list interaction should target the
selected ID, with accessible labels supporting navigation rather
than serving as a database key.

### Exercise 2
A no-match view needs the controls that can broaden it. Removing
the filter toolbar because the collection is empty makes a
correct predicate unusable and can mislead readers into thinking
creation is the only recovery.

## Focused reasoning steps

- Keep an empty-result message distinct from a missing-data
  error.
- Make action labels identify their row for assistive
  technology.

## Evidence contract

A fixture matrix combines duplicate labels, different statuses,
and one changed item.

## Scope boundary

Preserve current product rules for archived project visibility.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### The same title in two different rows

Two seeded-style synthetic tasks have the same title but belong to different
project identities and carry different statuses. A row action selected under
a project filter must still address the chosen task ID after sorting
changes. The title is readable context, not a unique key.

Using array index as a key can preserve editor state on the wrong record
when membership changes. Using title as a lookup can target both or the
first matching record. The current task.id key and record-bound callbacks
avoid those assumptions while accessible action labels remain useful to
people navigating the table.

Inspect the key, handler closure, project-name map, and request path
encoding. A discriminating fixture changes order before invoking edit or
delete and retains the other same-title task afterward. An assertion that
merely sees one fewer row under a filter would not prove correct targeting.

The modeled list handoff keeps domain identity separate from display and
position. It asks browser evidence to use available row context rather than
demand globally unique titles. No pagination or virtualization is
introduced, because the failure concerns semantic targeting in the existing
collection, not an established scale bottleneck.

### Empty intersection with intact recovery

A search matches one task in project A while the chosen priority belongs
only to a task in project B. Each control works in isolation, but their
intersection is empty. The screen should explain no matches and keep the
controls available rather than offer only a new-task action.

The tradeoff is between a clean-looking empty panel and recoverability.
Hiding the toolbar would strand a valid view state. Automatically clearing
conditions would make the displayed labels cease to describe the actual
query. The explicit Clear filters affordance is broader than choosing an
empty option in one selector.

Inspect how filtered is computed, how URLSearchParams includes each
independent condition, and which empty action is rendered. Record the
current sort too: resetFilters leaves sort and direction intact while
restoring visibility from preferences. A generalized reset-everything
assumption would create a different product behavior.

The modeled handoff describes a successful empty read, not an unavailable
endpoint or missing project. It gives acceptance a fixture that
distinguishes AND composition and selective reset. A later saved task may
correctly remain outside this subset, so collection reconciliation must not
force membership just to demonstrate successful persistence.
