# Task creation: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-09.
Record: implemented-feature specification.

## User outcome

Capture a task under a selected project using the established task fields.

## Journey boundary

Open a task form, supply required values, save once, and see the new task
reconciled with the active view.

## Current compatibility, 2026-12-10

TaskForm sends title, description, projectId, status, priority, owner, and
dueDate. createTask checks assignment and inserts the task plus a created activity
inside one synchronous SQLite transaction.

Server defaults are todo, medium, Unassigned, empty description, and null dueDate.
New task identities use task- plus a random UUID, not the next numeric seed
identifier.

Source anchor: `src/frontend/forms.tsx`; backend symbol `createTask`.

## Topic-specific analysis

### Specification perspective 1
A new task joins an existing project grouping through the established relationship
field. The form must not silently substitute whichever project happens to be first
in a refreshed selector when the intended project is invalid or unavailable.

### Specification perspective 2
Creation defaults are part of the current domain contract. This package names no
additional status, priority, or sort value beyond those already declared. A
maintenance edit should read the shared defaults instead of copying assumptions
from an old screenshot.

### Specification perspective 3
Visible insertion depends on the active view. A task may save successfully while
failing a current search or filter. The interface should not falsify collection
membership merely to force every newly created task into the current rows.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
