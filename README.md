# Bunon (বুনন) — AI Goal Companion & Deterministic Agent Harness

*Talk. Plan. Do. — Aethermind 2026 (Category 2.6: Education / EdTech · UN SDG Target 4.4)*

**Team:** **Team nullPointers** — Shahjalal University of Science and Technology (SUST), Sylhet, Bangladesh

| Resource | Link |
| :--- | :--- |
| **Live Round 1 Prototype** | `https://bunonv1.vercel.app/` |
| **Pitch Deck (PDF)** | `[[Insert Google Drive Public PDF URL]](https://drive.google.com/file/d/1GehsRBAHGzEoPzlOt0scZNw5N62nyH9y/view?usp=sharing)` |
| **3-Minute Video Pitch** | `[[Insert YouTube Public/Unlisted URL]](https://youtu.be/0hchq2oIhn8)` |
| **Architecture Overview** | [`docs/architecture-overview.md`](./docs/architecture-overview.md) |
| **License** | Apache License 2.0 ([`LICENSE`](./LICENSE)) |

---

> [!IMPORTANT]
> **Aethermind 2026 Round 1 Compliance Notice (Rules 3.2 & 5.3)**
> - This is a **fresh greenfield public repository** created after **November 25, 2026**.
> - Prior to **December 11, 2026 at 12:00 PM**, this repository contains **only** the static frontend UI prototype (`output: "export"`) and architecture documentation.
> - **Zero** backend API routes (`src/app/api/`), **zero** database schemas or `.sql` migrations, **zero** `.env` files, and **zero** database or AI SDK packages are present in this Round 1 build.

---

## 1. The Problem & Solution (Bangladesh Context)

Across universities in Bangladesh, thousands of students start ambitious self-directed goals every semester—landing a first freelance client, preparing for IELTS, or building a software portfolio—only to drop off between **Week 1 and Week 4**. Generic AI chatbots make this worse:

- They **forget context** across days and force students to re-explain their reality every session.
- They generate **bloated 20-step plans** that collapse the moment midterms, load-shedding, or family commitments interrupt a week.
- Traditional habit trackers punish pauses with **broken streaks and missed-day guilt**, pushing students to quit after a 3-day gap.

**Bunon (বুনন)**—meaning *weaving* in Bangla—solves drop-off with a calm, chat-first goal companion built around a deterministic agent harness:

- **Durable, inspectable memory:** Remembers a student's schedule constraints, tools, and learning pace across weeks—visible and editable at any time.
- **Completion-gated weekly cycles:** Weeks advance when real deliverables ship, not when the calendar arbitrarily rolls over—with **zero missed-day counters**.
- **Deterministic next-step picking:** Always surfaces one clear, right-sized next action instead of an overwhelming dashboard.
- **Honest partial progress (`Partly done`):** Recognizes sub-step momentum in Marigold (`#FFB020`) and gates final deliverable completion behind user-owned proof (*Saved*, never AI-policed).

---

## 2. Try the Interactive Round 1 Prototype (Rafi — Day 14 Walkthrough)

Open the live link above (**no login or API key required**) to experience Bunon through the eyes of **Rafi**, a CS undergrad in Sylhet returning on Day 14 after a 4-day gap:

1. **Floating Glassy Today Card:** Check sub-steps 1–2 to see instant Marigold (`Partly done`) progress; tap **Step 3** to trigger the **Proof Sheet** (Photo / Note / Link — recorded honestly as *"Saved"*, never AI-*"verified"*).
2. **Dashed Shortcut Chips:** Tap `What do I do now?`, `I only have 20 minutes`, `I'm stuck on pricing`, and `At 7pm tomorrow, do this` to inspect the inline **Class C Proposal Card** → click **Approve** → test state-based, field-level **Undo**.
3. **`Talk about it ↪` Context Pill:** Tap `Talk about it ↪` on any sub-step to attach exact task context into the docked composer pill without auto-sending; tap `x` to unwind scope cleanly (`Step → Goal → Main Mentor`).
4. **What Bunon Knows (Tap Companion Avatar):** Tap the top-left companion avatar (or open the Drawer `≡`) to read `About you` and `How I work` as human-first living documents, with **Pin**, **Edit**, and **Class D Forget** scope confirmation.
5. **Goals (Woven Golden Thread) & Timelines:** Switch between active goals via the top slider or top-right dropdown, inspect saved proofs woven along the Marigold thread, and react or discuss progress in **Timelines**.

---

## 3. Why Bunon Is Not an AI Wrapper (Planned 9-Stage Agent Harness)

Rather than wiring a chat box directly to a raw LLM prompt, Bunon wraps reasoning inside a **single deterministic 9-stage agent harness** (to be built in TypeScript + PostgreSQL during **December 11–20, 2026**). The model proposes intent and candidate plans; trusted TypeScript and PostgreSQL own validation, ordering, authorization, state mutation, and verification.

