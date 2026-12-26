# The teob profile — aggregates and projections

> Hand-written. Applies The Outside-In Method V4.14 and adds no rule to it: where this file and the specification
> disagree, the specification governs. Identifiers and behaviour were checked against the public TypeScript edition,
> <https://github.com/teob-cc/teob-ts> at commit `6858216` (2026-12-25). Other editions differ; see *Edition checks*.

Load this when the system will be built on **teob**: an event-sourced runtime in which truth is the journal of an
entity, every change is a command decided against that entity's state, and every read model is a projection of
journals.

teob arrives in a derivation in one of two ways, and they differ in when its words may be used.

- **The organisation already runs it.** Then it is supply, recorded at 01 like any other constraint. The words are
  used from there, and the cards are written from step 03 on.
- **Step 04 chooses it.** Then 01 to 03 stay in the method's words, the choice carries its ratio like any other, and
  the words and the cards are filled in after that choice, from the artifacts 03 already produced.

Either way both arithmetic passes run and the stop rules stand. The profile changes no step. It says which teob word
each method word becomes, and what the derivation writes down in addition: **one card per aggregate, one card per
projection**.

## Words

These go into the vocabulary table. Four of them collide with words the method or the client already uses, and a
shared spelling does not establish a shared meaning.

| Method word | teob word | Scope and distinction |
|---|---|---|
| Truth store | **Journal** of an entity | Append-only events of one entity, in order. It plays the role the method gives a log |
| Derived store | **View document**, kept by a projection | Rebuildable from journals, never written by a command |
| Processor | **Aggregate**, **projection**, **saga** | The aggregate decides, the projection folds, the saga reacts to events by sending commands |
| Ordering key, serialisation point | **Entity** | One instance of an aggregate, addressed by category and entity id. It handles one command at a time, so it is the hot scope of the division at 02 and 04. This holds while one instance of the entity is live: an edition check |
| Write | **Command**, answered by a **reply** | One command handled is a **turn**: decide, persist the events decided, then the effects and the reply. Their order after the persist is an edition check |
| Fact | **Event** | Past tense, immutable, the only thing that changes state |
| Enforcer on the path | The guard in `decide` | `decide(state, command)` is where an E1 or E2 invariant, or the bound of an E3 one, holds or the command is refused |
| Refusal | Reply `Rejected` with a reason | A reply by convention, with no event. Not an error and not an exception |
| Acknowledgement | The reply | It acknowledges what was persisted before it. That a reply follows the persist of its events, on a durable journal, is a protocol the card states per command, and no property of every reply |

The collisions:

- **Entity.** In teob it is one instance of an aggregate. The method's step 01 says *entity outside the boundary* for
  a client or a dependency. In a teob derivation the bare word means the teob one; write *outside entity* for the other.
- **Aggregate.** In teob it is the write-side definition: state, commands, events, `decide` and the fold. A sum or a
  count over many records is a summary, and it lives in a projection.
- **View.** In the method it is what a client class reads, listed at 01. In teob it is also the document a
  projection keeps. One document may serve several client views. Where the two could be confused, write *client view*
  and *view document*.
- **Projection.** In the method it is any derived data. In teob it is the fold that produces a view from events. Every
  teob projection is a method projection; a cache, or an index not fed from events, is a method projection and no teob
  one.

The fold is a pure function of state and event: no clock, no I/O, no failure. The TypeScript edition spells it `apply`
on an aggregate and `evolve` on a projection; another edition may say `evolve` for both. A **snapshot** is the state
saved at an exact journal position. It shortens recovery and is no lifecycle end.

## From step 03 to aggregates

Aggregates are not found by listing nouns. They fall out of two artifacts of step 03.

1. **Every truth data class has an ordering key.** The key is the entity id; the class of entities is the category.
2. **Every invariant at E1 has a scope.** On teob the serialisation point is the entity, so an E1 invariant needs an
   entity as wide as its scope. Invariants with the same scope are candidates for one aggregate; whether they share
   it is decided by the division below, like any co-location.

