---
kind: "companion"
css: "foreword"
title: "Whose phone rings, and for which promise"
stamp: "FOR WHOEVER CARRIES THE PAGER · V1.0 · 2026-12-03 · COMPANION TO THE OUTSIDE-IN METHOD V4.14"
subtitle: "**A page that cannot name the client it is defending is a ticket.** In this method the operations plan is not written at the end by whoever is left in the room — it is read off promises made at the start. So one page can say which client is being hurt, which promise to them is broken, which rung of the ladder should have been reached by now, and whose phone rings. This is the way in for the person who runs the system."
html_title: "Whose Phone Rings, and for Which Promise · Outside-In"
meta:
  - "og:type": "website"
  - "og:site_name": "TEOB · The Outside-In Method"
  - "og:title": "Whose phone rings, and for which promise"
  - "og:description": "For whoever runs the system: the degradation ladder as a metric, what pages and what does not, rehearsal dates as a deliverable, and one table read from the pager's side."
  - "og:url": "https://teob.cc/method/for-operations.html"
  - "og:image": "https://teob.cc/method/og.png"
  - "og:image:width": "2400"
  - "og:image:height": "1260"
  - "og:image:alt": "The end of [human-coded] backend — the Outside-In Method: harmoniously melting AI, product and engineering together into a holistic, disciplined method. Below, the three-part contract: the business supplies the operating envelope, both sign the tolerances, engineering owns the graph."
  - "twitter:card": "summary_large_image"
  - "twitter:title": "Whose phone rings, and for which promise"
  - "twitter:description": "For whoever runs the system: the degradation ladder as a metric, what pages and what does not, rehearsal dates as a deliverable, and one table read from the pager's side."
  - "twitter:image": "https://teob.cc/method/og.png"
---

