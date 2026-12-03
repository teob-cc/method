---
kind: "companion"
css: "foreword"
title: "The half of the design that is yours"
stamp: "FOR WHOEVER OWNS THE OUTCOME · V1.0 · 2026-12-03 · COMPANION TO THE OUTSIDE-IN METHOD V4.14"
subtitle: "**You do not have to read an architecture diagram to hold a system design to account.** You supply one envelope, you sign eight commitments, and you read two columns out of three. This page says which they are, shows one table filled in, and says what it costs you. I wrote it for the person who answers for the money and the result — not for the one who builds the thing."
html_title: "The Half of the Design That Is Yours · Outside-In"
meta:
  - "og:type": "website"
  - "og:site_name": "TEOB · The Outside-In Method"
  - "og:title": "The half of the design that is yours"
  - "og:description": "For whoever owns what the system is for: the envelope you supply, the eight commitments you sign, the decisions engineering must not make for you, and one table filled in."
  - "og:url": "https://teob.cc/method/for-product.html"
  - "og:image": "https://teob.cc/method/og.png"
  - "og:image:width": "2400"
  - "og:image:height": "1260"
  - "og:image:alt": "The end of [human-coded] backend — the Outside-In Method: harmoniously melting AI, product and engineering together into a holistic, disciplined method. Below, the three-part contract: the business supplies the operating envelope, both sign the tolerances, engineering owns the graph."
  - "twitter:card": "summary_large_image"
  - "twitter:title": "The half of the design that is yours"
  - "twitter:description": "For whoever owns what the system is for: the envelope you supply, the eight commitments you sign, the decisions engineering must not make for you, and one table filled in."
  - "twitter:image": "https://teob.cc/method/og.png"
---

