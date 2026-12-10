# Task owner editing: plan

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-02.
Record: implemented-feature plan.

## Historical sequencing rationale

Boundary under coordination: `PATCH /api/tasks/:id`.

## Topic-specific analysis

### Plan perspective 1
The modeled delivery first traced owner representation through shared types, the
PATCH validator, row mapping, and display. This avoided creating a new account
abstraction merely because the field's label sounded person-like.

### Plan perspective 2
Two update paths were considered separately: changing the owner and changing
another task field while leaving the owner untouched. The second path is important
because data loss often appears outside the owner control itself.

### Plan perspective 3
The form's blank-input gesture was mapped to Unassigned before feedback was
considered. The modeled plan did not make owner nullable or turn omission into a
clearing operation.

## Historical risk inventory

- A whole-object update can erase owner text after title editing.
- Rendering owner text as markup creates an unnecessary trust boundary.
- A browser autocomplete hint can be mistaken for stored data.

## Package navigation

- [Specification](specification.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