An invariant whose scope is wider than the entity you would like has three candidates. Choose among them by the
method's rule: the cheapest rung whose worst-case violation the signatories accept.

- **E1: widen the aggregate to the scope, then divide.** Peak commands per second for that scope, over the measured
  throughput of one entity in the edition.
- **E2: escrow.** Smaller aggregates spend slices; the aggregate that owns the total refills them. Only for conserved,
  independently spendable rights, as the method already says.
- **E3 or E4.** The reconciler or the audit is a processor at 06 and the enforcer of the exact figure. A saga alone is
  not E3.

`decide` works from its own state and the command. Data it needs from another entity either comes in the command, and
is then the caller's claim with the caller's staleness, or is fetched by a command to that entity, which is a channel
with its own failure. **An E1 or E2 decision never relies on a view.** At E3 the view's figure is an input, with its
proved bound.

An edition may hand `decide` a context for timers and calls. What `decide` starts through it starts before the persist;
only what the returned effect carries follows the persist. The card records which is which.

## The aggregate card

One per aggregate. It fits on a screen. The fields come from the steps named; snapshot cadence waits for 07 and the
erasure path for 05.

| Field | What goes in | From |
|---|---|---|
| Name · category · entity id | What one instance is, in the client's words | 01, 03 |
| Truth for | The data classes it is the authority for | 03 |
| State | The initial state, and only the fields `decide` needs. What only a reader needs belongs in a view | 03 |
| Commands | Name, payload, and the surface or sender each comes from | 01, 04 |
| Events | Name and payload, past tense, and what each does to the state. The sensitivity class of every field (decided at 03, enforced at 05) | 03 |
| Replies | Per command: the accepting reply, `Rejected(reason)`, the acknowledgement kind, and whether the reply follows the persist | 03 |
| Invariants | Each one's id from the invariant list, its rung, and the guard that enforces it | 03 |
| Cases | The command × state table below | 03 |
| Effects | Commands to other entities, timers, calls outside. For each: started before the persist or after it, and what happens when it fails or is lost | 04, 06 |
| Lifecycle | First event · terminal states · snapshot cadence · retention · erasure | 03, 05, 07 |
| Arithmetic | Peak commands/s on the hottest entity against measured throughput · events per entity per day · events replayed at recovery and the time that takes | 02, 04 |

### The cases

Commands down, states across. **Every cell is filled**: the events and the reply, a refusal with its reason, or
*cannot occur* with the reason it cannot.

| Command | Free | Held, hold `h` | Sold under `h` |
|---|---|---|---|
| `Hold(op)`, an `op` handled before | its recorded reply, no event | its recorded reply, no event | its recorded reply, no event |
| `Hold(op)`, a new `op` | `Held(h, op, caller, until)` · accepted with `h` and `until` | refused: held | refused: sold |
| `Confirm(h')` | refused: no hold | `h' = h`, from its holder, before `until`: `Sold(h)` · accepted · otherwise refused: not this hold, or expired | `h' = h`: accepted, no event · otherwise refused: sold |
| `Expire(h')`, a timer | no event: released before | `h' = h`: `Released(h)` · otherwise no event: a newer hold | no event: confirmed first |

A seat serves as the illustration; take your states and commands from the client's language. Four things are owed in
every table:

- **The same command again.** A retry after an unknown outcome is the normal case. A table can tell a retry from a
  second request only when the command carries an operation id, the event records it, and the state keeps each id
  with its reply for a stated time, longer than every permitted retry. The check comes before the state, as the first
  row shows. The recorded reply says what happened then: a hold granted and since expired is answered as granted,
  with its `until`, and the caller reads the expiry from that.
- **Every timer command in every state.** A timer fires after the state has moved on, and a late one must not undo a
  newer hold.
- **Time that has passed without its timer.** A timer may be late or lost. A guard that depends on a deadline checks
  the deadline itself, as `Confirm` does above. The card names the clock the guard reads and what skew does to it,
  and what wakes an entity whose timer was lost.
