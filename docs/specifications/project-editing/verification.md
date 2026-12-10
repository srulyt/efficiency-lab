# Project editing: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-07.
Record: implemented-feature verification.

## Current check design

Trace `updateProject` from `src/frontend/forms.tsx` through `PATCH
/api/projects/:id`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
The API contrast sends only the accepted name field and then reads the project
again. Assert the unchanged identifier and any independently relevant omitted
lifecycle field. Avoid asserting unexposed implementation columns merely to make
the test look thorough.

### Verification perspective 2
The consumer check needs two labels and two project identities. A single-project
fixture can conceal a selector that compares label text or always selects the
first option. Include a task in the contrasting project to make accidental filter
clearing observable.

### Verification perspective 3
A late response scenario concerns selection changes during a save. If current code
allows that interaction, inspect whether the returned project updates its own
record rather than the project now selected. This is a risk-directed check, not an
invented guarantee of concurrent editing.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
