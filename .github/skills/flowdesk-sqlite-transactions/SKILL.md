---
name: flowdesk-sqlite-transactions
description: "Ensure logically connected SQLite changes either complete coherently or fail without partial state."
---

# Protect local mutation boundaries

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Database initialization, multi-statement writes where present,
and isolated integration fixtures.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
The connection enables foreign keys and a bounded busy timeout.

### Check 2
File-backed databases use WAL; in-memory tests do not require a
journal file.

### Check 3
Task create, update, and delete pair record changes with
activity under BEGIN IMMEDIATE.

### Check 4
Initialization writes metadata only after schema and seed setup
succeed.

### Check 5
Deletion relies on ON DELETE SET NULL for the activity
reference.

### Check 6
Failure testing belongs on an isolated connection, never a
participant's persistent workspace.

## Additional contrasts

### Contrast 1
A failed test must not leave a shared fixture database locked.

### Contrast 2
A rollback test must not target a developer's personal database.

## Boundary exercises

### Exercise 1
If recording activity fails during a task update, the intended
rollback boundary includes the task mutation. An isolated
failure check should compare both tables rather than assuming a
successful first statement remained harmless.

### Exercise 2
An asynchronous callback inside the synchronous transaction
helper could outlive COMMIT. Review the helper's actual callback
contract before introducing await-shaped control flow into
native synchronous database work.

## Focused reasoning steps

- Define the failure point and the state that must remain
  unchanged.
- Release statements and connections according to the
  repository's existing pattern.

## Evidence contract

Before-and-after assertions show no partial mutation when a
controlled failure is introduced.

## Scope boundary

Never use npm run db:reset as an automatic repair action.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Task update and activity as one unit

A task title update succeeds at its SQL statement, but recording the
accompanying activity is made to fail in an isolated reasoning experiment.
The accepted mutation is logically incomplete if the task changes while its
required activity snapshot does not. The synchronous transaction helper
defines their shared boundary.

createTask, updateTask, and deleteTask use BEGIN IMMEDIATE through the
existing helper. Adding an asynchronous gap inside that callback would risk
committing before later work completes, so a convenient await-shaped
refactor is not merely stylistic. Native DatabaseSync methods already
operate synchronously in this application.

Inspect statement order, exception handling, COMMIT/ROLLBACK, and the
caller's response emission. A controlled rollback test belongs on an
isolated connection and compares both the task and activity state afterward.
It must not target a developer database or use db:reset to repair a failed
assertion.

The modeled handoff retains one persistence unit for each task mutation and
asks for evidence at the failure point. It makes no claim that every read
needs a transaction or that project rename must create activity. Those are
different operations with different accepted responsibilities, not reasons
to wrap all database access indiscriminately.

### Initialization is data ownership too

An isolated database is opened with seeding disabled. It has no project or
task examples, but initialization still creates the schema, metadata marker,
and singleton settings row. A test expecting literally no rows in any table
would misclassify valid startup as leaked user state.

The constructor owns initialization inside a transaction and closes the
connection if setup fails. File-backed paths create their directory and use
WAL; in-memory connections do not need a journal file. The decision to
disable sample data is not a decision to disable the application's required
defaults.

Inspect the initialized marker and settings insert before writing fixture
assertions. Contrast a fresh unseeded connection with reopening an already
initialized file when that scenario is relevant. The latter should not
silently repopulate deleted tasks merely because a test expected the seed to
reappear. Cleanup remains the test owner's responsibility.

The modeled handoff separates schema/default initialization from
sample-content seeding. It preserves the explicit destructive reset path for
authorized data operations and rejects using it as routine integration
setup. The resulting evidence explains which rows are required application
state and which are synthetic examples rather than treating every nonempty
table as contamination.