- **Every command in every terminal state**, and in the initial state where *exists* is a fact of the domain.

Validation has three stages, each with one place. The cases table holds the second.

1. **Shape**, at the surface, before any turn: malformed, unauthenticated, unauthorised (05), over quota.
2. **Domain**, in `decide`, against the current state: the reply is `Rejected(reason)` and no event is written.
3. **Machinery**, which is no decision at all: a timeout, a failed persist, a lost reply, an effect that fails between
   the persist and the reply. The caller is told *outcome unknown*, never *refused*, and retries with the same command.

The method's caller states are told apart by evidence, not by stage.

- **Refused** needs knowledge that nothing was accepted: an answer given before any turn, or a `Rejected` reply. That a
  refusal writes no event is this profile's convention. Where the domain wants the attempt on record, the event
  records the attempt and changes nothing else.
- **Accepted, pending** needs a durable acceptance point. On teob that is a reply which follows the persist, on a
  journal that is durable. The reply carries the operation id and where to ask for the outcome.
- **Outcome unknown** is everything else, a reply that never came included, whatever the entity did. The caller keeps
  the operation id, retries within a stated budget, and has a place to look the outcome up.

### Acknowledgements

- **Receipt.** A reply that follows the persist of the events it acknowledges, on a durable journal. Neither half is
  automatic: `decide` can reply without persisting, and a journal can be held in memory. The idempotency key the
  method promises needs deduplication of incoming commands: an edition check. Where the edition has none, the
  aggregate carries it itself, as the operation id above.
- **Reservation.** The hold is state of the aggregate that owns the contended resource, written by an event. The reply
  returns the hold's id and expiry, and the commit names the hold. The expiry is a timer command to the same entity;
  both orders of *confirm* and *expire* are in the cases.
- **Completion.** The final state, persisted, in the reply of the same turn. Where the work spans turns, either the
  reply is deferred, which is an edition check and leaves the caller with nothing until it arrives or its deadline
  passes, or the promise is lowered to a Receipt and the client reads the outcome from a view. A deferred reply is a
  Completion only when it is completed after the persist of the final state.

### Reads

- **An authoritative read is a command.** Where a decision or a commit needs the entity's current state and no
  bounded figure will do, the read takes a turn on the entity and answers from the state the journal produced. With
  one live instance of the entity this is the Linearizable read of that entity. It reserves nothing: what must still
  be true at the commit is a hold or a condition on the commit.
- **A query of an entity's state** outside a turn promises only what the edition documents. Do not write Linearizable
  against it.
- **A view document** trails the journal. Class it Eventual unless more is argued for, and state its freshness bound
  apart from the class, as a figure with its provenance.
- **Read-your-writes.** Return the resulting state in the reply: the method's first fix, and the cheapest here.
  Otherwise read through a command, or wait for the view to catch up, where the edition offers that.

## The projection card

One per projection, naming the client views of the step-01 list it serves. Client views that share a key and a
freshness class can share a projection.

| Field | What goes in | From |
|---|---|---|
| Name · serves | The client views and the client classes that read them | 01, 03 |
| Sources | Categories and event types it folds | 03 |
| Key · document | The view id and how an event selects it · the shape of the document and its initial value | 03 |
| May miss | Which events the document can do without: none · all but a summary per key or window · all but the latest state | 03 |
| Fold | The pure step from document and event to document. Per entity the events arrive in order; across entities there is no order, so the fold commutes across entities or carries its own ordering field. What it does with a late event | 06 |
| Consistency · bound | The class and the staleness bound with its provenance · how a reader learns the document's age and completeness: the position folded per source entity, since a document fed by many entities is as fresh as its slowest source · what the reader is handed when the bound is exceeded | 03 |
| Replay | The position folded is kept per source entity, in the same write as the document, so an event delivered again is a no-op. What happens to an event whose fold fails: stop, retry or skip. A skipped event is a gap, and the card names what detects and repairs it | 06 |
| State · recovery | Size of the documents and their positions · time to resume after a restart | 06 |
| Rebuild | From which position · the duration as events over the measured fold rate · what readers are served meanwhile | 06 |
| Lifecycle | Growth · what a retention cut of a source journal does to a rebuild · the erasure path for rows that hold personal data | 03, 05 |

