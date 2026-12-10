# Task due dates: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-03.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Distinguish a calendar date from a timestamp when the schema does.

### FD-02
Do not derive overdue status solely from a formatted display string.

### FD-03
Keep missing dates separate from invalid dates.

## Topic-specific analysis

### Decisions perspective 1
Calendar meaning was preserved instead of converting every value through an
implicit local timestamp. The chosen rule must still be read from current source,
but accidental timezone conversion is not a valid new product policy.

### Decisions perspective 2
Overdue remained a derived interpretation rather than a separately edited task
status. This avoids disagreement between a task's stored progress state and a
manually maintained overdue flag.

### Decisions perspective 3
Clock-controlled evidence was preferred to assertions that happen to work on the
author's machine today. That decision improves reproducibility without introducing
a background scheduler or date service.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
