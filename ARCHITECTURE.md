# ARCHITECTURE.md — System Design and Technical Stack

> The technical blueprint. If AI agent code contradicts this file, this file wins.

---

## Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Runtime** | Node.js 20+ | Proven ecosystem, Vercel-native, team familiarity from IntakeForms |
| **Framework** | Next.js 14+ (App Router) | SSR for SEO (landing/public), client components for app, API routes, PWA support |
| **Language** | TypeScript (strict) | Type safety for complex data model (inspections, threat data, certifications) |
| **Styling** | TailwindCSS 3+ | Rapid development, design token consistency, mobile-first utilities |
| **Database** | Supabase (PostgreSQL) | RLS for multi-user data isolation, Realtime for threat map updates, Storage for photos, Auth built-in |
| **ORM / Query** | Supabase client + raw SQL for complex queries | Direct Supabase SDK for CRUD; raw SQL for aggregation/threat map queries |
| **Auth** | Supabase Auth | Magic links (no password for 67-year-olds), OAuth fallback (Google/Apple), session-based |
| **Storage** | Supabase Storage | Inspection photos, frame images for AI analysis |
| **Hosting** | Vercel | Edge functions, preview deploys, automatic HTTPS, GitHub integration |
| **CDN** | Vercel Edge Network | Automatic with Vercel hosting |
| **AI / ML** | OpenAI Whisper API (voice) + Vision API (image analysis) | Whisper for reliable voice-to-text; Vision for frame analysis. Swap-ready architecture for future self-hosted models |
| **Maps** | Mapbox GL JS or Leaflet | ThreatMap visualization — heatmaps, markers, time slider |
| **Realtime** | Supabase Realtime | Live threat map updates, swarm alerts |
| **Weather** | Open-Meteo API (free) | Auto-attach conditions to inspections |
| **Dev Tools** | VS Code + Claude Code | AI-assisted development with BabyTierOS |
| **Package Manager** | pnpm | Fast, disk-efficient, strict dependency resolution |
| **Linter / Formatter** | Biome | Fast, zero config, replaces ESLint + Prettier |
| **Testing** | Vitest + Playwright | Unit/integration (Vitest), E2E (Playwright) |
| **CI / CD** | GitHub Actions → Vercel | Lint, test, build on PR; auto-deploy main |
| **Monitoring** | Vercel Analytics + Sentry | Performance monitoring + error tracking |

### Why This Stack (Decision Rationale)

**Next.js over React Native / Expo:** The primary user needs a PWA they can install from a browser — no App Store friction for a 67-year-old. PWA gives us camera, voice, offline, and push notifications on iPhone (iOS 16.4+). If we need native features later, we can wrap with Capacitor without rewriting.

**Supabase over Firebase:** PostgreSQL gives us real SQL for complex geospatial threat queries. RLS gives us multi-tenant data isolation without writing middleware. Realtime gives us live map updates. Storage gives us photo hosting. Auth gives us magic links. One platform, many needs.

**Whisper over Web Speech API:** Web Speech API is free but unreliable on iOS, requires online, and varies by browser. Whisper is accurate, consistent, and handles beekeeping terminology better. The cost (~$0.006/minute) is negligible.

