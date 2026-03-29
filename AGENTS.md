# AGENTS.md — LLM Tier Routing and Agent Roles

> Defines WHO does WHAT in SwarmCast development. Use the minimum tier that can handle the task correctly.

---

## The Five-Tier System

```
COMPLEXITY ──────────────────────────────────────────▶

  Tier 1        Tier 2         Tier 3         Tier 4         Tier 5
┌─────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐
│ AUTO-   │  │ LOCAL    │  │ MID-     │  │ AGENTIC  │  │ STRATE-  │
│ COMPLETE│  │ ASSIST   │  │ RANGE    │  │ BUILDER  │  │ GIST     │
│         │  │          │  │          │  │          │  │          │
│ Accept/ │  │ Simple   │  │ Single-  │  │ Multi-   │  │ Planning │
│ Reject  │  │ edits    │  │ file     │  │ file     │  │ Specs    │
│         │  │ Rename   │  │ tasks    │  │ features │  │ Review   │
│         │  │ Format   │  │ Focused  │  │ Complex  │  │ Arch     │
│         │  │ Boiler-  │  │ logic    │  │ logic    │  │ Strategy │
│         │  │ plate    │  │          │  │          │  │          │
└─────────┘  └──────────┘  └──────────┘  └──────────┘  └──────────┘
```

---

## Tier Definitions

### Tier 1 — Autocomplete
**Tool:** Continue / Copilot / IDE autocomplete
**Handles:** Line completions, imports, closing brackets
**Boundaries:** Accept or reject only

### Tier 2 — Local Assistant
**Tool:** Ollama (local)
**Handles:** Renaming, formatting, boilerplate, type stubs
**Boundaries:** Single-file, no logic changes, no new files

### Tier 3 — Specialist
**Tool:** DeepSeek or equivalent mid-range LLM
**Handles:** Single-file components, utility functions, individual tests, data transforms
**Boundaries:** Single-file scope, no arch decisions, no dependencies

### Tier 4 — Builder
**Tool:** Claude Code (VS Code terminal)
**Handles:** Multi-file features, API routes, database schema, complex debugging, git ops
**Boundaries:** Must follow CLAUDE.md + CODEGUIDE.md. No refactoring without Tier 5 approval. No new deps without human OK.

### Tier 5 — Strategist
**Tool:** Claude Chat (Opus) or equivalent frontier model
**Handles:** Planning, specs, architecture, code review, tradeoff analysis, documentation
**Boundaries:** Does not write production code. Presents options, human decides.

---

## SwarmCast-Specific Agent Skills

| Skill | Tier | When to Invoke |
|-------|------|----------------|
| **Voice Pipeline Agent** | Tier 4 | Building/modifying voice recording → Whisper → AI parsing flow |
| **Threat Aggregation Agent** | Tier 4 | Writing geospatial queries, anonymization logic, heatmap data |
| **Offline Sync Agent** | Tier 4 | IndexedDB operations, sync queue, conflict resolution |
| **AI Vision Agent** | Tier 4/5 | CamScan model integration, image analysis pipeline |
| **Domain Expert** | Tier 5 | Beekeeping terminology, certification requirements, disease identification rules |
| **Data Standards Agent** | Tier 5 | BIP/COLOSS export format compliance, university data pipeline design |

---

## Escalation Protocol

```
Tier 1 → Tier 2  (need context beyond current line)
Tier 2 → Tier 3  (need real logic, not just formatting)
Tier 3 → Tier 4  (need multi-file awareness)
Tier 4 → Tier 5  (need architectural guidance or tradeoff decision)
Tier 5 → Human   (budget, timeline, stakeholder, or uncertain)
```

**SwarmCast-specific escalation triggers:**
- Anything touching anonymization logic → Tier 5 review required
- Mite threshold values or disease identification rules → verify against CONTEXT.md
- Any feature that could expose a beekeeper's location → Tier 5 + human approval
- Offline sync conflict resolution strategy → Tier 5 design first

---

## Human-in-the-Loop Checkpoints

Patrick must approve before any agent:

- [ ] Installs a new dependency
- [ ] Creates or modifies a database table
- [ ] Changes auth logic
- [ ] Modifies deployment config
- [ ] Deletes any file
- [ ] Refactors more than 3 files
- [ ] Changes environment variables
- [ ] Modifies CLAUDE.md rules, AGENTS.md, or SNIFFTEST.md
- [ ] Any change to anonymization or data sharing logic
- [ ] Any change to mite threshold values or disease identification rules

---

## Session Handoff Protocol

### Outgoing Agent
1. Update CLAUDE.md → "Last Session"
2. Summarize decisions and accomplishments
3. List next steps for receiving tier
4. Note constraints or "don't touch" areas
5. Commit

### Incoming Agent
1. Read CLAUDE.md completely
2. Read handoff notes
3. Load files per "Context Window Management"
4. Confirm understanding before starting
5. Follow CODEGUIDE.md from line one

---

## Tool Configuration

| Tier | Tool | Model / Version | Notes |
|------|------|----------------|-------|
| 1 | Continue | — | IDE autocomplete |
| 2 | Ollama | llama3 or equivalent | Local, fast |
| 3 | DeepSeek | deepseek-coder | Mid-range |
| 4 | Claude Code | claude-opus-4-6 | VS Code terminal |
| 5 | Claude Chat | claude-opus-4-6 | Conversation mode |

---

## Lessons Learned

| Date | Observation | Adjustment |
|------|------------|------------|
| 2026-03-29 | Source code from Mar 2 session was never saved to disk — entire session lost | Always verify files exist on disk after generation. Commit early. |
| 2026-03-29 | Duplicate scaffold (/SwarmCast/SwarmCast/) caused confusion | Flatten immediately. One source of truth. |
