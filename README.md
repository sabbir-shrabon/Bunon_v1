# Bunon — Talk. Plan. Do.

**Team NullPointers · Aethermind 2026 · EdTech Track**

An adaptive goal-execution companion built as a deterministic agent harness—not an AI wrapper—designed to recover students on Day 14 when streak apps punish and generic chatbots forget.

> [!IMPORTANT]
> **Round 1 Compliance Scope (Aethermind 2026)**
> - **Fresh Public Repository:** Created after **November 25, 2026**.
> - **Static Frontend Prototype Only:** Prior to **December 11, 2026**, this repository contains **only** the static interactive frontend prototype (`bunon-v3`, Next.js static export) and project documentation.
> - **Zero Backend or Secrets:** Zero backend API routes, zero database schemas/migrations, zero `.env` files, and zero AI or database SDKs are committed in Round 1.

| Resource | Link |
| :--- | :--- |
| **Live Prototype (`bunon-v3`)** | https://bunonv1.vercel.app/ |
| **7-Slide Pitch Deck** | https://drive.google.com/file/d/1GehsRBAHGzEoPzlOt0scZNw5N62nyH9y/view?usp=sharing |
| **3-Minute Pitch Video** | https://youtu.be/0hchq2oIhn8 |
| **Architecture Overview** | [`docs/architecture-overview.md`](./docs/architecture-overview.md) |
| **License** | Apache License 2.0 ([`LICENSE`](./LICENSE)) |

---

## 1. The Problem & Day 14 Recovery Moment

Students across universities in Bangladesh—and globally—face a persistent **Reality Gap**: theory-heavy coursework leaves little room for applied execution, self-directed learners get buried under overwhelming resource dumps, and a single disrupted week (midterms, load-shedding, or family commitments) triggers permanent drop-off.

Global empirical evidence reflects this drop-off starkly: **52% of MOOC registrants never open courseware, and only 3.13% finish** (Reich & Ruipérez-Valiente, *Science*, 2019).

When a student returns after a missed week, existing tools fail them at the exact **Day 14 Recovery Moment**:

| Approach | What Happens on Day 14 After a Missed Week | Outcome for the Student |
| :--- | :--- | :--- |
| **Generic Chatbots** | Forget last week's progress and context; reply with vague, bloated 20-step advice that forces the student to re-explain everything. | Cognitive overload → student closes the tab. |
| **Habit & Streak Apps** | Reset streaks to zero and surface red missed-day counters that punish normal academic interruptions. | Guilt spiral → student abandons the goal. |
| **Bunon (`bunon-v3`)** | Recalls exact prior context—e.g., **Rafi** returning on Day 14 with `5/10` customer discovery questions completed—and slices the next action into **2 calm steps in 20 minutes** with zero guilt. | Immediate, low-friction momentum → student ships work. |

---

## 2. What's Built in Round 1 (`bunon-v3` Static Prototype)

`bunon-v3` is a mobile-first (`430px` workspace), client-side interactive prototype preloaded with Rafi's Day 14 scenario across active goals (*Become an Entrepreneur* and *IELTS Prep*). No login or API key is required to explore the implemented flows:

- **Two-Path Onboarding (File & Context-Aware Setup):** Start a new goal directly in the main companion chat (`src/app/page.tsx`) or attach a syllabus/context file (`≤ 5 MB` PDF, DOCX, TXT, MD, or image via `src/components/AttachSheet.tsx`) so Bunon can shape a realistic plan from existing material instead of starting from a blank slate.
- **Today Dock (`src/components/TodayDock.tsx`):** A floating, collapsible 3-slot focus card anchored above the chat stream. Supports instant zero-AI sub-step check-offs with honest Marigold (`#FFB020`) `Partly done` progress, deterministic 20-minute task slicing, and one-tap **`Talk about it ↪`** pills that attach exact sub-step context into the composer for task-focused chat.
- **Approval Cards (`src/components/ProposalCard.tsx`):** Inline **Before → After** weekly and schedule co-replanning preview cards triggered by replanning requests or shortcut chips. Nothing mutates silently: users explicitly **Approve** or **Cancel**, and every approved change generates a receipt with one-tap, state-based field-level **Undo** (`src/lib/reply-and-undo.ts`).
- **What Bunon Knows (`src/components/MemoryView.tsx`):** A calm, transparent, plain-human notebook split into **`About you`** (plan, energy, and friction context) and **`How I work`** (companion promises). Every memory item can be **Pinned**, **Edited**, **Added**, or **Forgotten** with explicit scope confirmation (`src/components/ForgetConfirmModal.tsx`).
- **Golden Thread (`src/components/WovenThreadPath.tsx`, `src/components/ProofSheet.tsx`, `src/components/TimelinesView.tsx`):** A vertical Marigold progress timeline weaving proof-backed milestones with **zero missed-day counters or streak guilt**. Final task completion is backed by user-owned proofs (Photo, Note, or Link recorded honestly as *"Saved"*) with local/private proof controls—photo proofs stay private and are never sent to an AI model.