A projection that can miss no event sets a floor under the retention of its sources. Once a journal is cut, a rebuild
is possible only where the edition can start one from a state that stands in for the cut events, and only for a
document that can be computed from that state. Otherwise the cut ends rebuildability and the document becomes an
irreducible input: say so at 03.

## Step 06 on teob

The aggregate is a processor too, and its row is its card. Beside it the processor list has one row per:

- **Projection.** Stateful stream. State is the view documents and their positions; replay is idempotent by the
  position guard.
- **Saga.** Reacts to events by sending commands. Whether a failed step is retried, whether the send waits for the
  target's persist, and what resumes it after a restart are edition checks. Until they are answered its delivery is
  unknown: a command may be lost and may arrive twice. So each command carries a stable operation id derived from the
  event, the target deduplicates on it, and a reconciler finds what never arrived.
- **Reconciler or audit**, for every invariant at E3 or E4: its input, its deadline, and what it does with a violation.
- **Effect after the persist.** Run once after the events it was returned with are persisted, and not replayed at
  recovery; a crash between the two loses it. It may carry only what the promise can live without. What must happen
  needs a mechanism that is proved to retry, with its own row.
- **Timer.** A command scheduled for the same entity. Whether it survives a restart is an edition check.

## Lifecycle

- **Begins** with the first event. Before it an entity is in its initial state; where *exists* is a fact of the
  domain, that state is a column of the cases.
- **Ends in time** with a terminal state, which is a column too.
- **Retention.** A journal grows for as long as the entity lives. The growth per entity is a figure of step 02; where
  it does not fit, state which prefix may be cut and which state stands in for it.
- **Snapshot.** Its cadence follows from the recovery time promised at 07: the worst-case number of events replayed,
  over the measured replay rate. The worst case is an edition check; it can exceed the cadence.
- **Ends in custody.** The method's custodial retirement applies to a journal as to any store: its trigger, its
  deadline and how the deletion is verified.
- **Erasure.** Events are immutable, so personal data in an event needs its path decided at 03 and executed at 05:
  keep it out of the event and reference an erasable store, encrypt it per subject and destroy every usable copy of
  the key, or erase the journal where the edition can. Every view document, snapshot and archive that holds a copy
  is on the erasure inventory, and a rebuild must not resurrect it.

## Edition checks

Editions differ in what they have. Before a promise leans on one of the following, read the edition's documentation or
code and label the answer like any figure: **measured**, **contractual** or **assumed**.

- Whether the journal backend is durable, and what a reply means on each way of sending a command
- What keeps one instance of an entity live across processes, and what a second one can still answer
- Whether the surface checks a precondition before the turn or after it
- The order of effects and reply after the persist, and what the caller is told when an effect fails
- Deduplication of incoming commands by an idempotency key
- Deferred replies
- Sagas: retry after a failed step, a send that waits for the target's persist, resumption after a restart
- Durable calls: to the outside, between entities, and what fires them again after a restart
- Timers that survive a restart, and what wakes an entity that has one
- When a snapshot is taken, and the most events a recovery can replay
- What a projection does with an event whose fold fails
- Erasure of a journal · a retention cut of a journal · a rebuild that starts from a stand-in state
- Waiting for a view to catch up, and on what: a position or a predicate
- What a query of an entity guarantees
- Whether declared invariant predicates are checked by the runtime. In the TypeScript edition they serve tests and
  audits of a journal after the fact, which makes them a candidate E4 mechanism and no enforcer on the path
- The measured figures the arithmetic divides by: commands per second on one entity, replay rate, fold rate
- The spellings: `apply` or `evolve`, the effect names, the projection interface

An absent capability is no blocker. It is a finding: the promise moves to another mechanism, with its own row in the
trace, or it is renegotiated.