::: toc
[← The Outside-In Method](index.html) · 01 [What is yours](#yours) · 02 [What is not theirs](#theirs) · 03 [One table](#table) · 04 [At the review](#review) · 05 [What it costs](#cost)
:::

::: mod {#yours tab="01 · YOURS"}
## One envelope to supply, eight commitments to sign

::: lede
The method sorts everything a design produces into three piles: what the business supplies, what both sides sign, and what engineering owns. The first two are on this page. The third — which database, how many machines, how they are wired — is not, and nobody should ask you to judge it.
:::

### The envelope — what this organisation can actually run

Engineering cannot invent these and should not guess them. They arrive from outside the system exactly as a customer's expectations do, and they constrain the design just as hard:

- **What the team can run well at three in the morning** — not what it can spell.
- **Where it may be hosted** — your cloud, your own building, one particular country.
- **What you already pay for.** A contract already signed changes which option is cheapest, and so which one is correct.
- **The cost ceiling, with a unit** — per request, per customer or per month — and beside it the loss lines: what one broken promise costs you, as a refund, a credit, or an hour of paying customers on a degraded service.
- **How many teams there are, and who owns what.**
- **How long this is meant to live** — an experiment, a one-off product, or something expected to become a platform.
- **Who cannot be made to upgrade** — partners, old mobile apps on old phones.
- **What can be bought this quarter, and where the law says the data lives.**
- **Where the computing power comes from**, if there is a model anywhere in the system.

Arriving late is what makes these expensive. A choice that is priced after it was made has already been made.

### The eight commitments — signed by both

| Commitment | What it sounds like |
|---|---|
| **Who the clients are**, and how much each may ask for | “Buyers and venue partners — and the partners send the contracted volume, no more” |
| **What each is promised**, and under which conditions | “99 in 100 under a fifth of a second — on an ordinary day *and* during a sale” |
| **What each still gets on a bad day** | Slower · less · out of date but marked as such · “we will tell you when it is done” · “not available”, said plainly. Never a wrong answer |
| **What must never happen at all** | A count whose target is zero, not small |
| **Who is served first** when there is not enough to go round | “Buyers before partners” |
| **What a request costs**, against the ceiling | “At most twenty cents a booking, all in” |
| **How long data is kept**, and how it is erased on request | “Contact details go when the customer asks” |
| **The service levels you will publish** | The promises above, with a measurement attached |

{cols="42%"}

::: own
Each one is a commitment or a bill. And every one of them can be said without naming a technology — which is precisely what makes it checkable by someone who does not build the thing.
:::
:::

::: mod {#theirs tab="02 · NOT THEIRS"}
## Five decisions engineering must not make for you

::: lede
None of these looks like a business decision when it turns up. Each one arrives dressed as a technical detail — usually late, usually in the middle of something else.
:::

### Who is dropped first

It reads like an implementation detail, and it is a commercial decision in a technical costume: *which customer do we drop first.* Whoever owns the revenue owns that answer, and should give it in daylight rather than have it inferred at three in the morning by whoever is holding the pager.

### What a customer gets on a bad day

The client is the only party who can make that promise, and in the room you are the client's voice. Engineering works out what delivering it costs — it does not get to renegotiate it. Every one of those outcomes has a business price, too: dropping personalisation costs conversion, serving stale inventory costs oversells. The ordering belongs to the people who own the metric.

### Lowering a promise because money got tight

Promises to clients do not move because you got poorer. When the budget and the promises genuinely cannot both be met, that is a finding to bring to you with numbers attached — not a compromise for somebody to absorb quietly.

### Tightening a promise without the bill

Moving “this screen may be sixty seconds out of date” to five seconds is not a technical adjustment. It is a new commitment with a new bill, and the person who pays should hear about it before it ships rather than in the invoice. A change to anything you signed is void until it is signed again.

### Filling in a number nobody gave

Every figure in the design carries one of three labels: *measured*, *contractual* or *assumed*. An assumed figure is allowed — it goes on a risk list, next to the decision that rests on it. A figure with no label is not. If you find a number in the design that you never gave, ask which of the three it is.

::: verdict
**The rule runs the other way as well.** Store families, node counts, the wiring between components: the business half can neither evaluate these nor be usefully asked to, and sending them across the table is how a review becomes theatre. If you are asked to approve a database, you are entitled to answer with a question — *which of my promises does it keep?*
:::
:::

::: mod {#table tab="03 · ONE TABLE"}
## What it looks like filled in

::: lede
A ticket-booking service, taken from the method's worked example. It is a constructed case: the figures illustrate decisions, they are not production measurements. How often each bad day happens, and what it costs, is labelled *assumed* throughout — which is part of the lesson, not an apology for it.
:::

| Client | Promised | On a bad day, they accept | How often · at what cost to them |
|---|---|---|---|
| **Buyers, browsing** | 99 in 100 pages inside [200 ms]{.num}; listings and seat maps at most [60 s]{.num} out of date | A listing that is out of date, stamped with its time | Up to an hour a month · a refresh |
| **Buyers, when a sale opens** | The same | A place in a queue, and they are told so | At every sale · minutes |
| **Buyers, at checkout** | Their own booking, visible at once | “Not available”, said plainly — never a wrong answer | One attempt in a thousand · trying again |
| **Venue partners** | A nightly settlement batch, the contracted volume, minutes out of date | Their batch is dropped first, and lands late | Only while a sale runs · a late batch |

{cols="17% 30% 30%"}

::: p {style="margin-top:12px"}
Under the table sit the envelope — at most [€0.20]{.num} a booking, all in · one team, one rota · a one-off product, not a platform, until a second market says otherwise — and one count that must stay at zero: **seats shown as available and refused at checkout**.
:::

### The count that would not go to zero {style="margin-top:18px"}

In the example's story the service runs for a year, and every measurement stays inside its promise. One number does not: that count sits stubbornly above zero through every sale, while the seat map is never more than a minute old. Nothing is broken. Every component is doing exactly what it was told.

The diagnosis is that sixty seconds was the wrong promise. A fresher map improves what the buyer sees, but no freshness figure closes the gap between seeing a seat and paying for it — it only makes the gap shorter. So the promise moved: the click itself now tries to hold the seat, and the buyer is told at once whether they have it.

What drove that change was not a new feature, not a scaling milestone, and not a technology somebody wanted to try. It was **a count of users who were told something false** — and that count is yours. So is one of the bills that came with the fix: limits on people who hold seats they will not buy are friction for honest buyers at precisely the moment they are least patient. That is a product decision wearing an engineering hat, and it belongs to whoever owns the conversion number.

::: concede
The year is the example's narrative, not a production experiment. The case shows what the method does with a broken promise; it does not show a measured saving.
:::
:::

::: mod {#review tab="04 · AT THE REVIEW"}
## What you are handed, and what to ask

::: lede
One table, at the front of the design document rather than the back. Three columns: the promise, the mechanism that keeps it, and the evidence that would show it kept. The first and the third are yours to sign as well. The middle one is engineering's alone.
:::

You can read three things off that table without any technical vocabulary:

- **A promise with nothing beside it** is a gap nobody designed for.
- **A mechanism with no promise beside it** is something you pay for — a licence, a line in the cloud bill, somebody's on-call weekend — for a reason nobody has recorded. In a system that is already running that is a question to ask, never an instruction to delete.
- **One mechanism named beside several promises** is worth a second look: ask which of them fail when it does. The count alone does not say how serious it is.

### Five questions that need no translator {style="margin-top:18px"}

1. Which of my promises has no mechanism beside it?
2. Which figures are *assumed* — and which decisions rest on them?
3. For each bad-day outcome: what switches it on, and when was it last exercised? A bad-day plan that has never been rehearsed is fiction.
4. Who is dropped first — and is that the order I gave?
5. What does a request cost against the ceiling I set, and which line of the bill is growing fastest?

{style="margin-left:20px"}

::: concede
**Coverage is not verification.** A filled row is a claim that a promise is covered, not proof of it; each row also carries its status — *declared, argued, tested, or violated*. A table with no empty cells is where the review starts, not where it ends.
:::
:::

::: mod {#cost tab="05 · WHAT IT COSTS"}
## What it costs you

::: lede
Time at the start, and one discipline for as long as the system lives.
:::

### The time

The specification's own estimate is that the ten steps, run at full depth for a design document, eat an afternoon. Your part is in three places. The first step, where the clients, their promises and the envelope are written down. The stress pass, which is done together: product and engineering in the same room, listing what the world might do next — no probabilities, nothing too unlikely to say out loud. And the signature on the table. I have no measured figure for your share of the afternoon, and I am not going to invent one.

### The discipline

When something outside changes — a new kind of client, a tighter promise, half the budget — the description is amended, not redone, and most changes touch one row. The price is that an amendment to anything you signed is void until you sign it again, and that it is written down where the original decision lives, with the date and the claim that expired. That is what gives the question from the incident review — *when did we decide that, and who agreed?* — an answer.

### What you are not buying

The method, the book and the two agent skills are published and free. The part that generates an implementation from the description is still being built, and the [landing](index.html#vertical) marks which half is delivered. What exists today is the description and the checks on it.

### Where to go next

- [Who signs which artifact](method.html#disc), in the specification — the three piles in full.
- [The worked example](worked-example.html) — the ticket-booking case, whole. It is written for engineers, but its first table and the re-run can be read from your side.
- If your engineers work with a coding agent, [two skills](index.html#agent) audit a system you already have and hand back the table described above.

::: meta {style="margin-top:14px"}
Every statement about the method on this page was checked against the specification V4.14 and the worked example V1.9. Where this page and the specification disagree, the specification governs.
:::
:::