**PWA over Native:** Eliminates App Store review cycles, works cross-platform from one codebase, installable on iPhone home screen, supports offline via service worker, camera via MediaStream API. The only native feature we lose is always-on background processing — acceptable for v1.

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        SWARMCAST PWA                            │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────────────┐  │
│  │ HiveLog  │ │ ThreatMap│ │ CamScan  │ │ HiveMaster/Feed   │  │
│  │ (Voice)  │ │ (Map)    │ │ (Camera) │ │ (Cert/Community)  │  │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └────────┬──────────┘  │
│       │             │            │                 │             │
│  ┌────▼─────────────▼────────────▼─────────────────▼──────────┐ │
│  │              Offline Queue (IndexedDB + Service Worker)     │ │
│  └────────────────────────────┬────────────────────────────────┘ │
└───────────────────────────────┼──────────────────────────────────┘
                                │ sync when online
                    ┌───────────▼───────────┐
                    │    Supabase Backend    │
                    │  ┌─────────────────┐  │
                    │  │ PostgreSQL + RLS │  │
                    │  │  (User data)    │  │
                    │  └────────┬────────┘  │
                    │  ┌────────▼────────┐  │
                    │  │ Realtime Engine │  │
                    │  │ (Threat updates)│  │
                    │  └────────┬────────┘  │
                    │  ┌────────▼────────┐  │
                    │  │ Storage (Photos)│  │
                    │  └─────────────────┘  │
                    │  ┌─────────────────┐  │
                    │  │ Edge Functions  │  │
                    │  │ (Aggregation,   │  │
                    │  │  AI routing,    │  │
                    │  │  anonymization) │  │
                    │  └─────────────────┘  │
                    └───────────┬───────────┘
                                │
              ┌─────────────────┼─────────────────┐
              │                 │                  │
     ┌────────▼──────┐  ┌──────▼───────┐  ┌──────▼───────┐
     │ OpenAI APIs   │  │ Open-Meteo   │  │ Mapbox/      │
     │ Whisper+Vision│  │ Weather API  │  │ Leaflet Tiles│
     └───────────────┘  └──────────────┘  └──────────────┘
```

**Key architectural decisions:**
- **Offline-first:** All inspection data writes to IndexedDB first, syncs to Supabase in background. Zero data loss even without signal.
- **Anonymization at the edge:** Individual inspection data is anonymized in Supabase Edge Functions before entering the threat aggregation pipeline. Raw location data never leaves the user's row-level scope.
- **AI as a service layer:** Voice transcription and image analysis call external APIs via edge functions. This is swap-ready — when a self-hosted model is viable, only the edge function changes.
- **Module isolation:** Each feature chunk (HiveLog, ThreatMap, CamScan, HiveMaster, DataBridge, SwarmFeed) is a self-contained route group with its own components, hooks, and types.

---

## Directory Structure

```
swarmcast/
├── CLAUDE.md
├── SPEC.md
├── SCENARIOS.md
├── ARCHITECTURE.md
├── AGENTS.md
├── CODEGUIDE.md
├── ART.md
├── CONTEXT.md
├── SNIFFTEST.md
├── README.md
├── rules.md
├── next.config.js
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── biome.json
├── .env.example
├── .gitignore
├── public/
│   ├── manifest.json          ← PWA manifest
│   ├── sw.js                  ← Service worker
│   ├── icons/                 ← App icons
│   └── images/                ← Static images
├── src/
│   ├── app/
│   │   ├── layout.tsx         ← Root layout (nav, auth provider)
│   │   ├── page.tsx           ← Landing / dashboard
│   │   ├── (auth)/            ← Auth pages (login, callback)
│   │   ├── inspect/           ← HiveLog module
│   │   ├── map/               ← ThreatMap module
│   │   ├── scan/              ← CamScan module
│   │   ├── certify/           ← HiveMaster module
│   │   ├── data/              ← DataBridge module
│   │   ├── feed/              ← SwarmFeed module
│   │   ├── hives/             ← Apiary/hive management
│   │   ├── profile/           ← User settings
│   │   └── api/               ← API routes
│   │       ├── voice/         ← Whisper transcription
│   │       ├── analyze/       ← Image analysis
│   │       ├── threats/       ← Threat aggregation
│   │       └── export/        ← DataBridge exports
│   ├── components/
│   │   ├── ui/                ← Shared UI primitives (Button, Card, Input)
│   │   ├── inspect/           ← Inspection-specific components
│   │   ├── map/               ← Map components
│   │   ├── scan/              ← Camera/AI components
│   │   └── layout/            ← Nav, sidebar, headers
│   ├── hooks/                 ← Custom React hooks
│   │   ├── useVoice.ts        ← Voice recording/transcription
│   │   ├── useOffline.ts      ← Offline sync queue
│   │   ├── useGeolocation.ts  ← GPS
│   │   └── useCamera.ts       ← Camera access
│   ├── lib/
│   │   ├── supabase/          ← Supabase client, types, helpers
│   │   ├── ai/                ← AI service wrappers
│   │   ├── offline/           ← IndexedDB queue, sync engine
│   │   ├── threats/           ← Threat aggregation logic
│   │   └── weather/           ← Weather API client
│   ├── types/                 ← TypeScript types and interfaces
│   │   ├── inspection.ts
│   │   ├── hive.ts
│   │   ├── threat.ts
│   │   └── certification.ts
│   ├── styles/
│   │   └── globals.css        ← Tailwind base + custom properties
│   └── utils/                 ← Pure utility functions
├── supabase/
│   ├── migrations/            ← SQL migrations
│   ├── functions/             ← Edge functions
│   └── seed.sql               ← Development seed data
└── tests/
    ├── unit/
    ├── integration/
    └── e2e/
