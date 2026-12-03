# Bunon v3.0 — Architecture Overview

**Team nullPointers** · Shahjalal University of Science and Technology (SUST), Sylhet, Bangladesh  
**Competition:** Aethermind 2026 (Category 2.6: Education / EdTech · UN SDG Target 4.4)

> **Round 1 Scope Note:** This document summarizes the greenfield Bunon v3.0 backend and agent harness architecture scheduled for implementation during the official **December 11 – December 20, 2026** build phase. The Round 1 repository intentionally contains only the static Next.js 16 frontend prototype (`output: "export"`) and this documentation—with zero API routes, zero SQL migrations, zero `.env` files, and zero AI/database SDK packages.

---

## 1. Core Architectural Principle

Bunon is built as **one deterministic TypeScript + PostgreSQL agent harness around tiered LLM reasoning**—not a prompt wrapper and not an uncontrolled multi-agent swarm.

- **The model proposes** intent, candidate plan adjustments, and coaching explanations.
- **Trusted TypeScript and PostgreSQL own** routing, validation, dependency ordering, authorization, state mutation, invariant checks, audit trails, and success verification.
- **No model success claims:** A mutation is never reported as completed unless the database transaction commits and fresh-state verification confirms the result.

---

## 2. The 9-Stage Agent Harness Lifecycle

Every turn runs through a single coordinated control loop (not nine separate LLM calls; routine turns use `0` model calls):

```mermaid
flowchart LR
    A["1. Ingest"] --> B["2. Context Assembly"]
    B --> C["3. Memory Retrieval"]
    C --> D["4. Reasoning"]
    D --> E["5. Execution"]
    E --> F["6. Delivery"]
    F --> G["7. Write-Back"]
    G --> H["8. Consolidation"]
    H --> I["9. Re-Entry"]
```

| Stage | Purpose | LLM Used? |
| :--- | :--- | :--- |
| **1. Ingest** | Authenticate user, resolve active conversation scope, timezone, event/chip type, and idempotency key. | Never |
| **2. Context Assembly** | Fetch the minimal authoritative state snapshot: active conversation tail, Today state, target goal/task refs, and user settings. | Never |
| **3. Memory Retrieval** | Hybrid retrieval (structured + keyword + semantic) capped strictly at **12 memories** per turn. | Never |
| **4. Reasoning** | Run deterministic TypeScript router first; load at most **3 modular skill playbooks** and invoke tiered Gemini reasoning only when deterministic rules cannot answer. | Only when needed |
| **5. Execution** | Enforce tool execution contracts (`reads`, `writes`, `resourceScopes`, `invariants`), Classes A–D authorization, per-goal FIFO queue, and PostgreSQL transactions. | Never |
| **6. Delivery** | Compose response strictly from verified database results, render Class B/C/D preview cards for approval, or ask one focused clarification. | Optional phrasing |
| **7. Write-Back** | Persist verified domain events and eligible memory candidates through one validated door (`apply_memory_candidate()`). | Low-cost extraction only if durable change |
| **8. Consolidation** | Compact long conversations into hierarchical summaries and version-bump superseded memories. | Async low-cost tier |
| **9. Re-Entry** | Save resume anchors and pending proposal states so the next turn continues cleanly without repeating questions. | Never |

### Deterministic-First Routing & Graceful Degradation

- Shortcut chips (`What do I do now?`, `I only have 20 minutes`, `I'm stuck on pricing`, `At 7pm tomorrow, do this`), Today lookups, sub-step checkmarks, proof saving, and schedule arithmetic resolve deterministically in TypeScript (**`0` LLM tokens**).
- If external model APIs experience latency spikes or a user's daily AI budget is reached, Bunon degrades gracefully: all core task, proof, schedule, and deterministic shortcut flows continue uninterrupted.

---

## 3. Hybrid Authorization Policy (Classes A–D)

Every persistent state change passes through the server-side authorization gate before touching PostgreSQL:

| Class | Scope | Confirmation Rule | Examples & Invariants |
| :--- | :--- | :--- | :--- |
| **Class A** | Routine & reversible | Executes immediately after deterministic validation (no extra modal). | Marking a sub-step `Partly done`, completing a task when proof is already saved, or updating an explicit profile preference. Generates an audit record + undo token. |
| **Class B** | Consistency-sensitive atomic group | One combined **Before → After** preview + single explicit approval. | Updating a goal deadline together with its next scheduled session. Executed inside one atomic PostgreSQL transaction; one group-level undo token. |
| **Class C** | Consequential plan or schedule change | Explicit **Before → After** preview card + user approval before write. | Moving a session time (`At 7pm tomorrow, do this`), re-scoping a roadmap, changing goal priority, or altering weekly deliverables. Locks into a read-only receipt after approval. |
| **Class D** | Destructive or privacy-sensitive | Explicit deletion scope preview + deliberate confirmation. | Permanent memory **Forget** or goal deletion. Erases target record and derived retrieval artifacts; **never** stores deleted sensitive content inside an undo snapshot. |