---

## 3. System Architecture — Deterministic Agent Harness (Not an AI Wrapper)

Bunon separates deterministic execution guarantees from bounded AI reasoning. Code owns truth, state, and safety; the model only proposes plans and context-aware coaching when deterministic rules cannot answer directly.

```mermaid
flowchart TB
    L1["Layer 01 — Deterministic Core: Task state, completion-gated cycles, slicing, schedules, proofs, fallback"]
    L2["Layer 02 — Bounded AI (Planned Gemini Pipeline): Context-aware planning, Day 14 recovery, task Q&A"]
    L3["Layer 03 — Modular Tools (Planned MCP Layer): Founder & peer discovery, exact guides, niche feed"]

    L1 <--> L2
    L2 <--> L3
```

- **Layer 01 — Deterministic Core:** Owns authoritative task state, completion-gated weekly cycles (weeks advance when proof-backed deliverables ship, not by calendar guilt), deterministic 20-minute task-slicing, schedule/reminder arithmetic, saved proofs, Classes A–D authorization, field-level Undo, and **deterministic fallback behavior** so core check-offs, proofs, and slicing keep working seamlessly during AI rate limits or model degradation.
- **Layer 02 — Bounded AI (Planned Gemini Pipeline):** Invoked strictly behind a server-side firewall with capped memory retrieval (`≤ 12` items/turn) for context-aware planning, Day 14 recovery coaching, and specific task answers.
- **Layer 03 — Modular Tools (Planned MCP Tool Layer):** Extensible tool interfaces for founder and peer discovery, exact vetted guides (no hallucinated links), and curated niche feeds.

For the detailed 9-stage harness lifecycle and Classes A–D authorization policy, see [`docs/architecture-overview.md`](./docs/architecture-overview.md).

---

## 4. UN SDG Alignment & Measurable Impact

Bunon directly advances two complementary United Nations Sustainable Development Goal targets:

- **UN SDG Target 4.4:** Substantially increase the number of youth and adults with relevant technical, vocational, and entrepreneurial skills for employment and decent work.
- **UN SDG Target 8.3:** Promote development-oriented productive mindsets, creativity, innovation, and consistent venture-building habits among youth.

| Bunon Mechanism | Primary Impact Metric | Measurable Student Outcome |
| :--- | :--- | :--- |
| **Visible Journey Memory** | **Weekly Consistency Rate** | Higher Day 14 comeback and multi-week retention without streak-break dropout. |
| **Productive Execution** | **Proof-Backed Tasks Completed** | Shift from passive video consumption to tangible, saved deliverables each cycle. |
| **Entrepreneurial Output** | **Real Milestones Shipped** | Concrete portfolio artifacts, customer interviews, and early ventures shipped by students. |

---

## 5. Round 2 Execution Plan (10-Day Build Sprint: Dec 11–20, 2026) & Scalability

### 10-Day Build Sprint Roadmap

| Days | Dates | Focus & Concrete Deliverables |
| :--- | :--- | :--- |
| **Days 1–3** | Dec 11–13 | **Deterministic Backend & State Persistence:** Greenfield Supabase/PostgreSQL schema with Row-Level Security (RLS), authentication, completion-gated weekly cycles, deterministic router (`0`-token routine actions), and private proof storage. |
| **Days 4–5** | Dec 14–15 | **Authorization, Undo & Memory Engine:** Classes A–D approval gates, per-goal FIFO mutation queue, atomic transactions, field-level state Undo, and transparent `About you` memory with 12-item retrieval cap and Forget confirmation. |
| **Days 6–7** | Dec 16–17 | **Bounded Gemini AI Pipeline & Graceful Fallback:** Tiered Google Gemini API integration behind a server-side firewall for context-aware planning, Day 14 recovery, and task Q&A, paired with strict JSON validation and deterministic fallback under degraded/rate-limited conditions. |
| **Days 8–9** | Dec 18–19 | **MCP Modular Tool Layer & Integration Testing:** Scoped MCP tool integrations (exact vetted guides, founder/peer discovery, niche feed), conversation compaction, and end-to-end verification tests. |
| **Day 10** | Dec 20 | **Polish & Production Launch:** Performance optimization, live deployment, demo seed verification, and final submission packaging. |

### Go-To-Market & Unit Economics

- **Phased GTM Rollout:**
  - **Phase 1 — SUST Campus Pilot:** Launch with student clubs, skill cohorts, and entrepreneurship societies at Shahjalal University of Science and Technology (SUST).
  - **Phase 2 — Bangladesh Universities via Ambassadors:** Expand to public and private universities nationwide through campus ambassador cohorts.
  - **Phase 3 — Phone-First, Low-Data National Scale:** Optimize for mobile-first, bandwidth-conscious learners across Bangladesh and South Asia.
