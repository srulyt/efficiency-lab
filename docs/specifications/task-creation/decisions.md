# Task creation: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-09.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Use current shared defaults rather than duplicating magic defaults in several
forms.

### FD-02
Preserve the selected project while correcting another field.

### FD-03
Do not assume successful creation implies visibility under every filter.

## Topic-specific analysis

### Decisions perspective 1
The server-returned task was preferred as the reconciliation source over
reconstructing a successful result from the draft. This keeps defaulting and
normalization at their actual owner rather than creating a parallel browser
interpretation.

### Decisions perspective 2
Invalid project references were not converted to a default project as a
convenience. Silent substitution would create a valid-looking but wrongly grouped
task, a more difficult error to notice than an explicit rejected submission.

### Decisions perspective 3
Filter state remained a view concern rather than being cleared as part of task
persistence. The tradeoff is that success feedback must explain the result without
making visibility the sole indicator that a record was created.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
