# Workflow 04: Frontend development

Synthetic history; past outcomes are modeled, not production
evidence.

Natural-language procedure; not executable automation.

## Entry

Use for existing React interactions, including task forms,
collection controls, project lifecycle presentation, dashboard
feedback, and preferences.

## Topic procedure

### Step 1
Read the owning screen and shared component before editing
markup. App owns page and revision coordination; Tasks owns
local filters and selected editor or confirmation.

### Step 2
Classify server records, persisted preferences, local drafts,
and derived presentation. Do not repair a refresh issue by
globalizing every control or copying filtered rows into another
mutable array.

### Step 3
Preserve serialization distinctions: blank owner becomes
Unassigned, blank date becomes null, and project edits leave
archival unchanged unless that action is explicitly requested.

### Step 4
Follow initial loading, refresh, submit success, rejection, and
obsolete responses. An aborted search should not replace the
current result with an irrelevant failure.

### Step 5
Retain accessible labels and predictable focus through modal,
row, and navigation changes. A visually smaller control still
needs a meaningful name and keyboard reachability.

### Step 6
Exercise the changed journey with relevant filters or sort
active. Use the existing browser capability when available and
record any interaction checks that remain unexecuted.

## Conditional handling

### Branch 1
If a saved task leaves the subset, preserve successful
persistence and current predicates rather than clearing filters
just to make the row reappear.

### Branch 2
If a settings save is accepted, check the next task-view
initialization instead of forcing an already mounted selection
to track defaults continuously.

## Role and methods

- [frontend-engineer](../../.github/agents/frontend-engineer.agent.md).
- [flowdesk-react-components](../../.github/skills/flowdesk-react-components/SKILL.md).
- [flowdesk-react-state](../../.github/skills/flowdesk-react-state/SKILL.md).
- [flowdesk-forms](../../.github/skills/flowdesk-forms/SKILL.md).

## Exit evidence

The accepted interaction changes coherently without altering
unrelated API, draft, filter, or focus behavior.

## Protocol reference

[Stage ownership and final verification](../../AGENTS.md).

## Modeled worked cases

### A saved edit no longer matches the current view

Begin with a task selected under search and in-progress status. The editor
changes the title so it no longer matches search and marks the task
completed. Product meaning permits the row to leave the subset. The frontend
task is to reconcile accepted persistence and understandable feedback
without falsifying filter labels.

Trace selected identity into TaskForm, the full editable payload, request,
onSaved, and revision-driven refetch. Keep local draft lifetime separate
from collection state. The accepted response is useful evidence of saved
data, but the latest query still determines membership; force-inserting the
task would make the rendered subset inaccurate.

On failure, preserve inputs and release busy state. On success, close
through the existing callback and expose feedback. Focus recovery needs an
operable surviving destination if the original row disappears. Do not solve
that accessibility question by clearing all filters or making the status
update silently incomplete.

Use a populated task and one contrasting visible row. Observe keyboard open,
submit, close, and resulting view if the existing browser capability is
available. API evidence separately establishes preservation of unrelated
fields. A compiler pass only establishes type compatibility, not the
journey's focus or timing.

The modeled handoff names the changed component boundary, request shape, and
actual checks. It avoids a new store, copied filtered array, or alternate
mobile editor. Any missing interaction evidence stays visible for the
independent accessibility perspective and final completion decision rather
than being inferred from source intent.

### Making a narrow form recoverable

A second scenario puts long task content and a safe server error into a
constrained viewport. The form must remain scrollable enough to reach cancel
and submit, retain visible focus, and preserve the draft after rejection. A
smaller screenshot obtained by clipping content would not satisfy that
operation.

Inspect the actual modal, fieldset, error placement, and styles.css rules.
Keep the existing field semantics: blank owner becomes Unassigned, blank
date becomes null, and names/descriptions retain current client limits. A
layout change should not quietly broaden API contracts or normalize every
empty field in the same way.

Choose the smallest presentation adjustment supported by observation. Avoid
a separate narrow-screen form with duplicated serialization, because two
submit paths can drift. If a shared component is extracted, retain task
identity and callback ownership so another sorted row cannot inherit its
editor state.

The check sequence covers initial focus, error announcement, scrolling to
the action, corrected resubmission, and successful return. Record viewport
and input method. If enlarged-text or assistive-technology checks are
unavailable, say so; one keyboard path is not a formal accessibility
certification.

The modeled exit is a coherent presentation repair with unchanged
persistence meaning. Independent review can evaluate the diff and relevant
journey rather than a broad redesign. The workflow ends after required
evidence and bounded remediation, not after every unrelated visual
inconsistency in the app has been polished.
