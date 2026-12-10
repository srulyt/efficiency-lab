---
name: flowdesk-understand-feature
description: "Separate the requested product outcome from familiar implementation habits."
---

# Understand an existing feature

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

The current product request, its acceptance criteria, and one
existing project or task interaction.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
Ask which record changes, which view observes it, and which
neighboring state must survive.

### Check 2
Compare an API acceptance claim with a browser acceptance claim
before treating them as one check.

### Check 3
Record whether a missing row means filtered, deleted, archived,
loading, or unavailable.

### Check 4
Keep defaults distinct from explicit selections; they have
different authority and lifetime.

### Check 5
An owner input can look optional while its stored API value
remains a nonempty string.

### Check 6
Scope excludes invented bulk actions and unrequested extensions
to the task domain.

## Additional contrasts

### Contrast 1
A task count and a visible filtered row count can answer
different questions.

### Contrast 2
A settings preference is not a new task field.

## Boundary exercises

### Exercise 1
A request says a saved task vanished. First ask which filters
were active and whether the saved status still belongs in their
intersection; disappearance alone does not distinguish failure
from correct membership.

### Exercise 2
A request says settings did not apply. Establish whether the
user reopened Tasks or expected an already mounted selection to
change; those observations describe different lifetimes and must
not be collapsed into one acceptance statement.

## Focused reasoning steps

- Distinguish required acceptance from a useful but unrequested
  extension.
- Resolve disagreements using the current product requirements
  before historical preferences.

## Evidence contract

A requirement-to-observation table names the action, expected
result, and evidence location.

## Scope boundary

Stop at observable requirements; architecture and scheduling
belong to later roles.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### A completed task that apparently disappeared

A fictional reviewer reports that completing a task made it disappear and
asks for a repair. The starting view has status in_progress and includes
completed work generally. Task A belongs to the selected project, has a high
priority, and matches the current search. Changing only its status makes one
of those conditions false without changing identity.

The analyst separates two interpretations: failure to save versus successful
persistence followed by correct exclusion. Keeping every changed task
visible would make the active status label untrue. Clearing all filters
would also discard unrelated project and search intent. Neither is justified
by the word disappeared alone.

Evidence should include the outgoing one-field status patch, the returned
task identifier, a later neutral collection read, and the original query
parameters. The row's absence is assessed only after establishing its new
persisted status. A dashboard count can corroborate progress meaning but
cannot replace the neutral record observation.

The modeled handoff says that persistence is intact and the remaining
product question concerns feedback after a row leaves its subset. It does
not announce a new filter policy or a deletion defect. Acceptance names the
visible success message and preserved selections, while implementation
choices remain open to the next role.

### What does clear owner actually mean?

A maintenance request says that a user should be able to clear a task owner.
The visible input permits blank text, but the stored Task has a nonempty
owner string. The form already turns an empty draft into Unassigned. A
direct API patch containing null or whitespace is rejected, whereas omitting
owner preserves the old value.

The product exercise distinguishes gesture, transport, and domain outcome.
Making the gesture work does not require making the database field nullable.
Conversely, testing only omission would not show that a deliberate reset to
Unassigned works. A proposed account-removal flow would introduce a
relationship that the application does not possess.

Inspect TaskForm's submit normalization beside taskFields.owner and the
database merge. Start with a clearly fictional nondefault attribution, reset
through the browser path, then separately consider a title-only patch and a
rejected direct null patch. These three contrasts answer different questions
and should not be collapsed into one green scenario.

The modeled requirement ledger adopts return attribution to Unassigned as
the existing meaning of clear. It preserves nonempty API validation and
explicitly excludes user deletion, directory lookup, and assignment
permissions. The handoff tells the planner which distinctions to retain
without prescribing a new component or persistence abstraction.