- **Sustainable Economics:** **Freemium** core (free single-goal deterministic execution) + affordable **BDT Student Pro Pass** (multi-goal workspaces, expanded proof storage, deeper weekly reviews) + **Campus & Cohort Partnerships**. Because Layer 01 (Deterministic Core) handles daily reads, check-offs, slicing, and scheduling at zero LLM tokens, per-student AI inference costs stay minimal and sustainable at student-friendly BDT pricing.

---

## 6. AI & Third-Party Tools Disclosure (Aethermind 2026 Rulebook — Section 7.2)

In full compliance with **Section 7.2** of the Aethermind 2026 Rulebook, Team NullPointers transparently discloses all AI assistants, media/production tools, third-party libraries, and planned external APIs:

| Category | Tool / Library | Specific Usage & Scope |
| :--- | :--- | :--- |
| **Code & Engineering Assistance** | Google Gemini & Google Antigravity | Assisted with `bunon-v3` UI scaffolding, modular TypeScript refactoring, documentation drafting, and Remotion video motion-graphics code. |
| **Voiceover & Pitch Video Production** | Google AI Studio (Gemini Flash TTS), Remotion, CapCut | Gemini Flash TTS generated pitch narration audio; Remotion and CapCut were used for motion graphics, video assembly, and captions. |
| **Pitch Deck & Copy Drafting** | Google Gemini | Assisted with rubric alignment, 7-slide deck structure refinement, and voiceover script iteration. |
| **Visual Assets** | AI-assisted illustration (`public/avatar.jpg`), Lucide Icons | Custom companion avatar portrait (`public/avatar.jpg`) for the Round 1 prototype; all UI icons from open-source `lucide-react`. |
| **Frontend Frameworks & Third-Party Libraries** | `next` (`16.5.0`), `react` (`19.3.1`), `react-dom` (`19.3.1`), `lucide-react` (`^1.86.0`), `typescript` (`^5`), `tailwindcss` (`4.3.3`), `@tailwindcss/turbopack` (`4.3.3`), `eslint` (`^10`), `eslint-config-next` (`16.5.0`), `@types/node` (`^20`), `@types/react` (`^19`), `@types/react-dom` (`^19`) | Verified exact runtime and development packages in `package.json` powering the Round 1 static Next.js frontend prototype. |
| **Planned External APIs (Round 2 — Not Active in Round 1)** | Google Gemini API, Supabase, MCP Tool Integrations | Planned for the Dec 11–20, 2026 build sprint for bounded reasoning, persistent state/auth, and modular tools. **Not installed or active in Round 1.** |

**Human Ownership Statement:** Team NullPointers conceived and designed the core problem framing, deterministic-vs-AI agent harness architecture, Day 14 recovery flows, and product UX. Every line of generated code, documentation, deck copy, and media artifact was independently reviewed, edited, and verified by the team prior to submission.

---

## 7. Local Setup & Repository Structure

### Run Locally

Prerequisites: Node.js 20+ and `npm`.

```bash
npm install
npm run dev        # Start local interactive preview (next dev)
npm run typecheck  # Run strict TypeScript check (tsc --noEmit)
npm run lint       # Run ESLint (eslint)
npm run build      # Build static export bundle (next build)
npm run start      # Run Next.js server (next start)
```

### Repository Structure

```text
bunon-v3/
├── docs/
│   └── architecture-overview.md   # 9-stage harness lifecycle & Classes A–D architecture
├── public/
│   └── avatar.jpg                 # Companion avatar asset & static SVGs
├── src/
│   ├── app/                       # Next.js App Router shell (layout, page, globals)
│   ├── components/                # TodayDock, ProposalCard, MemoryView, WovenThreadPath, ProofSheet, AttachSheet, ChatStream
│   ├── data/                      # Rafi Day 14 demo state, IELTS goal data & initial memories
│   ├── lib/                       # Deterministic mentor engine, state mutations, field-level undo & React state hook
│   └── types/                     # Strict TypeScript domain contracts
├── eslint.config.mjs              # ESLint configuration
├── LICENSE                        # Apache License 2.0
├── next.config.ts                 # Next.js static export configuration
├── package.json                   # Frontend-only dependencies & scripts
├── tsconfig.json                  # TypeScript configuration
└── README.md                      # Submission documentation
```

---

## 8. Team & License

- **Team:** **Team NullPointers** — Shahjalal University of Science and Technology (SUST), Sylhet, Bangladesh
- **Track:** Aethermind 2026 — EdTech Track
- **License:** Licensed under the **Apache License 2.0** — see [`LICENSE`](./LICENSE) for full terms.