::: toc
[← The Outside-In Method](index.html) · 01 [The page](#page) · 02 [The ladder](#ladder) · 03 [What wakes you](#wakes) · 04 [One table](#table) · 05 [Changing it](#change) · 06 [At the review](#review)
:::

::: mod {#page tab="01 · THE PAGE"}
## Three questions at three in the morning

::: lede
Which client is being hurt? Which promise to them is broken? And which rung of the ladder should we be standing on by now? The method puts those three answers on one page — and it gets them there by never inventing operations at the end.
:::

Almost nothing in the operations step is invented in the operations step. Every deliverable is a promotion of something an earlier step already wrote down, which is what makes it checkable:

| Written down earlier | Becomes, in operations |
|---|---|
| Why each client class calls · step 01 | Outcome KPIs |
| Client tolerances · step 01 | SLOs |
| Staleness bounds · step 01 | Projection lag alarms |
| The degradation ladder · step 01 | Rung metrics |
| Every “never wrong” · step 01 | A continuous audit |
| Team topology · step 01 | The ownership map, with pager assignments |
| The cost envelope · step 01 | Spend attribution |
| Expected lifecycle · step 01 | The size of the release machinery |
| The quasi-static data class · step 03 | Configuration release discipline |
| Channel properties · step 04 | Lag and dead-letter metrics |
| Deadline propagation · step 07 | Request tracing |

{cols="46%"}

::: verdict
**If nothing upstream demanded it, it is not an SLO — it is a dashboard.** A metric that cannot name the step that demanded it is measuring what was easy.
:::

### You are an input, not an afterthought {style="margin-top:18px"}

The first step records the supply side next to the demand side, and its first line is yours: what this team can run well at 3 a.m., not what it can spell — skills, on-call depth, the existing fleet. That line constrains the choice of store before any store is chosen. A store nobody can debug under load is a liability priced as an asset.
:::

::: mod {#ladder tab="02 · THE LADDER"}
## The ladder is promised by the client, and proved by you

::: lede
There are six client-visible outcomes, in rising severity: correct but slower · correct but less · stale but complete · pending but signalled · absent but signalled · and wrong, which is never permitted. Each client class says at step 01 which of the five it accepts, how often, and at what cost. The failure step does not write the ladder. It proves each rung can actually be reached.
:::

- **Every rung is reachable on purpose** — a flag, a breaker, a shed rule — and testable. A ladder that has never been exercised is fiction; rehearse it deliberately rather than discovering it during an incident.
- **Every degraded response carries a marker** — a partial flag, an as-of timestamp, a degraded header. Silent degradation is the dangerous kind: a partial export looks exactly like a complete one.
- **The kill switches are the ladder's actuators.** A rung nobody can step onto during an incident was a document, not a mechanism.
- **The shed order is decided in advance**, by whoever owns the revenue. Deciding it in advance is a design act; deciding it at three in the morning is an incident.
- **The mechanics exist to implement the ladder.** If a timeout, breaker or fallback cannot be traced to a rung a client tolerates or an invariant that must hold, it is decoration — and it will be tuned by superstition for the rest of the system's life.
:::

::: mod {#wakes tab="03 · WHAT WAKES YOU"}
## What pages, and what does not

::: lede
The rung is a metric. Not “is it up”, but: which rung is each client class being served right now, and how long has it been there?
:::

| Signal | What it is | Why |
|---|---|---|
| A class moves onto a rung it does **not** tolerate | A page, fast and named | That boundary is the whole point of having ranked them |
| A class moves between rungs it tolerates | A number | One that had better be trending |
| A user-visible symptom, or error-budget burn | A page that names the client class being hurt | Pages never fire on a bare metric |
| A page that cannot name a client class | A ticket | — |
| A “never wrong” count above zero | An alarm at any non-zero, from an audit that does not depend on the system being healthy | Being wrong is not slow, and green dashboards do not detect wrong answers |
| An outcome KPI moves | An investigation, opened by a change-detector | Paging on revenue teaches people to ignore pages |

{cols="34% 34%"}

::: p {style="margin-top:12px"}
Where the ladder is shallow, so is the instrumentation. A class with one acceptable rung and a fast recovery does not earn a dashboard.
:::

::: verdict
**A sustained non-zero on a “never” count is a design finding, not an operational one.** It triggers a diagnosis of the requirement, the observation, the protocol, the implementation and the failure assumptions. It does not go back to the rota as one more thing to tune.
:::
:::

::: mod {#table tab="04 · ONE TABLE"}
## The ticket-booking case, read from the pager's side

::: lede
The method's worked example, first pass. It is a constructed case — the figures illustrate decisions and are not production measurements.
:::

| Promise | Rung when it breaks | What reaches the rung | What shows it |
|---|---|---|---|
| Listings and seat maps never more than [60 s]{.num} stale | Stale, stamped as-of | The projection keeps serving when its processor stops | Projection lag, alarmed at half the bound |
| At an on-sale a buyer gets a queue position, not an error | Pending and signalled | The token bucket at the edge holding each session to [10 rps]{.num}; checkout admitted no faster than the payment processor's [50/s]{.num} | The 10× replay, and the quarterly rehearsal |
| Checkout is never wrong — done, or absent and signalled | Absent and signalled | A typed refusal on the commit-bearing edge | The audit log of holds and releases |
| The partners' nightly batch is shed first and never costs a buyer | Shed | The shed rule on the batch surface | Pages that name the client class being hurt |
| A seat shown as available can be bought — zero tolerance | None: wrong is never permitted | — | The zero-tolerance count: shown available, refused at checkout |

{cols="28% 18% 30%"}

::: p {style="margin-top:12px"}
The booking store has the first on-call. And the example is honest about its own rungs: last exercised, *never yet* — it is a first pass, so all four get their first rehearsal beside the step-10 replay, and one every quarter after that (*assumed*).
:::

### The row that did not hold {style="margin-top:18px"}

In the example's story, twelve months on, the last row's count sits above zero through every on-sale while the seat-map projection stays inside its 60-second bound. Nothing is broken; every component is doing what it was told. **That is the signature of a design that is wrong rather than a system that is failing**, and the error was never in the lag. The trigger for this case had been written in advance, and it sends the count back to the design: the click becomes an atomic hold, and the count becomes the acceptance test for the whole change. Two signals arrive with it — the hold-to-purchase ratio, and the time from a seat changing to the last client seeing it.
:::

::: mod {#change tab="05 · CHANGING IT"}
## Changing it, and carrying it

::: lede
A system that cannot be changed safely was not finished; it was abandoned in a working state.
:::

- **Release.** The procedure names its rollout strategy, the metric that aborts it, the rollback path, and when it was last rehearsed. Name the force, then the strategy: a canary is bought by a graded signal worth waiting for, blue-green by a rollback that has to be instant.
- **Rehearsal dates are part of the deliverable.** A rollback path, a restore, a failover and a containment procedure are assumptions until each has a date attached.
- **Recovery objectives are read off earlier choices.** If you cannot read the recovery point and the recovery time directly off the storage decisions, those decisions are incomplete.
- **Drift.** A sole deployment writer does not prevent it. State the commit-to-live and recovery bounds, and measure divergence beyond those bounds separately from unauthorised mutation.
- **Ownership.** The graph is partitioned into subgraphs, each with one owning team, an on-call rotation, and a runbook for its degradation ladder.
- **The telemetry budget.** Retention and cardinality per signal, priced. Observability is frequently a top-three line on the bill, and the only one that grows with your own instrumentation rather than with traffic.
:::

::: mod {#review tab="06 · AT THE REVIEW"}
## Six questions to bring to a design review

1. Which client class does each page name?
2. For every rung: what reaches it, and when was it last exercised?
3. For every “never wrong”: which audit catches it without relying on the system being healthy?
4. Can I read the recovery point and the recovery time off the storage decisions?
5. Rollback, restore, failover, containment: what is the date on each?
6. Which mechanism do I carry that cites no promise? In a system that is already running, that is reported as *no recorded reason, confirm before removing* — never as *delete this*.

{style="margin-left:20px"}

::: concede
**Uniformity is the tell.** An operations plan that treats every client class alike has read neither of its inputs — it has bought the same insurance for the ledger and the recommendations carousel.
:::

### Where to go next {style="margin-top:18px"}

- [Step 07 · Failure](steps/07-failure.html) and [step 09 · Operations](steps/09-operations.html), in the specification — the rules in full.
- The book's third part, *Keeping the promise*: [When it breaks](book/08-when-it-breaks.html), [Watching it](book/09-watching-it.html) and [Changing it](book/10-changing-it.html) — the same ground, taught rather than specified.
- [The review skill](index.html#agent) runs against a system you already have, and reports the zero-tolerance promises with the audit and evidence status of each.

::: meta {style="margin-top:14px"}
Every statement about the method on this page was checked against the specification V4.14 and the worked example V1.9. Where this page and the specification disagree, the specification governs.
:::
:::
