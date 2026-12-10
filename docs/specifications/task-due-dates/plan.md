# Task due dates: plan

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-03.
Record: implemented-feature plan.

## Historical sequencing rationale

Boundary under coordination: `PATCH /api/tasks/:id`.

## Topic-specific analysis

### Plan perspective 1
The modeled work began by writing down the current representation and the overdue
boundary in plain language. This exposed assumptions before a date parser or
comparison could silently select a timezone policy.

### Plan perspective 2
A fixed-clock fixture included an old unfinished task, an old completed task, a
boundary-date task, and an undated task. Each record distinguished a different
interpretation rather than inflating the fixture with many equivalent rows.

### Plan perspective 3
Input and display were reviewed after persistence meaning was clear. No recurring
schedule, reminder service, or automatic status transition was added to the date
field.

## Historical risk inventory

- Implicit timezone conversion can move a date to the previous day.
- Sorting missing dates without a policy can appear unstable.
- A test using today's real date can fail for reasons unrelated to the change.

## Package navigation

- [Specification](specification.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
