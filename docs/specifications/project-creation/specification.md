# Project creation: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-06.
Record: implemented-feature specification.

## User outcome

Create a named grouping before assigning tasks to it.

## Journey boundary

Open the project creation form, enter a name, submit once, and see the returned
project in selectors.

## Current compatibility, 2026-12-10

ProjectForm in src/frontend/forms.tsx sends name and description. apiRoutes
returns HTTP 201 with {project}. FlowDeskDatabase.createProject generates project-
plus a random UUID and sets archived false.

Names are trimmed and limited to 200 characters at the API boundary. The current
project input is more restrictive at 120; description input is limited to 5000
while the server accepts 10000.

Source anchor: `src/frontend/forms.tsx`; backend symbol `createProject`.

## Topic-specific analysis

### Specification perspective 1
The project selector is an organizational entry point, not an account picker. A
project does not carry an implied owner, membership list, permission level, or
billing identity. Creating a useful label establishes a grouping; subsequent task
creation supplies the actual relationship.

### Specification perspective 2
The create form must communicate the difference between a blank workspace and an
unsuccessful request. Before any project exists, the absence of selector choices
is expected. After a rejected submit, an empty selector alone is insufficient
feedback because it hides whether the action was attempted.

### Specification perspective 3
Names are human-readable content. Punctuation, long words, and shared prefixes are
plausible workshop data. Validation should enforce the established name contract
without inventing uniqueness or silently translating labels into identifiers.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
