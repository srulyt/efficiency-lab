# Project editing: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-07.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
Editing project-001 retains its identifier.

### AC-02
Tasks linked to project-001 remain linked after a rename.

### AC-03
Untouched fields survive a partial patch.

### AC-04
Invalid names do not partially change other accepted fields.

### AC-05
A failed rename preserves the draft and the previous saved label.

## Fixture discrimination

Public operation: `PATCH /api/projects/:id`.

## Topic-specific analysis

### Acceptance perspective 1
Use project-001 with at least one linked task, then rename it to a visibly
different label. Compare both the relationship identifier and the displayed name.
Matching text alone cannot reveal an accidental reassignment to a newly created
project.

### Acceptance perspective 2
Repeat the observation while a project filter is active. The task subset should
still represent the selected identifier after the label changes. A filter that
silently clears can look harmless if the fixture contains only one project, so
include a contrasting group.

### Acceptance perspective 3
For a failed rename, keep the old saved name visible outside the editor and the
proposed name available inside it. The distinction between draft and saved display
is intentional; forcing both to agree after failure would erase useful evidence.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
