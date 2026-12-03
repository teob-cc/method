---
kind: "landing"
html_title: "The Outside-In Method — TEOB, The End Of [human-coded] Backend"
meta:
  - "description": "The end of [human-coded] backend: a system design method shared by AI, product and engineering. Four primitives, ten steps, and one rule checked in three directions."
  - "og:title": "The Outside-In Method — TEOB"
  - "og:description": "The end of [human-coded] backend: a system design method shared by AI, product and engineering."
  - "og:url": "https://teob.cc/method"
  - "og:image": "https://teob.cc/method/og.png"
  - "og:image:width": "2400"
  - "og:image:height": "1260"
  - "og:image:alt": "The end of [human-coded] backend — the Outside-In Method: a system design method shared by AI, product and engineering. Below, the three-part contract: the business supplies the operating envelope, both sign the tolerances, engineering owns the graph."
  - "twitter:card": "summary_large_image"
  - "twitter:title": "The Outside-In Method — TEOB"
  - "twitter:description": "The end of [human-coded] backend: a system design method shared by AI, product and engineering."
  - "twitter:image": "https://teob.cc/method/og.png"
icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%230a0b0d'/%3E%3Ctext x='16' y='23' font-family='monospace' font-size='20' fill='%237fd8c4' text-anchor='middle'%3E%CE%BB%3C/text%3E%3C/svg%3E"
---