```

---

## Data Model

### Entities

| Entity | Purpose | Key Fields | Indexes |
|--------|---------|-----------|---------|
| users | Beekeeper accounts | id, email, name, county, state, created_at | email (unique) |
| apiaries | Hive locations | id, user_id, name, lat, lng, county, state, status | user_id, (lat,lng) |
| hives | Individual colonies | id, apiary_id, name, type, status, queen_year, queen_source | apiary_id |
| inspections | Hive inspection records | id, hive_id, inspected_at, weather_json, queen_status, brood_json, population, stores_json, temperament, health_json, actions_json, mite_count, mite_method, mite_percentage, notes, voice_transcript | hive_id, inspected_at |
| inspection_photos | Photos per inspection | id, inspection_id, storage_path, ai_analysis_json, created_at | inspection_id |
| threat_reports | Aggregated threat data | id, region_id, report_date, threat_type, severity, source_count, data_json | region_id, report_date, threat_type |
| cert_progress | Certification tracking | id, user_id, program, current_level, requirements_json, target_level | user_id |
| conventions | Conference events | id, org, year, city, state, start_date, end_date, registration_url, exams_offered | org, year |
| swarm_alerts | Swarm reports | id, user_id, lat, lng, status, notes, created_at | (lat,lng), status |
| harvest_batches | Product batch records | id, user_id, hive_ids, product_type, quantity_lbs, harvest_date, floral_source, moisture_pct, color_class | user_id, harvest_date |
| posts | Community feed | id, user_id, channel, post_type, content, location_json, created_at | channel, created_at |

### Relationships

```
users ──< has many >── apiaries ──< has many >── hives ──< has many >── inspections
inspections ──< has many >── inspection_photos
users ──< has many >── cert_progress
users ──< has many >── swarm_alerts
users ──< has many >── harvest_batches
users ──< has many >── posts
threat_reports ──< aggregated from >── inspections (via edge functions)
```

### Row-Level Security

| Entity | Read | Create | Update | Delete |
|--------|------|--------|--------|--------|
| users | Own profile only | Self | Self | Self (soft delete) |
| apiaries | Own only | Own | Own | Own |
| hives | Own only | Own | Own | Own |
| inspections | Own only | Own | Own | Own |
| threat_reports | All authenticated users | System only (edge fn) | System only | System only |
| conventions | All authenticated users | Admin only | Admin only | Admin only |
| swarm_alerts | All authenticated (within radius) | Own | Own | Own |
| posts | All in channel | Own | Own | Own |

---

## Authentication and Authorization

- **Provider:** Supabase Auth
- **Strategy:** Magic link (email) primary, Google/Apple OAuth secondary
- **Session duration:** 7 days, refresh on activity
- **Roles:**

| Role | Can Access | Can Modify | Admin |
|------|-----------|-----------|-------|
| beekeeper | Own data, threat map, conventions, feed | Own data, posts | No |
| researcher | Own data, DataBridge exports, aggregated data | Own queries | No |
| club_officer | Own data, club channel management | Club channel, events | Club scope |
| admin | Everything | Everything | Yes |

---

## State Management

| State Type | Technology | What It Holds | Scope |
|-----------|-----------|---------------|-------|
| Client UI | React useState/useReducer | Form state, UI toggles, voice recording state | Per-component |
| Client Global | React Context (light) or Zustand (if needed) | Auth session, user profile, active apiary | App-wide |
| Server Cache | TanStack Query (React Query) | Inspections, hive data, threat data | Per-user |
| Persistent Offline | IndexedDB (via idb library) | Unsynced inspections, cached map tiles, photos | Per-device |
| Realtime | Supabase Realtime subscriptions | Threat map updates, swarm alerts | Multi-user |

---

## Deployment Pipeline

| Stage | Tool | Trigger | Notes |
|-------|------|---------|-------|
| Lint | Biome (via GitHub Actions) | Every PR | Zero warnings in CI |
| Test | Vitest + Playwright | Every PR | Unit + E2E |
| Build | Next.js (via Vercel) | Every push to main + PR previews | |
| Preview | Vercel Preview Deployments | Every PR | Unique URL per PR |
| Deploy | Vercel Production | Merge to main | Auto-deploy |
| Monitor | Sentry + Vercel Analytics | Always | Errors + performance |

### Environment Variables

| Variable | Purpose | Required | Where Set |
|----------|---------|----------|-----------|
| NEXT_PUBLIC_SUPABASE_URL | Supabase project URL | Yes | Vercel env |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | Supabase public key | Yes | Vercel env |
| SUPABASE_SERVICE_ROLE_KEY | Server-only Supabase key | Yes | Vercel env (server only) |
| OPENAI_API_KEY | Whisper + Vision API | Yes | Vercel env (server only) |
| NEXT_PUBLIC_MAPBOX_TOKEN | Mapbox map tiles | Yes (if Mapbox) | Vercel env |
| OPEN_METEO_API_URL | Weather API base URL | No (has default) | Vercel env |

---

## Performance Targets

| Metric | Target | Tool |
|--------|--------|------|
| First Contentful Paint | < 1.5s | Lighthouse |
| Largest Contentful Paint | < 2.5s | Lighthouse |
| Time to Interactive | < 3.0s | Lighthouse |
| Bundle Size (JS) | < 300KB initial | Build output |
| Voice-to-structured-data | < 5s end-to-end | Custom timing |
| Map render (1000 data points) | < 2s | Custom timing |
| Offline inspection save | < 200ms | Custom timing |
| Photo upload + AI analysis | < 15s | Custom timing |
| Lighthouse Score | > 85 all categories | Lighthouse |

---

## Security Checklist

- [ ] RLS enabled on every Supabase table
- [ ] SUPABASE_SERVICE_ROLE_KEY never in client code
- [ ] Input sanitization on all forms
- [ ] CORS: Supabase + Vercel origins only
- [ ] Rate limiting on API routes (voice, image analysis)
- [ ] Environment variables in .env.example (no values)
- [ ] .gitignore covers .env*, node_modules, .next
- [ ] CSP headers configured
- [ ] HTTPS enforced (Vercel default)
- [ ] Photo uploads validated (type, size < 10MB)
- [ ] Error messages don't leak internals
- [ ] Anonymization verified — no PII in threat_reports

---

## Scalability Notes

**Bottlenecks (in order of concern):**
1. Threat aggregation queries — geospatial aggregation gets expensive at scale. Solution: materialized views, pre-computed regional summaries.
2. Photo storage — 10MB per photo, multiple per inspection. Solution: client-side compression before upload, progressive resolution.
3. Realtime subscriptions — Supabase Realtime has connection limits. Solution: channel-based subscriptions (per region, not per user).

---

## Decision Log

| Date | Decision | Alternatives Considered | Rationale | Decided By |
|------|----------|------------------------|-----------|-----------|
| 2026-03-29 | Next.js PWA over React Native | Expo/RN, Capacitor+Vite, Flutter | No App Store friction, one codebase, PWA adequate for v1 features, team familiarity | Patrick IV + Tier 5 |
| 2026-03-29 | Supabase over Firebase | Firebase, PlanetScale+Clerk, self-hosted PG | Real SQL for geospatial, RLS, Realtime, Storage, Auth — all-in-one | Patrick IV + Tier 5 |
| 2026-03-29 | Whisper over Web Speech API | Web Speech (free), Deepgram, AssemblyAI | Reliability on iOS, beekeeping vocabulary accuracy, reasonable cost | Patrick IV + Tier 5 |
| 2026-03-29 | pnpm over npm/bun | npm, bun, yarn | Strict dependencies, disk-efficient, mature tooling | Tier 5 |