When multiple classes apply to one operation, the stricter confirmation rule always wins.

---

## 4. Concurrency, Audit & Field-Level State Undo

- **Per-Goal FIFO Mutation Queue:** All writes targeting the same `goal_id` aggregate (goal, milestones, tasks, weekly cycle, and sessions) serialize in arrival order. Mutations across different goals run concurrently.
- **Proposal Supersession:** If a user changes their mind while an earlier proposal for the same target entity and field is still awaiting approval, the newer proposal cleanly supersedes the older one without killing in-flight transactions.
- **Reconciliation Before Retry:** On any transient execution error, the harness re-reads committed state before retrying so duplicate writes never occur.
- **Field-Level State Undo:** Undo is **state-based, not time-based**. Each reversible write records pre/post field values and versions valid until the associated weekly cycle rolls over. When the user clicks **Undo**, the server reverts **only fields that still match the post-write state** and preserves any subsequent edits (such as sub-steps checked afterward).

---

## 5. Scoped Memory Architecture & Privacy Controls

Bunon stores durable knowledge across three explicit scopes rendered to users as human-first living documents (**What Bunon Knows**):

- **`PERSON`:** Cross-goal personal context, work hours, and communication preferences.
- **`DOMAIN`:** Field-specific preferences and knowledge reusable across related goals.
- **`GOAL`:** Constraints, decisions, and history scoped to a single goal.

### Strict Memory & Privacy Guardrails

| Guardrail | Enforcement Rule |
| :--- | :--- |
| **Per-Turn Retrieval Cap** | Maximum **12 memories** loaded per turn: pinned first (**max 6**), then user-confirmed, then observed facts, then relevant tentative inferences. Full transcripts are never stuffed into prompts. |
| **Provenance & Versioning** | Every memory tracks provenance (`OBSERVED`, `INFERRED`, `USER_CONFIRMED`, `USER_REJECTED`). Inferences never self-promote; conflicting facts supersede via versioning; pinned facts cannot be auto-overwritten. |
| **Single Write Gate** | All memory mutations pass through `apply_memory_candidate()`, filtering out raw transcripts and routine progress noise. |
| **Never-Store Policy** | Passwords, API keys, payment details, and credentials are never stored. Sensitive personal attributes are never inferred automatically. |
| **Proof Privacy** | Photo proofs upload directly to private user-scoped storage and are **never sent to an LLM**—proofs are recorded honestly as *"Saved"*, never AI-policed. |
| **True Class D Forgetting** | Forgetting removes the memory from structured rows, search indexes, readable projections, and cached summaries, and blocks background re-extraction from resurrecting it. |

---

## 6. 10-Day Greenfield Build Plan (December 11 – December 20, 2026)

Following Round 1 evaluation, Team nullPointers will implement the complete production backend and live AI harness cleanly from scratch across all 10 build days:

1. **Dec 11 (Day 1) — Database & Auth Foundation:** Fresh PostgreSQL schema, Row-Level Security (RLS) policies, user authentication, and server-side repository layer.
2. **Dec 12 (Day 2) — Ingest & Context Assembly:** Harness Stages 1–2, canonical Today/Goal/Cycle read models, and timezone-aware session queries.
3. **Dec 13 (Day 3) — Deterministic Router & Tool Contracts:** Zero-token intent router, deterministic shortcut chip executors, and typed `ToolExecutionContract` registry.
4. **Dec 14 (Day 4) — Authorization & Queue Engine:** Classes A–D gatekeeper, proposal persistence/supersession, and per-goal FIFO mutation queue.
5. **Dec 15 (Day 5) — Transactions, Audit & Field-Level Undo:** Atomic Class B PostgreSQL transactions, immutable audit ledger, and state-based field-level undo tokens.
6. **Dec 16 (Day 6) — Tiered Gemini Firewall & Skills:** Server-side Google Gemini API integration with strict model tiering, modular skill loader (max 3/turn), and schema validation.
7. **Dec 17 (Day 7) — Memory Engine & Class D Forget:** `PERSON`/`DOMAIN`/`GOAL` memory lifecycle, 12-item hybrid retrieval cap, `apply_memory_candidate()`, and full cascade forgetting.
8. **Dec 18 (Day 8) — Proof Storage & Cycle Rollover:** Private proof-of-work upload pipeline, completion-gated weekly cycle rollover, and schedule conflict math.
9. **Dec 19 (Day 9) — Compaction, Resilience & Testing:** Hierarchical transcript compaction, AI-budget graceful degradation fallback, and automated integration test suite.
10. **Dec 20 (Day 10) — Production Hardening & Submission:** End-to-end QA, deployment verification, demo walkthrough check, and final Round 2 submission.
