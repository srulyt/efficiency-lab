# Project creation: plan

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-06.
Record: implemented-feature plan.

## Historical sequencing rationale

Boundary under coordination: `POST /api/projects`.

## Topic-specific analysis

### Plan perspective 1
The modeled first delivery joined the smallest visible loop: an editable name, one
POST, the returned project, and the next selector render. Task editing and
dashboard aggregation were kept outside that slice because neither was needed to
establish creation identity.

### Plan perspective 2
The route and browser agreed on {project} before the selector reconciliation was
added. This ordering made an envelope mismatch visible at the boundary rather than
masking it with a browser-only placeholder object.

### Plan perspective 3
Failure feedback was considered before closing behavior. The form would close only
on accepted persistence, while invalid or unavailable responses would leave the
name draft available. No database reset or hardcoded success record was part of
the modeled delivery.

## Historical risk inventory

- A selector can remain stale after creation if it owns a separate unrefreshed
  collection.
- A server failure can be misrepresented as a successful close of the form.
- An array-index key can attach a prior draft to the new project.

## Package navigation

- [Specification](specification.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
