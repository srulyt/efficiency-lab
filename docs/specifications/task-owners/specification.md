# Task owner editing: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-02.
Record: implemented-feature specification.

## User outcome

Edit owner attribution or return it to Unassigned without introducing accounts.

## Journey boundary

Edit the owner field on an existing task and verify preservation through an
unrelated later edit.

## Current compatibility, 2026-12-10

The API owner is a nonempty trimmed string, maximum 100 characters. TaskForm
converts a blank owner draft to Unassigned. API null or empty owner is rejected;
omitting owner in a PATCH preserves it.

There is no user table or account lookup. The seed contains fictional display
labels, and task rendering uses ordinary React text.

Source anchor: `src/frontend/forms.tsx`; backend symbol `patchTaskSchema`.

## Topic-specific analysis

### Specification perspective 1
The owner field records the existing task attribution representation. It does not
establish a real person directory, sign-in identity, membership model, or
permission to view a project.

### Specification perspective 2
An editor distinguishes an untouched owner from a deliberate reset to Unassigned.
The stored owner remains nonempty text; null and empty-string API values are
rejected. Omission in a partial patch preserves the existing attribution.

### Specification perspective 3
Owner content is ordinary user-controlled text where the existing type allows
text. Punctuation or markup-looking characters must not turn it into executable
presentation or an implied account link.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