::: section {.hero#top}
::: grid {aria-hidden="true"}

:::

::: wrap
::: eyebrow
the outside-in method · free & open · content revision V4.14 · landing 2026-12-03
:::

# The end of [*[*human-coded*]*]{.hc} backend

::: h1sub
A system design method shared by AI, product and engineering.
:::

::: lede
When an agent writes the code, the hard part is the description it builds from. Product has to be able to argue with it, engineering has to be able to build from it, and the agent must not have to invent anything to follow it.
:::

<p class="doorlabel" id="enter">Four readers, four ways in</p>
<div class="four doors">
<a class="card" href="for-product.html">
<h3>I own what the system is for</h3>
<p>What you supply, what you sign, and what engineering must not decide for you.</p>
<span class="go">The half that is yours →</span>
</a>
<a class="card" href="worked-example.html">
<h3>I design or review systems</h3>
<p>One design carried through all ten steps, then run again and stress-tested.</p>
<span class="go">The worked example →</span>
</a>
<a class="card" href="for-operations.html">
<h3>I run systems</h3>
<p>Which promise a page defends, which rung should have been reached, who is woken.</p>
<span class="go">Whose phone rings →</span>
</a>
<a class="card" href="#agent">
<h3>I work with a coding agent</h3>
<p>Two skills: one audits what exists, the other derives what does not yet.</p>
<span class="go">Install the skills →</span>
</a>
</div>

::: promise
four primitives · ten steps · two arithmetic passes · one stress pass · one rule, checked in three directions
:::
:::
:::

::: section {#model}
::: wrap
::: eyebrow
the description
:::

## One description, in three parts.

::: sign
<div class="sp">
<span class="who">the business supplies</span>
<p><b>The operating envelope.</b> What this organisation can actually run, what it already pays for, what
        may be bought this quarter, and how long the thing is expected to live.</p>
</div>

<div class="sp both">
<span class="who">— both sign —</span>
<p><b>The tolerances. The degradation ladder. The order load is shed in. The cost per request.</b>
        These four head the contract — the specification lists eight — and neither half of the room can set them alone.</p>
</div>

<div class="sp">
<span class="who">engineering owns</span>
<p><b>The graph and the arithmetic.</b> Which primitives, in what arrangement, and every division that
        justifies them.</p>
</div>
:::

::: signcap
The middle column is written in numbers and outcomes rather than in components, so a product manager can argue with it and an engineer can build from it — and when they disagree, they disagree about the same sentence.
:::

::: body
Product commits to numbers, because the business depends on them. Engineering picks mechanisms, because something has to run. What is usually missing is a document where both sets of facts sit beside each other. A product name is not a term the business side can evaluate. A role with its constraints is a term both sides can hold, and both can then judge whether a given product satisfies it. That is why the model names no technology.
:::
:::
:::

::: section {#vocabulary}
::: wrap
::: eyebrow
the vocabulary
:::

## Four node types, one set of attributes.

::: body
Every architecture is a graph of four kinds of node. Each component declares which kind it is, and each kind owes a different set of answers. Requirements annotate the edges and the surfaces.
:::

::: prims
::: prim
**Surface**<span>Where a client touches the system. Identity originates here; so do the contract, the quota, and which invariants are enforced at this hop rather than deeper in.</span>
:::

::: prim
**Channel**<span>A transfer, with eight answered properties: sync or async, guarantee, ordering key, backpressure, message TTL, schema, far side and departure — plus a latency budget it inherits. The last two are how it fails.</span>
:::

::: prim
**Processor**<span>Derives. Request-time, a stateful stream, a batch or a model — and it must be safe to run twice, with an output that can be rebuilt from something still retained.</span>
:::

::: prim
**Store**<span>A <em>role</em> with constraints, never a product. Truth or derived, with a consistency class and a staleness bound. A product is only one thing sufficient to play it today.</span>
:::
:::

::: body {style="margin-top:32px"}
Three of those four are relabels of structured analysis, 1977 — and the method [says so on the page that introduces them](method.html#prim). The types apply to **roles, not products**: one product can play several roles, each with its own properties and its own owner.
:::

### The same attributes on both sides {style="margin-top:40px;font-size:17px"}

::: body
**A requirement and a mechanism are described with the same attributes**, so they can be put side by side and checked.
:::

::: tw
| Attribute | Stated as a requirement | Declared by a mechanism |
|---|---|---|
| {.mono} freshness | how far out of date a view may be | a derived store with a **staleness bound** and a monitor on it |
| {.mono} ordering | the key within which order must hold | a channel with that **ordering key** |
| {.mono} accuracy | how wrong an answer may be | a processor with a stated **error bound** |
| {.mono} latency | a percentile and a time, per operation | a budget **sliced across the hops** that serve it |
| {.mono} durability | what may be lost when a machine dies | a store's **replication mode** and its data-loss window |
| {.mono} invariant | a condition that must never be violated | an **enforcer** with a stated scope |

{cols="26% 37%"}
:::

::: pull
<span style="color:var(--mint)">Every mechanism cites a requirement</span> — none recorded, and its rationale needs investigation.<br> <span style="color:var(--mint)">Every requirement maps to a mechanism</span> — none, and it is a gap nobody designed for.<br> <span style="color:var(--amber)">Every mechanism is counted</span> — shared obligations prompt a failure-mode review; the count alone does not establish severity.
:::

### Count the promises a box keeps {style="margin-top:40px;font-size:17px"}

::: body
Pick any box on an architecture diagram and count the promises it keeps. The count gives three different findings.
:::

<div class="counter">
<div class="qrow"><span class="qlabel">it keeps …</span></div>
<div class="cols">
<div class="col" data-k="0">
<span class="cnt">no promises</span>
<span class="verdict" data-k="0">No recorded rationale — investigate</span>
<p>Nothing outside the system asked for it. It is still a licence, a deployment pipeline, a line in the
          cloud bill and somebody's on-call weekend, carried for a reason nobody in the room can name.</p>
<p class="foot">In a system that is already running, report this as <em>no recorded reason — confirm
          before removing</em>. Never as <em>delete this</em>.</p>
</div>
<div class="col" data-k="1">
<span class="cnt">one promise</span>
<span class="verdict" data-k="1">Cited — check the protocol and evidence</span>
<p>Something outside the system needs it, and if that need disappeared, so would this. That is the only
          one of the three answers that is simply fine.</p>
</div>
<div class="col" data-k="n">
<span class="cnt">three promises</span>
<span class="verdict" data-k="n">Shared — inspect the failure modes</span>
<p>Three promises name this mechanism. Check which fail under each scenario, and which survive through redundancy or fallback.</p>
</div>
</div>
</div>

::: body
A traceability matrix can show every cell filled while one mechanism carries a third of the system: it asks whether a cell is empty, not how many things are in it. The count is a column count on an artifact you already have.
:::
:::
:::

::: section {#promise}
::: wrap
::: eyebrow
[horizontal]{.h} × [vertical]{.v}
:::

## Two axes: the model, and the stack that realises it.

::: figure
![](./figures/two-axes.svg)

The primitives are the pivot: the same vocabulary serves a product conversation, a storage decision, an on-call rota and a code generator.
:::

::: three
::: card
### Described once {style="color:var(--mint)"}

In terms both halves of the business can argue about, with a number on every promise and a citation under every box.
:::

::: card
### Realised on a curated stack {style="color:var(--amber)"}

Whose components already declare which primitive roles they play, and what each of those roles guarantees.
:::

::: card
### Checked against the same model

The description that specified it is also the acceptance test — read forward, backward, and by column count.
:::
:::

<details class="more">
<summary>The four primitives across the four phases and the stack — the full matrix</summary>

::: tw {role="region" aria-label="Matrix: the four primitives across the four phases of the model and the curated stack" tabindex="0"}
<table class="xm">
<colgroup><col style="width:11%"/><col style="width:17.5%"/><col style="width:18%"/><col style="width:18%"/><col style="width:17%"/><col style="width:18.5%"/></colgroup>
<tr>
<th scope="col">Primitive</th>
<th class="h" scope="col">I · Outside<small>steps 01–02</small></th>
<th class="h" scope="col">II · Shape<small>steps 03–06</small></th>
<th class="h" scope="col">III · Reality<small>steps 07–09</small></th>
<th class="h" scope="col">IV · Proof<small>step 10 · the trace</small></th>
<th class="v" scope="col">Realised on the stack<small>the curated set</small></th>
</tr>
<tr>
<td class="p">Surface<small>the door, not the outsider</small></td>
<td><i class="st">01</i>The outsider is characterised and never drawn inside — only its door is. Each client class gets a quota and its tolerances.</td>
<td><i class="st">04</i>One surface per client class × operation group: a contract, a sync or async response mode, idempotency on writes. <i class="st">05</i>Where authorisation is enforced.</td>
<td><i class="st">07</i>Every degraded rung promised at 01 needs the flag, breaker or shed rule that reaches it — and when it was last exercised.</td>
<td>Every client tolerance must name its mechanism. None, and it is a gap nobody designed for.</td>
<td class="v"><b>wsgrpc</b> <span class="tag t-soon">in the set</span><br/>Edge termination for long-lived connections: identity, quota and the streaming contract land in one place.</td>
</tr>
<tr>
<td class="p">Channel<small>a transfer somebody owns</small></td>
<td><i class="st">01</i>Tolerances, one line each: latency per operation as a percentile, ordering scoped to a key.</td>
<td><i class="st">04</i>Every edge answers its eight properties — sync or async, guarantee, ordering key, backpressure, TTL, schema, far side, departure — and inherits a slice of the caller's latency budget.</td>
<td><i class="st">07</i>A failure spec per edge: what it does when the far side is gone. A guarantee that does not survive a partition reopens the data model.</td>
<td>An ordering promise cites the channel whose ordering key is its scope.</td>
<td class="v"><b>wsgrpc</b> — the transfer behind the door. In the hosting layout, the pull is a channel owing an ordering key.</td>
</tr>
<tr>
<td class="p">Processor<small>derives, safe to run twice</small></td>
<td><i class="st">01</i>Accuracy is a first-class tolerance: how wrong an answer may be before it stops being one.</td>
<td><i class="st">06</i>A processor list: kind, input, output, state, recovery time, replay behaviour, rebuild duration.</td>
<td><i class="st">08</i>What exactly ships: one identified artifact per runnable unit, and where each one runs.</td>
<td>An accuracy tolerance maps to a processor with a stated error bound. One that cites nothing is furniture.</td>
<td class="v"><b>teob-ts</b> <span class="tag t-live">public</span><br/>Every behaviour is a processor, replayable by construction — the rebuild path the model demands.</td>
</tr>
<tr>
<td class="p">Store<small>a role, never a product</small></td>
<td><i class="st">01</i>Every view a client reads, with a freshness bound. <i class="st">02</i>How much data accumulates.</td>
<td><i class="st">03</i>Truth or projection, with a consistency class. <i class="st">04</i>A store chosen for the access pattern, with a reason and a sizing table.</td>
<td><i class="st">07</i>Stated recovery objectives. <i class="st">08</i>A placement map: which data classes may live in each region.</td>
<td>A durability promise maps to a replication mode — and a store keeping several promises shows in the count.</td>
<td class="v"><b>teob-ts</b> — the log is the truth store; each projection is a derived store with a stated staleness bound.</td>
</tr>
<tr class="lay">
<td class="p">Runtime layout<small>not a fifth primitive</small></td>
<td colspan="2" style="color:var(--faint)">No technology is named until the demand arithmetic has been divided.</td>
<td><i class="st">08</i>One sentence on runtime, the environment list, the placement map. <i class="st">09</i>A release procedure with its rollout strategy and abort metric.</td>
<td>Drift is divergence beyond the commit-to-live and recovery bounds, measured separately from unauthorised mutation.</td>
<td class="v"><b>curated hosting</b> <span class="tag t-live">public</span><br/>K3s / Helm: placement, rollout, desired state and drift, decomposed into the same four primitives.</td>
</tr>
</table>
:::

::: xmcap
Rows are the four primitives, where the two axes cross. [Mint columns]{.h} are the horizontal axis — what the model asks of each role, phase by phase, without naming a technology. The [amber column]{.v} is the vertical axis — the component in the curated set that plays the role. The Proof column is where the running system is checked back against the model.
:::

</details>
:::
:::

::: section {#horizontal}
::: wrap
::: eyebrow
[horizontal]{.h} · the model
:::

## The model: ten steps in four phases.

::: body
It covers any system that holds state and answers to somebody; the primitives describe roles, not a genre of system. The ten steps organise the decision record. Discovery may iterate; the final record shows how client promises, retained inputs and arithmetic support each mechanism, together with its evidence and unresolved obligations.
:::

::: phases
::: phase
::: plabel
I · Outside
:::

1. *01*Outside
2. *02*Load
:::

::: phase
::: plabel
II · Shape
:::

1. *03*Data
2. *04*Storage & transport
3. *05*Trust
4. *06*Derivation
:::

::: phase
::: plabel
III · Reality
:::

1. *07*Failure
2. *08*Runtime & placement
3. *09*Operations
:::

::: phase
::: plabel
IV · Proof
:::

1. *10*Trace
:::
:::

### Four areas beyond the runtime picture {style="margin-top:40px;font-size:17px"}

::: body
Most system-design material stops at boxes, arrows and a datastore. The method derives four more areas from the same outside.
:::

<ul class="ticks">
<li><strong>Observability</strong> — proportioned to consequence, not to what was easy to emit. An SLO is
      a client tolerance with a measurement attached, and some promises have no acceptable failure rate at all.</li>
<li><strong>Operations</strong> — hosting posture, contracts already signed, who is genuinely awake at
      three in the morning, and the cost envelope. Cost shapes a store as firmly as data volume does.</li>
<li><strong>Delivery</strong> — source access and coordination determine repository layout. Deployed consumers and retained messages determine compatibility and deprecation windows. A shared commit does not make deployment atomic.</li>
<li><strong>Codebase lifecycle</strong> — spike, one-off product, prototype becoming a platform, platform.
      It shapes repo topology and runtime granularity before a line is written.</li>
</ul>

### The stress pass {style="margin-top:40px;font-size:17px"}

::: body
Elicitation can miss a need nobody thought to state. So at steps 01, 07 and 10 product and engineering list surprises together — no probabilities, nothing too unlikely to say out loud — and watch what the design does with each one. The ones it does not absorb become **new requirements, findings, or options recorded for later**.
:::
:::
:::

::: section {#vertical}
::: wrap
::: eyebrow
[vertical]{.v} · the stack
:::

## The stack: components typed by the same four roles.

::: body
The model names no technology, which is what makes it shareable. To build from it there is a second axis: for **a curated set of components and runtime layouts**, each component is labelled with the primitive roles it plays and carries the properties each role must declare.
:::

::: tw
| Primitive roles | Component | {.mono} lang | What it supplies to the model |
|---|---|---|---|
| **Surface** + its channel | **wsgrpc** <span class="tag t-soon">in the set</span> | {.mono} Rust | Edge termination for long-lived client connections. Occupies the door in the boundary and the transfer behind it, so identity, quota and the streaming contract land in one place |
| **Processor** + **store** | [**teob-ts**](https://github.com/teob-cc/teob-ts) <span class="tag t-live">public</span> | {.mono} TypeScript | Event-sourced behaviours. The log is the truth store, each projection is a derived store with a stated staleness bound, and every behaviour is a processor that is replayable by construction — which is the rebuild path the model demands, rather than one bolted on |
| **Runtime layout** | [**curated hosting**](https://github.com/teob-cc/infra-skills) <span class="tag t-live">public</span> | {.mono} K3s / Helm | Placement, rollout strategy, desired state and drift — decomposed into the same primitives rather than adopted wholesale, so drift is divergence beyond the commit-to-live and recovery bounds, measured separately from unauthorised mutation, and the pull is a channel owing an ordering key |

{cols="24% 26% 12%"}
:::

::: body
The set is small on purpose. An implementation can only be checked against a model where somebody has written down what each component guarantees, and a component enters the set when that is done.
:::

### What this gives a code generator {style="margin-top:40px;font-size:17px"}

::: body
Every mechanism is typed and every figure is quantified, so the description is a specification, and the traceability map states what must be true. Generated work can be *checked* rather than trusted.
:::

<ul class="ticks v">
<li><strong>The model constrains the generation.</strong> An agent implementing against typed roles with
      quantified bounds has far less room to invent than one implementing against a prose ticket.</li>
<li><strong>The model grades the result.</strong> Every mechanism it produced must cite a requirement, every
      requirement must map to a mechanism, and no mechanism may quietly carry three. Those three checks are mechanical.</li>
<li><strong>Provenance survives the machine.</strong> Every figure carries <em>measured</em>, <em>contractual</em>
      or <em>assumed</em>, and an invented number is a finding — which is exactly the failure mode a fluent
      generator has.</li>
</ul>

::: body
**Status.** The horizontal axis is complete and published: the method, the book, eight derivations, and two agent skills that run against a system you already have. On the vertical axis, <span class="mono" style="color:var(--dim)">teob-ts</span> and the hosting layer are public today; the rest of the set and the generation path are being built.
:::
:::
:::

::: section {#examples}
::: wrap
::: eyebrow
examples
:::

## Examples.

::: body
The sections above state the method without cases. The cases are here, and in the worked examples at the end of this section.
:::

### A design, said two ways {style="margin-top:40px;font-size:17px"}

::: two
::: card {.q}
### What only one half can weigh

“We'll use a log for ingestion, a key-value store for reads, a cache in front, split into services.” Technologies appear before any number exists. Nobody on the funding side of the table can tell whether it is right, so nobody argues.
:::

::: card {.q}
### What both halves can weigh

“Partner clients burst [50×]{.num} nightly and tolerate minutes of staleness; end users need [p99 100 ms]{.num} and must see their own orders immediately. So: two client classes, two paths, one truth store, one derived view, and a queue that exists to absorb the burst — remove the burst and the queue goes with it.”
:::
:::

### The six attributes, filled in {style="margin-top:40px;font-size:17px"}

::: tw
| Attribute | What the business says | What the mechanism declares |
|---|---|---|
| {.mono} freshness | “this screen may be **60 s** out of date” | a derived store with a **staleness bound** and a monitor on it |
| {.mono} ordering | “never out of order **within one account**” | a channel whose **ordering key** is the account id |
| {.mono} accuracy | “this count may drift **±2%**” | a processor with a stated **error bound** inside it |
| {.mono} latency | “**99 in 100** under a fifth of a second” | a budget **sliced across the hops** that serve it |
| {.mono} durability | “we lose **nothing** if a machine dies” | a store's **replication mode** and its data-loss window |
| {.mono} invariant | “a campaign **never** spends past its daily budget, even at peak” | a budget held in **escrowed slices**: it may stop one slice short, never run over |

{cols="26% 37%"}
:::

### One product, several roles {style="margin-top:40px;font-size:17px"}

::: body
One Kafka is a producer channel, a store with a retention window, and one consumer channel per reader: three primitives, three sets of properties, three owners — one broker. In the same way “Postgres” is an answer, and “a store that holds these entities, survives this failure, and is read this many times a second” is the role it is asked to play.
:::

### The stress pass, run on ticket booking {style="margin-top:40px;font-size:17px"}

::: body
Elicitation can miss a workflow such as refunds after a show is cancelled.
:::

::: body
LLM reviews of the constructed ticket-booking case found missing reversal and hold-abuse paths. Prompt contamination limited the earlier runs; an isolated run missed the registered seat-map diagnosis. The [evidence note](evidence/stress-demonstration.html) records these limits. This demonstrates useful review findings, not exclusive discovery or a measured year saved.
:::

### Worked in full {style="margin-top:40px;font-size:17px"}

<ul class="ticks">
<li><strong><a href="worked-example.html">Ticket booking</a></strong> — through all ten steps, run again when a
      business count refuses to stay at zero, then stress-tested and amended once more.</li>
<li><strong><a href="book/B-a-read-heavy-feed.html">A read-heavy feed</a></strong> and
      <strong><a href="book/C-an-internal-service.html">an internal service</a></strong> — the book's two other
      systems worked end to end.</li>
<li><strong><a href="derivations/index.html">Eight derivations</a></strong> — each device of the method illustrated
      on selected systems, with its assumptions and source-verification limits.</li>
</ul>
:::
:::

::: section {#heritage}
::: wrap
::: eyebrow
sources
:::

## Where it comes from.

::: body
Little of this is new. Three of the four primitives are structured analysis relabelled. Bidirectional traceability, and the rule that an unparented requirement is either a flaw in the trace or gold plating, belong to systems engineering. The deletion test has a parent in TRIZ trimming, and the traceability matrix has one in quality function deployment, 1972. The [foreword](foreword.html) names fifteen debts and grades the method's own devices against them.
:::

::: body
The [naming discipline](method.html#naming) carries scoped meanings from client language into APIs, components and their change history. It adapts [ANSI/NISO Z39.19-2005 (R2010), *Guidelines for the Construction, Format, and Management of Monolingual Controlled Vocabularies*](https://www.niso.org/publications/ansiniso-z3919-2005-r2010), while preserving behavioural distinctions that a search vocabulary may group together.
:::

::: heritage
<span>Jackson <i>1995</i></span><span>Gane &amp; Sarson <i>1977</i></span><span>DeMarco <i>1978</i></span> <span>QFD <i>1972</i></span><span>TRIZ <i>trimming</i></span><span>NASA systems engineering</span> <span>Kessler &amp; Sweitzer <i>2007</i></span><span>Evans <i>2003</i></span> <span>Fowler <i>published interface, 2003</i></span><span>Robinson <i>2006</i></span> <span>Nygard <i>2018</i></span><span>Sato <i>2014</i></span><span>Hodgson <i>2016</i></span> <span>Johnson, via Fowler</span>
:::

::: body {style="margin-top:26px"}
Every claim about a source on these pages was checked against the source before it was written. False claims were found that way and corrected, and four attributions commonly given to Fowler were returned to the people who made them.
:::
:::
:::

::: section {#agent}
::: wrap
::: eyebrow
the skills
:::

## Two agent skills.

::: body
They carry the whole derivation and run against **any** codebase, design document or diagram you put in front of them.
:::

::: code
<pre><span class="c"># add the marketplace, once</span>
<span class="k">/plugin marketplace add</span> teob-cc/method
<span class="c"># install the method</span>
<span class="k">/plugin install</span> outside-in@method
<span class="c"># then, in any repository</span>
<span class="k">/outside-in:review</span>     <span class="c">— audit what exists</span>
<span class="k">/outside-in:derive</span>     <span class="c">— derive what doesn't yet</span></pre>
:::

::: xmcap
Existing installs from teob-cc/teob-method keep working and update from there.
:::

::: two
::: card {.q}
### /outside-in:review {style="color:var(--mint)"}

Recovers what is outside the boundary, types every component, runs the deletion test, then reads the traceability map three ways — uncited mechanisms, unmapped requirements, and mechanisms carrying more than one promise — and, where time permits, stress-tests the design for the needs nobody thought to state. The output is a table you can take to a review, not an essay.
:::

::: card {.q}
### /outside-in:derive {style="color:var(--mint)"}

Runs the ten steps forward, refusing to name a technology until the demand arithmetic binds. Produces the artifacts in order — client classes, tolerances, the degradation ladder, data classes, the topology, the failure spec, the operations plan and the trace.
:::
:::

::: body
Both refuse quietly-invented numbers. Every figure they emit carries its provenance, and anything assumed lands in a risk register instead of a slide. In a running system an uncited mechanism is reported as *“no recorded reason — confirm before removing”*, never as *delete this*.
:::
:::
:::

::: section {#read}
<div class="wrap">
<p class="eyebrow">read</p>
<h2>Reading.</h2>
<a class="card" href="book/index.html" style="margin-top:34px;border-color:rgba(127,216,196,.3)">
<h3 style="font-size:19px;color:var(--ink)">Systems, from the outside in</h3>
<p style="font-size:15px">The method taught rather than specified. It starts at the system boundary, works
      outward to the clients and the organisation, then inward through how data is <em>stored</em>,
      <em>processed</em> and <em>transmitted</em> — and on through what breaks, what to watch, and how to
      change a running system — teaching each fundamental at the moment a constraint makes it necessary,
      and closing every chapter with a worked case and one rule.</p>
<span class="go">Complete — fourteen pieces, five parts →</span>
</a>
<div class="four">
<a class="card" href="method.html">
<h3>The specification</h3>
<p>The same method as a dense, searchable rule set. What the skills mirror, and what the book is checked against.</p>
<span class="go">Read →</span>
</a>
<a class="card" href="worked-example.html">
<h3>The worked example</h3>
<p>Ticket booking, through all ten steps — run <em>again</em> when a business count refuses to stay
        at zero, then stress-tested and amended once more. The whole life of a design, on one page.</p>
<span class="go">Read →</span>
</a>
<a class="card" href="derivations/index.html">
<h3>Eight derivations</h3>
<p>The method organised by what it <em>does</em> — the division, the stop rule, the invariant, the
        channel — each illustrated, with its assumptions and source-verification limits.</p>
<span class="go">Eight devices →</span>
</a>
<a class="card" href="foreword.html">
<h3>The foreword</h3>
<p>Where this came from: fifteen debts, three devices with no owner found, and the six best arguments against the whole idea — one removed the paper's headline claim, and the newest was answered by adoption.</p>
<span class="go">Lineage →</span>
</a>
</div>
<p class="promise">free · no signup · nothing to buy · the method and its agent skills are MIT</p>
</div>
:::
