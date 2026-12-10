# Project creation: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-06.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
A meaningful name creates one project.

### AC-02
Whitespace-only names produce field-level correction rather than an empty label.

### AC-03
A rejected save keeps the typed name available.

### AC-04
A project name containing punctuation renders as plain text.

### AC-05
Repeated button activation while pending must not intentionally issue duplicate
writes.

## Fixture discrimination

Public operation: `POST /api/projects`.

## Topic-specific analysis

### Acceptance perspective 1
A useful contrast begins with project-001 already present and creates a second
differently named project. The acceptance question is whether both identities can
be selected afterward, not whether the new project happens to occupy a particular
array position.

### Acceptance perspective 2
For invalid input, capture the collection before submitting a whitespace-only
label. The correction message and preserved input are UI evidence; an unchanged
collection is separate persistence evidence. Neither observation substitutes for
the other.

### Acceptance perspective 3
For a rejected request, do not immediately submit again through automation. First
establish that the form is usable, its pending state has ended, and the intended
label is still available for an explicit user correction or retry.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
