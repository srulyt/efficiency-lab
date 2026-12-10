# Error and recovery states: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-11.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
A malformed JSON body does not mutate data.

### AC-02
A failed save retains draft input.

### AC-03
A failed delete keeps the task visible.

### AC-04
A dashboard failure is not displayed as zero work.

### AC-05
Controls become usable again after rejection.

## Fixture discrimination

Public operation: `Error boundary after /api routes`.

## Topic-specific analysis

### Acceptance perspective 1
Submit malformed JSON through the integration harness and compare persistence
before and after. The request should fail before mutation, regardless of how
polished the frontend feedback is.

### Acceptance perspective 2
Reject a valid-looking edit at a controlled boundary and observe draft retention,
actionable feedback, and restored controls. A visible error alone is insufficient
if the form cannot be used again.

### Acceptance perspective 3
Make dashboard evidence unavailable and ensure the interface does not claim zero
tasks as an established fact. Unavailable information and an empty workspace
require distinct interpretation.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