```mermaid
flowchart LR
    S1["1. Ingest"] --> S2["2. Context Assembly"]
    S2 --> S3["3. Memory Retrieval"]
    S3 --> S4["4. Reasoning"]
    S4 --> S5["5. Execution"]
    S5 --> S6["6. Delivery"]
    S6 --> S7["7. Write-Back"]
    S7 --> S8["8. Consolidation"]
    S8 --> S9["9. Re-Entry"]
```

| Stage | Responsibility (Server-Side TypeScript + PostgreSQL) |
| :--- | :--- |
| **1. Ingest** | Authenticate user, resolve conversation scope, timezone, message/chip event, and idempotency key. |
| **2. Context Assembly** | Load the smallest authoritative snapshot: active conversation continuity, Today state, goal/task refs, and user settings. |
| **3. Memory Retrieval** | Hybrid retrieval (structured + keyword + semantic) capped strictly at **12 memories** per turn (pinned first). |
| **4. Reasoning** | Run deterministic router first; invoke a scoped LLM + max 3 skill playbooks only when code cannot answer directly. |
| **5. Execution** | Validate tool contracts, dependency graph, Classes A–D authorization, per-goal FIFO queue, and PostgreSQL transactions. |
| **6. Delivery** | Report only database-verified outcomes, render Class B/C/D preview cards, or ask one focused clarification. |
| **7. Write-Back** | Record verified domain events and eligible memory candidates through a single validated write gate. |
| **8. Consolidation** | Compact older transcripts into hierarchical summaries and version-bump superseded memories. |
| **9. Re-Entry** | Persist exact resume state so the next session picks up seamlessly without repeating questions. |

### Five Architectural Pillars

- **Deterministic-First Routing:** Clear daily reads (`What do I do now?`), task picking, 20-minute slicing, scheduling math, and shortcut chips execute in plain TypeScript (**`0` LLM tokens**).
- **Hybrid Authorization (Classes A–D):** Only low-risk, reversible actions (**Class A**, e.g., marking a satisfied task step) execute immediately. Atomic multi-writes (**Class B**), goal/schedule/plan changes (**Class C**), and destructive forget/delete actions (**Class D**) always require an explicit preview and user approval.
- **Per-Goal FIFO Queue & Field-Level State Undo:** Writes targeting the same `goal_id` serialize in arrival order to prevent lost updates. Every reversible mutation issues a state-based undo token that reverts **only unchanged fields**, preserving any later edits the user made.
- **Scoped Memory & Privacy:** At most **12 memories** load per turn (up to 6 pinned first), never full raw history. Credentials/secrets are never stored, and photo proofs upload directly to private object storage—**never sent to an LLM**.
- **Graceful Degradation:** Core Today views, sub-step checkmarks, proof saving, scheduling math, and deterministic shortcut chips keep working even if AI rate limits spike or a user's daily model budget is exhausted.

See [`docs/architecture-overview.md`](./docs/architecture-overview.md) for the complete technical summary.

---

## 4. UN SDG Target 4.4 Alignment

Bunon directly targets **UN SDG Target 4.4**:
> *"Substantially increase the number of youth and adults who have relevant skills, including technical and vocational skills, for employment, decent jobs, and entrepreneurship."*

By helping students in Bangladesh bridge the gap between *starting* a self-directed technical/career skill and *shipping* concrete work, Bunon tracks three measurable impact indicators:

| Impact Indicator | Definition | Target Outcome |
| :--- | :--- | :--- |
| **Weekly Deliverable Completion Rate** | Percentage of active users completing at least one proof-backed weekly deliverable per cycle. | Move students from passive video watching to consistent weekly shipping. |
| **3+ Day Comeback Rate** | Percentage of students who resume and complete a sub-step within 48 hours of returning after a 3+ day pause. | Eliminate guilt-induced dropout during exams or life interruptions. |
| **Saved Proof-of-Work Portfolios** | Cumulative verified-by-user artifacts (links, notes, screenshots) woven into each student's Goal thread. | Tangible evidence of skills for freelancing, internships, and entry-level hiring. |

---

## 5. Sustainable Business Model & Unit Economics

Bunon is designed from day one for **Bangladesh student affordability** without burning venture subsidies on uncontrolled LLM calls:

- **Freemium B2C (Individual Students):**
  - **Free Tier (`0 BDT`):** 1 active goal, full deterministic Today loop, shortcut chips, proof saving, and scoped mentor conversations.
  - **Pro Pass (`BDT 149–249 / month`, student-friendly bKash/Nagad tier):** Multi-goal worlds (e.g., Freelancing + IELTS + Thesis simultaneously), expanded proof storage, deeper weekly reviews, and priority model tiering.
