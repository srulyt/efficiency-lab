# Project archival: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-08.
Record: implemented-feature specification.

## User outcome

Mark a project as archived while preserving its historical task relationships.

## Journey boundary

Apply the existing archival action to a project and inspect the resulting project
and task views.

## Current compatibility, 2026-12-10

Projects in src/frontend/Projects.tsx confirms archival and sends {archived:true}.
checkAssignment rejects assigning a new task to an archived project but permits an
existing task to keep its current archived relationship.

The Projects screen initially shows active projects. The task filter lists
archived projects too; TaskForm permits active projects plus the edited task's
current project.

Source anchor: `src/frontend/Projects.tsx`; backend symbol `checkAssignment`.

## Topic-specific analysis

### Specification perspective 1
Archival describes a project lifecycle state while preserving records. It must not
be used as a euphemism for deleting tasks or severing their project relationship.
Existing tasks remain meaningful even when the project is no longer offered as an
active creation choice.

### Specification perspective 2
Visibility requires discovery of the current rule. A project can be absent from an
active-only selector and still exist in the database, in a task's relationship,
and in historical activity. These are different views of the same identity.

### Specification perspective 3
The archival interaction does not define project restoration, task reassignment,
or permanent deletion. Those are separate product decisions with additional
consequences, not implied reverse or follow-up actions in this package.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
