# Task priority editing: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-01.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Do not invent priority values or their rank from alphabetical spelling.

### FD-02
Display semantics may use labels but the wire representation remains stable.

### FD-03
Priority is a task attribute, not a separate project priority system.

## Topic-specific analysis

### Decisions perspective 1
Priority rank belongs to the domain rather than to CSS classes or translated
labels. That avoids different consumers assigning different importance merely
because their presentation vocabulary differs.

### Decisions perspective 2
The allowed values were not duplicated into a second browser-only enumeration. A
second source would allow a control to offer a value that the server correctly
rejects.

### Decisions perspective 3
Automatic changes to status or due date were rejected as unrelated consequences.
Editing importance should not silently change progress or scheduling unless a
current requirement explicitly defines that relationship.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