- **Campus & Cohort B2B2C (Universities & Skill Bootcamps):**
  - Pilot starting at **SUST (Sylhet)** with student clubs, career centers, and skill-development cohorts, expanding across public and private universities in Bangladesh on a per-cohort institutional license.
- **Why Unit Economics Work:** Because **deterministic-first routing** handles routine reads, task picking, slicing, and shortcut chips at **`0` LLM tokens**—and tiered model routing reserves larger models only for complex mentoring or replanning—monthly per-user AI inference cost stays a small fraction of a BDT 149 student subscription.

---

## 6. 10-Day Build Plan (December 11 – December 20, 2026)

Team nullPointers will build the complete greenfield backend, PostgreSQL schema, 9-stage agent harness, and live Gemini integration across all 10 build days (exceeding the ≥ 8/10 active commit days requirement):

| Day | Date | Milestone & Concrete Deliverables |
| :--- | :--- | :--- |
| **Day 1** | Dec 11 | Greenfield PostgreSQL schema, Row-Level Security (RLS) policies, auth wiring, and server-side repository layer. |
| **Day 2** | Dec 12 | Harness Stages 1–2 (`Ingest` + `Context Assembly`) and canonical Today / Goal / Cycle read queries. |
| **Day 3** | Dec 13 | Deterministic router, shortcut chip handlers (`0` LLM tokens), and typed tool execution contracts. |
| **Day 4** | Dec 14 | Hybrid authorization engine (Classes A–D), proposal card persistence, and per-goal FIFO mutation queue. |
| **Day 5** | Dec 15 | Atomic Class B PostgreSQL transactions, audit log ledger, and state-based field-level **Undo**. |
| **Day 6** | Dec 16 | Tiered Google Gemini API firewall, skill loader (max 3 skills/turn), and structured JSON output validation. |
| **Day 7** | Dec 17 | Scoped memory engine (`PERSON` / `DOMAIN` / `GOAL`), 12-item retrieval cap, `apply_memory_candidate()`, and Class D Forget. |
| **Day 8** | Dec 18 | Private proof-of-work storage pipeline, completion-gated weekly cycle rollover, and schedule conflict math. |
| **Day 9** | Dec 19 | Hierarchical conversation compaction, graceful fallback/budget degradation mode, and end-to-end integration tests. |
| **Day 10** | Dec 20 | Performance polish, production deployment, demo seed verification, and final submission packaging. |

---

## 7. Repository Structure & Local Run Commands

```text
bunon-v3/
├── docs/
│   └── architecture-overview.md   # Greenfield v3.0 9-stage harness & Classes A–D overview
├── public/
│   └── avatar.jpg                 # Companion avatar asset
├── src/
│   ├── app/                       # Next.js 16 App Router shell (static export, zero API routes)
│   ├── components/                # TodayDock, ChatStream, ProposalCard, ProofSheet, WovenThreadPath, Memory views
│   ├── data/                      # Deterministic Rafi (Day 14) demo state & initial memories
│   ├── lib/                       # Client-side deterministic mentor engine, state mutations & field-level undo
│   └── types/                     # Strict TypeScript domain contracts (zero `any`)
├── LICENSE                        # MIT License (Team nullPointers)
├── next.config.ts                 # Configured with `output: "export"` & `images: { unoptimized: true }`
├── package.json                   # Frontend-only dependencies (zero DB / AI SDKs)
└── README.md
```

### Run Locally

```bash
npm install
npm run dev       # Start local interactive preview at http://localhost:3000
npm run typecheck # Run strict TypeScript check (tsc --noEmit)
npm run build     # Build static export bundle into ./out
```

---

## 8. AI & Third-Party Tools Disclosure (Mandatory — Section 7.2)

In full compliance with Aethermind 2026 transparency rules, Team nullPointers discloses all AI tools, planned APIs, open-source libraries, and visual assets used in this project:

- **AI Coding Assistants:** Google Gemini / Antigravity were used to assist with frontend UI scaffolding, component refactoring, documentation formatting, and code review. All architecture decisions, product specs, and final code verification were owned by Team nullPointers.
- **Planned AI APIs (Dec 11–20 Build Phase):** **Google Gemini API** (tiered model routing behind a server-side firewall with deterministic-first fallback). *No AI API keys or SDKs are included in this Round 1 static prototype.*
- **Open-Source Frameworks & Libraries:** [Next.js 16](https://nextjs.org/), [React 19](https://react.dev/), [TypeScript 5](https://www.typescriptlang.org/), [Tailwind CSS v4](https://tailwindcss.com/), and [Lucide React (`lucide-react`)](https://lucide.dev/).
- **Visual Assets:** The companion portrait (`public/avatar.jpg`) is an AI-assisted custom companion avatar illustration created for the Bunon Round 1 prototype; all UI icons are provided by the open-source `lucide-react` icon library.
