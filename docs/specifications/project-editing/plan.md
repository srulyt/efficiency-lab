# Project editing: plan

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-07.
Record: implemented-feature plan.

## Historical sequencing rationale

Boundary under coordination: `PATCH /api/projects/:id`.

## Topic-specific analysis

### Plan perspective 1
The modeled sequence first exercised a rename through the existing PATCH boundary,
then followed the returned object into the project collection, selector, and task
label consumers. That made stale presentation a discoverable consumer issue rather
than an excuse for changing task relationships.

### Plan perspective 2
A partial-patch contrast preceded UI polish: an existing project with a lifecycle
value received only a name field. The desired result preserved every omitted
value. This isolated omission semantics from the separate question of when the
editor closes.

### Plan perspective 3
The scope stayed within current project consumers. A reusable synchronization
service was considered unnecessary because the behavior needed coherent ownership
of one collection, not a new global mechanism for all application state.

## Historical risk inventory

- A task view may cache the old project label.
- A broad update can clear an archival field that the form never exposed.
- An uncontrolled input can display a different project after selection changes.

## Package navigation

- [Specification](specification.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
