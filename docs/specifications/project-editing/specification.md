# Project editing: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-07.
Record: implemented-feature specification.

## User outcome

Correct a project label without changing the identity of its tasks.

## Journey boundary

Choose an existing project, edit its label, save, and observe the revised label in
project-aware views.

## Current compatibility, 2026-12-10

ProjectForm submits name and description to PATCH /api/projects/:id. updateProject
merges the accepted patch with getProject and writes the lifecycle value from the
merged record.

A rename does not rewrite task projectId. listProjects includes active and
archived records, ordered by createdAt and id.

Source anchor: `src/frontend/forms.tsx`; backend symbol `updateProject`.

## Topic-specific analysis

### Specification perspective 1
A project rename changes the name people read, not the grouping to which tasks
belong. The same task must remain associated with the same project identifier even
when every visible occurrence of the old label has been replaced.

### Specification perspective 2
Editing is a partial update. A label-only editor is not entitled to rebuild
archival state or any other persisted field it does not display. The absence of a
control means no proposed change, not a request to restore a default.

### Specification perspective 3
A project can be selected in a task filter while its label is edited elsewhere.
The intended grouping remains selected by identity. This preservation requirement
is narrower than a promise to synchronize arbitrary unsaved drafts across every
component.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
