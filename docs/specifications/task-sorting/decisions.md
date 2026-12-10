# Task sorting: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-07.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Filter membership and display order are separate transformations.

### FD-02
A saved defaultSort initializes preference behavior without inventing extra sort
modes.

### FD-03
Use stable tie behavior only as actually specified.

## Topic-specific analysis

### Decisions perspective 1
Filter membership and ordering stayed as separate transformations because each has
a different observable purpose. This makes selective reset and regression
reasoning easier without prescribing a particular helper organization.

### Decisions perspective 2
Task identity was retained independently of display position. An index is useful
for layout but cannot address a persistence mutation after the collection has been
reordered.

### Decisions perspective 3
defaultSort remained a workspace preference rather than a task property. Copying
it onto records would confuse the view's ordering choice with the domain data
being ordered.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
