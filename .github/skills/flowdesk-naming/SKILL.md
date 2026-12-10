---
name: flowdesk-naming
description: "Keep wire values, internal symbols, and user-facing labels distinguishable and searchable."
---

# Name domain concepts consistently

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Project and task fields, status labels, sort options, fixtures,
and test descriptions.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
Use taskId for a relationship that may become null in retained
activity.

### Check 2
Use title for a stored activity snapshot, not an implied live
task lookup.

### Check 3
Keep defaultSort separate from order; only the former is a
persisted preference.

### Check 4
The project archival flag is archived, not a deleted-state
alias.

### Check 5
A human-readable badge label need not match a wire enum's
spelling.

### Check 6
Choose test names that describe a preserved behavior rather than
a particular helper implementation.

## Additional contrasts

### Contrast 1
projectId is a relationship, not a project display name.

### Contrast 2
recentActivity is a timeline concept rather than an audit
guarantee.

## Boundary exercises

### Exercise 1
A function named savePreferences should not suggest that the
task view's order direction is persisted. Name the accepted
fields explicitly when that distinction would otherwise be
hidden by an overly broad settings label.

### Exercise 2
A retained activity title is historical content, not a current
task name lookup. Calling it currentTitle would create a false
expectation after a later edit or deletion, even if the
underlying string type stays unchanged.

## Focused reasoning steps

- Differentiate a derived count from the collection it
  summarizes.
- Choose boolean names that reveal whether they describe
  preference or current visibility.

## Evidence contract

A term map connects UI copy, API field names, shared types, and
fixture examples.

## Scope boundary

Naming review should improve clarity without reformatting
unrelated files.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Default sort is not sort direction

A settings summary says that preferences save the default task ordering. The
actual field defaultSort names a key such as dueDate, while order is a
separate task-query value initialized locally to desc. The phrase ordering
can therefore imply a persisted direction that does not exist.

The naming exercise maps visible labels, shared Sort values, API keys, and
local state without renaming established wire fields. A function called
saveSortConfiguration would be misleading if it also appeared to promise
direction persistence. A more precise description can clarify the existing
behavior without changing transport or adding a settings property.

Inspect PreferencesForm's payload, Settings, Tasks initialization, and
taskQuerySchema. Use a preference save followed by remount, then a temporary
direction change. These observations reveal which choice lasts and which
belongs to the current view. An unsupported order field in the settings
patch should not be accepted to make broad wording come true.

The modeled handoff corrects documentation and naming around the actual
lifetime. It keeps defaultSort stable on the wire and records direction as a
local/query concern. The result is not a new feature or migration; it is a
clearer vocabulary that prevents future tests and product expectations from
conflating two accepted concepts.

### Snapshot title versus current task title

A reviewer proposes renaming an activity property to currentTaskTitle
because the UI shows a task-looking label. The stored activity title is a
snapshot captured when the mutation occurs. Later edits can produce a new
entry with another title, while deletion can leave the old entry with taskId
null.

The alternative names carry different promises. Calling it current would
suggest a live lookup and could encourage joining every entry to tasks,
removing deleted history or rewriting old descriptions. Calling it actorName
would invent an identity dimension that the activity schema does not expose
at all.

Inspect recordActivity, the activity table, the deletion foreign key, and
Dashboard's timeline consumption. A useful example changes a title, then
deletes the task: the sequence should remain readable through its saved
content without treating the null reference as corruption. No actual
historical execution is claimed by this reasoning example.

The modeled naming handoff retains title in the public shape and explains
snapshot meaning in the focused knowledge note. Optional internal names can
become more explicit, but the reviewer does not request a public rename
merely for preference. The important outcome is preserving the semantic
distinction between a historical label and a current relationship.
