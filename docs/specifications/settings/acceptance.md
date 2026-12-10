# Workspace settings: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-10.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
A supported defaultSort persists.

### AC-02
showCompleted remains a boolean rather than a string from a checkbox attribute.

### AC-03
A failed save is not presented as durable persistence.

### AC-04
Temporary draft text is not stored as a workspace preference.

### AC-05
An explicit current filter interacts with showCompleted according to the existing
policy.

## Fixture discrimination

Public operation: `PATCH /api/settings`.

## Topic-specific analysis

### Acceptance perspective 1
Save one supported defaultSort and reinitialize through the existing application
path. The current selection and the persisted default should be observed
separately so their intended precedence remains visible.

### Acceptance perspective 2
Change showCompleted using its checkbox and inspect the outgoing and stored
boolean meaning. String values that merely look truthy must not become accepted
settings by accident.

### Acceptance perspective 3
Reject a save and verify that feedback does not claim durability. If the draft
remains visible, distinguish it from the previously saved preference rather than
forcing a misleading single state.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
