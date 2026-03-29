# SwarmCast

**Every inspection is a broadcast. Every beekeeper is a sensor.**

---

## The Problem

Bee colonies are dying at 30-50% annually. The data that could help — mite counts, disease sightings, pesticide events — is trapped in paper notebooks and annual surveys that arrive months too late. By the time beekeepers see a threat, it's already in their hives.

---

## The Solution

SwarmCast turns individual hive inspections into a collective early warning system. Voice-first logging makes data entry effortless in the field. AI aggregates the data into a real-time threat map showing scourges spreading across regions. Universities get standardized research data. Beekeepers get the network effect of every inspection protecting every neighbor.

---

## Modules

| Module | What It Does | Priority |
|--------|-------------|----------|
| **HiveLog** | Voice-first hive inspection logging | MVP |
| **ThreatMap** | Real-time geographic threat visualization | MVP |
| **CamScan** | AI-powered frame analysis (mites, brood, queen) | Post-MVP |
| **HiveMaster** | Master Beekeeper certification tracker + convention calendar | Post-MVP |
| **DataBridge** | University research data hub (anonymized, standardized) | Post-MVP |
| **SwarmFeed** | Community communication + swarm alerts | Future |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript (strict) |
| Styling | TailwindCSS |
| Database | Supabase (PostgreSQL + RLS + Realtime) |
| AI | OpenAI Whisper (voice) + Vision (images) |
| Maps | Mapbox GL JS / Leaflet |
| Hosting | Vercel |
| PWA | Service Worker + IndexedDB (offline-first) |

See [ARCHITECTURE.md](ARCHITECTURE.md) for full technical details.

---

## Quick Start

```bash
git clone [repo-url]
cd swarmcast
pnpm install
cp .env.example .env.local
# Fill in Supabase + OpenAI keys
pnpm dev
```

---

## Documentation

This project uses the BabyTierOS documentation framework:

| File | Purpose |
|------|---------|
| [CLAUDE.md](CLAUDE.md) | Project state, AI agent rules, session handoffs |
| [SPEC.md](SPEC.md) | Product specification, user stories, features |
| [CONTEXT.md](CONTEXT.md) | Beekeeping domain knowledge, competitors, history |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Tech stack, data model, APIs |
| [ART.md](ART.md) | Visual design, colors, typography, components |
| [SCENARIOS.md](SCENARIOS.md) | User flows and journeys |
| [CODEGUIDE.md](CODEGUIDE.md) | Code conventions and standards |
| [AGENTS.md](AGENTS.md) | AI tier routing and roles |

---

## The Mission

Bees pollinate $15 billion worth of crops in the U.S. alone. Colony losses are accelerating. The data that could slow the decline is scattered across notebooks, Facebook groups, and annual surveys.

SwarmCast connects the dots. When a beekeeper in Ohio logs a Varroa spike, beekeepers 20 miles away should know about it before it hits their hives. When a university needs real-time mite data, they shouldn't have to wait for next year's survey.

This isn't a hobby app. It's infrastructure for saving bees.

---

## Author

Patrick McGuire

---

> Built with [BabyTierOS](https://github.com/babytier-os) — structured development methodology for solo developers building with AI.
