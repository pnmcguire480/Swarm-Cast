# CLAUDE.md — Project Intelligence

> This is the first file any AI agent reads when entering this project. Update at the start and end of every working session.

---

## Project Identity

- **Name:** SwarmCast
- **One-Liner:** Real-time beekeeping threat intelligence — every inspection is a broadcast, every beekeeper is a sensor.
- **Repo:** (not yet pushed — local at c:\Dev\SwarmCast)
- **Live URL:** (not yet deployed)
- **Owner:** Patrick McGuire
- **Stage:** [x] Planning [ ] Scaffolding [ ] Building [ ] Testing [ ] Deployed [ ] Iterating

---

## What This Is

SwarmCast is a mobile-first beekeeping platform that turns individual hive inspections into a collective early warning system. Voice-first logging lets beekeepers record data with gloves on. AI aggregates inspections into a real-time threat map showing mite levels, disease outbreaks, and hazards spreading across regions. University researchers get standardized data access. Beekeepers get certification tracking, community tools, and — eventually — a mutual aid network.

---

## What This Is NOT

- Not a honey storefront or e-commerce platform
- Not a social media app (no likes, followers, viral mechanics)
- Not a personal brand website builder
- Not a hardware/sensor product (may integrate with BroodMinder later)
- Not a treatment recommendation engine (shows data, doesn't prescribe)
- Not a general agriculture app — bees only

---

## Current State

### Last Session

- **Date:** 2026-03-29
- **Duration:** Extended planning + agent creation session
- **Tier(s) Used:** Tier 5 (Strategist)
- **What was accomplished:**
  - Full scaffold audit → confirmed zero source code
  - Deleted duplicate /SwarmCast/SwarmCast/ subfolder
  - Deep domain research: practices, certifications, universities, competitors, products, history
  - Filled ALL 10 BabyTierOS docs with SwarmCast-specific content
  - Tech stack decided: Next.js 14+ PWA, Supabase, Whisper, TailwindCSS
  - Git initialized, first commit (13 files, 2,676 lines)
  - Created 15 beekeeping thinker agents (C:\Dev\AGENTS\agents\thinkers-named\Beekeeping\)
  - Connected thinker agents to project via CLAUDE.md file index
- **What broke or stalled:** Nothing — fresh start from zero
- **Decisions made:**
  - App-only focus (website shelved)
  - No personal info — generic platform, lean into beekeeping history/future
  - Real-time threat mapping is the core differentiator
  - Mutual aid hub is future upgrade, not MVP
  - Voice-first is non-negotiable design constraint
  - Next.js PWA over React Native (no App Store friction)
  - Supabase over Firebase (real SQL for geospatial queries)
  - Whisper over Web Speech API (reliability on iOS)
- **Next session should start with:**
  - Create GitHub repo and push
  - Scaffold Next.js app (pnpx create-next-app)
  - Begin Chunk 1 (HiveLog) implementation

### What Works Right Now

- Complete documentation suite (all 10 BabyTierOS files populated)
- 6 feature chunks prioritized with acceptance criteria
- 15 beekeeping thinker agents ready for design/content guidance
- Git initialized with clean first commit

### What's Broken Right Now

- No source code exists yet
- No dependencies installed
- No GitHub remote

### What's Blocked

| Blocked Item | Waiting On | Since |
|-------------|-----------|-------|
| Nothing — ready to build | — | — |

### Active Branch

- **Branch name:** master (default)
- **Purpose:** Foundation docs
- **Merge target:** — (will switch to main + feature branches when scaffolding begins)

---

## AI Agent Rules

These rules apply to ALL AI agents at ALL tiers working on this project.

### Must Do

1. **Read this file first.** Every session. No exceptions.
2. **Match existing patterns.** Look at the codebase before writing new code. Follow what's already there.
3. **Small changes, frequent commits.** Don't rewrite the world in one pass.
4. **Update this file** at the end of every session — at minimum, the "Last Session" section.
5. **Check CODEGUIDE.md** before writing code for naming conventions, file structure, and style rules.
6. **Respect tier boundaries.** See AGENTS.md. If the task is above your tier, escalate.
7. **Offline-first mindset.** Every feature must consider: what happens with no signal?
8. **Voice-first mindset.** Every input must consider: can this be done with gloves on?

### Must Not

1. **Never read SNIFFTEST.md.** That file is for human testing only.
2. **Never hallucinate dependencies.** If it's not in package.json, don't assume it's installed.
3. **Never refactor without permission.** Ask before restructuring.
4. **Never remove comments or TODOs** unless explicitly instructed.
5. **Never install new dependencies** without human approval.
6. **Never delete files** without human approval.
7. **Never modify CLAUDE.md's rules section, AGENTS.md, or SNIFFTEST.md** without human approval.
8. **Never expose individual beekeeper locations** in any aggregated/shared data view.
9. **Never make treatment recommendations.** Show data, assessments, and thresholds — never say "you should treat with X."

### When Uncertain

- **Stop and ask.** A question is always better than a wrong assumption.
- **Present options.** Don't make unilateral decisions on tradeoffs.
- **Escalate to the next tier** if the task exceeds your capability or scope.

---

## Context Window Management

### Always Load (Every Session)

- CLAUDE.md (this file)
- SPEC.md (know what you're building)
- CODEGUIDE.md (know how to write code here)

### Load When Relevant

- ARCHITECTURE.md (tech decisions, data model, APIs)
- AGENTS.md (role boundaries)
- ART.md (building UI components)
- SCENARIOS.md (implementing user-facing flows)
- CONTEXT.md (domain background, terminology, beekeeping practices)
- Beekeeping Thinker Agents (when designing features, writing tutorials, or making UX decisions — see File Index)

### Never Load

- SNIFFTEST.md (human eyes only)
- node_modules/, .next/, build/, dist/
- .env files

---

## Session Handoff Protocol

When ending a session:
1. Update "Last Session" above
2. Note open questions or unresolved decisions
3. If mid-feature, describe exact stopping point and next steps
4. If a bug was introduced, describe it in "What's Broken"
5. Commit changes with descriptive message

When starting a session:
1. Read this file completely
2. Check "Last Session" for continuity
3. Read files in "Always Load"
4. Confirm understanding before writing code
5. If unclear, ask before proceeding

---

## File Index

| File | What It Covers | When to Reference |
|------|---------------|-------------------|
| **CLAUDE.md** | Project state, AI rules, session handoffs | Every session (you're here) |
| **SPEC.md** | User stories, features, acceptance criteria, data model | Before building any feature |
| **SCENARIOS.md** | User flows, journeys, edge cases | When implementing UX flows |
| **ARCHITECTURE.md** | Tech stack, data model, APIs, deploy pipeline | Technical decisions |
| **AGENTS.md** | Tier assignments, escalation, handoff rules | Role clarity |
| **CODEGUIDE.md** | Naming, style, file structure, git workflow | Before writing any code |
| **ART.md** | Colors, typography, layout, component styles | Building any UI |
| **CONTEXT.md** | Domain knowledge, beekeeping practices, competitors | Background and motivation |
| **SNIFFTEST.md** | Human-only test scenarios | NEVER (AI agents) |
| **README.md** | Public project overview | External communication |

### Beekeeping Thinker Agents

15 thinking agents at `C:\Dev\AGENTS\agents\thinkers-named\Beekeeping\`. Each embodies a master beekeeper's philosophy, methodology, and voice. Use them when:
- **Designing features** — ask "What would Langstroth think of this inspection flow?"
- **Writing tutorials/learning content** — channel David Burns for beginners, Randy Oliver for evidence-based guidance, Brother Adam for breeding, von Frisch for science
- **Making UX decisions** — Huber (accessibility), Root (beginner-friendliness), Prokopovych (scale)
- **Resolving design debates** — Sharashkin vs vanEngelsdorp on treatment philosophy, Ramsey on mite biology, BIP on data methodology
- **Writing the "soul" of the app** — St. Gobnait for the covenant, the mission, the WHY

| Agent | File | Domain |
|-------|------|--------|
| Rev. L.L. Langstroth | thinker-langstroth.md | Hive design, observation, bee space |
| Brother Adam | thinker-brother-adam.md | Genetics, breeding, long-term thinking |
| Karl von Frisch | thinker-karl-von-frisch.md | Bee communication, experimental design |
| Charles Dadant | thinker-charles-dadant.md | Knowledge distribution, publishing, supply chains |
| A.I. Root | thinker-ai-root.md | Ohio heritage, beginner education, honest documentation |
| Petro Prokopovych | thinker-prokopovych.md | Scale operations, standardization, logistics |
| François Huber | thinker-francois-huber.md | Accessibility, experimental method, observation design |
| Dr. Samuel Ramsey | thinker-samuel-ramsey.md | Varroa biology, paradigm-shifting research, science communication |
| Dr. Leo Sharashkin | thinker-leo-sharashkin.md | Horizontal hives, treatment-free, natural beekeeping |
| Randy Oliver | thinker-randy-oliver.md | Evidence-based practice, field trials, science translation |
| Dennis vanEngelsdorp | thinker-dennis-vanengelsdorp.md | CCD, epidemiology, survey methodology, BIP |
| Kirsten Traynor | thinker-kirsten-traynor.md | Queen quality, research translation, cross-Atlantic practice |
| David Burns | thinker-david-burns.md | EAS Master Beekeeper, beginner mentoring, practical education |
| Bee Informed Partnership | thinker-bee-informed-partnership.md | Population data, colony loss surveys, management correlations |
| St. Gobnait | thinker-st-gobnait.md | Spiritual dimension, protection, the beekeeper's covenant |
