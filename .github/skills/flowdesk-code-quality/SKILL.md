---
name: flowdesk-code-quality
description: "Find concrete correctness and maintainability problems in the actual diff and its callers."
---

# Review change quality independently

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Changed code, immediate consumers, shared shapes, and focused
regression tests.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
Follow the actual call chain before evaluating a proposed
abstraction.

### Check 2
Check a one-field status PATCH alongside the full TaskForm
submission path.

### Check 3
Inspect deletion's response helper, not only the backend route.

### Check 4
A task-list revision should not erase independent filter state.

### Check 5
A warning about a hypothetical service is not a demonstrated
defect in this small application.

### Check 6
Describe the trigger and consequence of each finding with enough
source evidence to reproduce its reasoning.

## Additional contrasts

### Contrast 1
A deletion flow can work until a nondefault sort changes row
position.

### Contrast 2
A broad formatting change can obscure the actual behavior edit.

## Boundary exercises

### Exercise 1
A broad refactor that changes naming, layout, and payload
construction together makes a real omission regression harder to
isolate. Review whether each edit supports the accepted behavior
instead of praising change volume.

### Exercise 2
A no-finding review of one route must not become a claim that
every screen is correct. Its value lies in the concrete trace
and relevant caller checks, with remaining boundaries explicitly
outside scope.

## Focused reasoning steps

- Prefer a demonstrated failure scenario over style-only
  speculation.
- Inspect cleanup paths and failure paths as carefully as
  success paths.

## Evidence contract

A finding identifies the affected behavior, triggering
condition, source location, and consequence.

## Scope boundary

The reviewer does not silently implement unrelated cleanup.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### A mechanical payload cleanup that changes intent

A diff described as mechanical replaces field-by-field patch construction
with a complete default object spread. It is shorter, but omitted fields now
become explicit medium priority, Unassigned owner, or null due date. The
code review must assess semantic presence, not the author's label for the
edit.

Independently follow a populated task through a title-only caller and
updateTask's merge. The defect appears only if the caller now supplies
replacement values, so inspecting the database method alone may wrongly
suggest preservation is guaranteed. A full editor and an inline status
handler have different payload responsibilities.

Evidence should name the triggering caller, changed object construction,
affected stored fields, and a focused regression that fails without repair.
Avoid a broad demand to rewrite forms or adopt another state library.
Optional naming advice stays separate from a blocking data-loss consequence.

The modeled finding asks for the smallest payload correction and relevant
rerun. It does not silently implement unrelated cleanup or declare the whole
repository defective. Its handoff is actionable because another role can
reproduce the reasoning from a nondefault fixture and the immediate
boundary, without loading every historical package or trusting a summary
alone.

### A no-finding result with real limits

A review covers a task filter adjustment that changes only query
construction. The reviewer traces the control, URLSearchParams,
taskQuerySchema, listTasks predicates, and returned subset. No concrete
correctness issue is found in that slice, but modal focus and project
creation were never exercised.

A useful no-finding result states that scope rather than giving blanket
approval. The absence of a demonstrated bug is not a proof of all
application behavior, and an attractive diff does not establish performance
or accessibility. Separate perspectives still have their assigned
obligations.

Inspect whether the chosen fixture can distinguish AND from replacement or
OR. Verify that clearing one selector does not invoke reset-all
unintentionally, and note the separate explicit Clear filters affordance. A
test with one task satisfying every condition would be insufficient evidence
even if it passed.

The modeled handoff returns a bounded no-finding receipt with paths,
contrast, and untested boundaries. It does not add speculative style
blockers to appear thorough. This preserves independence and review value
while respecting the small application and finite budget, instead of
expanding a local pass into an unsupported declaration of repository-wide
quality.
