# Task due dates: summary

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-03.
Record: implemented-feature summary.

## Retained maintenance lesson

Milestone scope: Task due dates; lifecycle remains already implemented.

## Topic-specific analysis

### Summary perspective 1
Due dates introduced a boundary that is deceptively easy to test badly. A test
tied to the real current day can appear green during authoring and fail later
without any source change.

### Summary perspective 2
The historical feature did not choose a universal timezone abstraction for the
application. It required consistency with the existing representation and explicit
assumptions wherever date comparisons are observed.

### Summary perspective 3
The maintenance record connects scheduling to sorting and dashboard interpretation
while keeping those projections separate. A missing date should not become an
arbitrary earliest date merely to simplify a comparator.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
