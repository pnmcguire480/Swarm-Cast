# SPEC.md — Product Specification

> This is the single source of truth for WHAT SwarmCast does and WHO it's for. ARCHITECTURE.md covers HOW.

---

## Product Overview

- **Name:** SwarmCast
- **Tagline:** Every inspection is a broadcast. Every beekeeper is a sensor.
- **Problem:** Colony losses average 30-50% annually. The data that could help — mite counts, disease sightings, pesticide events — is trapped in notebooks and annual surveys that arrive months too late. Beekeepers can't see threats coming until they've already lost colonies.
- **Solution:** SwarmCast turns individual hive inspections into nodes on a real-time threat intelligence network. Voice-first logging makes data entry effortless in the field. AI aggregates the data into a living threat map that beekeepers and university researchers can act on immediately.
- **Core Value Proposition:** The only beekeeping platform where your inspection data protects your neighbors and your neighbors' data protects you. Real-time collective intelligence, not annual retrospective surveys.

---

## Target Users

### Primary User — The Working Beekeeper

- **Who:** Hobbyist to sideliner beekeeper managing 2-50 hives across 1-5 apiaries
- **Context:** In the field during inspections (gloves on, hands sticky), at home reviewing data, at club meetings sharing observations
- **Technical Literacy:** Can use a smartphone. May struggle with complex apps. Many are 50-70+ years old.
- **Current Workaround:** Paper notebooks, memory, Excel spreadsheets, Facebook group posts
- **What They Care About:** Keeping colonies alive. Speed of data entry. Seeing what's happening in their area. Not losing another winter.

### Secondary Users

| User Type | Context | What They Care About |
|-----------|---------|---------------------|
| University researcher | Lab/office, analyzing population-level data | Standardized data, large sample sizes, geographic coverage, real-time access |
| Beekeeping association officer | Organizing events, coordinating swarm calls, running certification | Member engagement, event management, swarm coordination |
| New/aspiring beekeeper | Learning, seeking mentorship, studying for certification | Education, finding local clubs, certification progress tracking |
| Commercial beekeeper (50+ hives) | Managing at scale, pollination contracts | Efficiency, fleet management, compliance documentation |

### Anti-Users (Not For)

- Casual "save the bees" supporters who don't keep hives (no gamification/social-only features)
- Pest control companies (they kill bees; SwarmCast rescues them)
- Honey commodity traders (this isn't a commodity exchange)

---

## User Stories

### P0 — MVP (Must Have to Ship)

- [ ] As a beekeeper, I want to log a hive inspection using voice so that I can record data without removing my gloves.
- [ ] As a beekeeper, I want to see my inspection history per hive so that I can track colony health over time.
- [ ] As a beekeeper, I want to see a threat map showing mite levels, disease reports, and hazards in my area so that I can prepare before problems reach my apiary.
- [ ] As a beekeeper, I want to record my mite count with method and get an immediate assessment (safe/warning/treat) so that I know whether to act.
- [ ] As a beekeeper, I want the app to work offline and sync when I have signal so that I can use it at remote apiaries.
- [ ] As a new user, I want to set up my apiaries and hives quickly so that I can start logging on my first visit.

### P1 — Important (Ship Soon After MVP)

- [ ] As a beekeeper, I want to take a photo of my frames and get AI analysis for mite presence, brood health, and queen spotting so that I catch problems I might miss.
- [ ] As a beekeeper, I want to see what other beekeepers in my county are reporting (aggregated/anonymized) so that I can spot regional trends.
- [ ] As a beekeeper, I want to track my progress toward Master Beekeeper certification (EAS/OSBA) so that I know what requirements remain.
- [ ] As a beekeeper, I want to see upcoming convention dates, locations, and which certification exams are offered so that I can plan ahead.
- [ ] As a researcher, I want to access anonymized, standardized inspection data from a region so that I can study disease spread patterns in real time.

### P2 — Nice-to-Have

- [ ] As a beekeeper, I want to post and respond to swarm alerts in my area so that swarms get rescued, not exterminated.
- [ ] As a beekeeper, I want to log what products I harvest from each hive (honey, wax, propolis, pollen) with batch traceability so that I have production records.
- [ ] As a beekeeper, I want weather data auto-attached to my inspections so that I can correlate conditions with colony behavior.
- [ ] As a club officer, I want a communication channel for my local association so that we can stop relying on Facebook.
- [ ] As a beekeeper, I want to export my data in formats compatible with BIP surveys and COLOSS questionnaires so that I can contribute to research.

### P3 — Future / Stretch

- [ ] As a beekeeper, I want a mutual aid hub where I can request help, offer equipment, or coordinate with nearby keepers so that we support each other.
- [ ] As a beekeeper, I want to manage pollination service contracts (crops, dates, hive counts, payments) so that I can run that side of my operation.
- [ ] As a beekeeper, I want swarm prediction alerts based on my hive data patterns so that I can prevent or prepare for swarms.
- [ ] As a commercial beekeeper, I want fleet-level dashboards across 50+ hives so that I can manage at scale.

---

## Feature Map

### Chunk 1 — HiveLog (Voice-First Inspection Logging)

**Goal:** Let a beekeeper complete a full hive inspection log using only their voice, in under 2 minutes.
**Priority:** P0
**Dependencies:** None
**Estimated Complexity:** [x] Complex (week+)
**Assigned Tier:** Tier 4 (Builder)

**Features:**
- [ ] Voice input with real-time transcription
- [ ] AI parsing of natural speech into structured inspection fields
- [ ] Manual fallback — tap/type entry for each field
- [ ] Apiary and hive selection (with quick setup for new apiaries/hives)
- [ ] Inspection summary card after logging
- [ ] Inspection history per hive (timeline view)
- [ ] Offline storage with background sync
- [ ] Mite count calculator (input count + method → percentage → assessment)
- [ ] Weather auto-capture at inspection time
- [ ] Photo attachment per inspection

**Acceptance Criteria:**
- [ ] User can complete a full inspection log via voice in under 2 minutes
- [ ] All standard inspection fields are captured (queen, brood, stores, pests, actions)
- [ ] Data persists offline and syncs when connectivity returns
- [ ] Inspection history is viewable per hive with date filtering
- [ ] Mite count entry produces immediate safe/warning/treat assessment

**Notes:** This is the foundation. Every other feature depends on inspections being logged. Voice-first is non-negotiable — the whole thesis is that beekeepers can't use touchscreens in the field.

---

### Chunk 2 — ThreatMap (Real-Time Scourge Tracking)

**Goal:** Aggregate inspection data into a geographic threat visualization that shows mite levels, disease reports, and hazards spreading in real time.
**Priority:** P0
**Dependencies:** Chunk 1 (needs inspection data to display)
**Estimated Complexity:** [x] Complex (week+)
**Assigned Tier:** Tier 4 (Builder)

**Features:**
- [ ] Map view showing heatmap of mite levels by region
- [ ] Disease outbreak markers (AFB, EFB, Nosema, etc.)
- [ ] Pesticide event reporting and display
- [ ] Colony loss reports
- [ ] Time slider — see how threats spread over weeks/months
- [ ] "My area" alert radius (notify when threats approach your apiaries)
- [ ] Data anonymization — individual apiaries never identified on public map
- [ ] Regional summary dashboard (county, state, national rollup)

**Acceptance Criteria:**
- [ ] Map displays aggregated threat data within 5 minutes of inspection submission
- [ ] Individual beekeeper locations are never visible to other users
- [ ] Alerts fire when threat levels rise within user's configured radius
- [ ] Historical playback shows threat movement over time

**Notes:** This is the killer feature. Nobody else does this. The map is only as good as the data flowing into it — HiveLog adoption drives ThreatMap value.

---

### Chunk 3 — CamScan (AI Visual Inspection)

**Goal:** Let beekeepers photograph frames and get AI-powered analysis for mite presence, brood health, and queen identification.
**Priority:** P1
**Dependencies:** Chunk 1 (photos attach to inspections)
**Estimated Complexity:** [x] Complex (week+)
**Assigned Tier:** Tier 4/5 (requires ML pipeline decisions)

**Features:**
- [ ] Camera integration — photograph frames in-app
- [ ] AI mite detection on capped brood (no bees harmed)
- [ ] AI brood pattern assessment (solid, spotty, failing)
- [ ] AI queen spotting assistance (highlight likely queen location)
- [ ] Disease visual indicators (AFB ropiness, chalkbrood mummies, DWV wings)
- [ ] Confidence scores on all AI assessments
- [ ] Photo annotation — user can mark up and add notes
- [ ] Photo history per hive

**Acceptance Criteria:**
- [ ] Camera launches and captures in under 3 seconds
- [ ] AI analysis returns results within 10 seconds
- [ ] Mite detection accuracy exceeds manual counting for equivalent sample
- [ ] False positive rate for disease detection is below 10%
- [ ] All AI results include confidence percentage and "verify manually" warning

**Notes:** This is the moonshot feature. Start with mite detection (most impactful, most data available for training). Queen spotting and disease detection follow. Consider partnering with university labs that have labeled image datasets.

---

### Chunk 4 — HiveMaster (Certification Tracker)

**Goal:** Track progress toward Master Beekeeper certification (EAS and OSBA programs) including requirements, exams, conventions, and study resources.
**Priority:** P1
**Dependencies:** None (standalone)
**Estimated Complexity:** [x] Medium (days)
**Assigned Tier:** Tier 4 (Builder)

**Features:**
- [ ] EAS certification progress tracker (Certified → Journeyman → Master → Master Craftsman)
- [ ] OSBA certification progress tracker
- [ ] Requirements checklist per level (auto-calculated completion percentage)
- [ ] Convention calendar — dates, locations, registration deadlines
- [ ] Historical convention locations (EAS, OSBA, ABF)
- [ ] Which certification exams are offered at each convention
- [ ] Study resource links per certification level
- [ ] Mentor matching (connect aspiring beekeepers with certified masters)
- [ ] Notification reminders for registration deadlines and exam dates

**Acceptance Criteria:**
- [ ] All EAS and OSBA certification levels are accurately represented
- [ ] Requirements for each level are correct and verifiable
- [ ] Convention dates update yearly (manual or scraped)
- [ ] User can track requirements across both EAS and OSBA simultaneously
- [ ] Progress percentage is calculated from completed requirements

**Notes:** Convention locations vary every year — need a system for updating. Consider scraping EAS/OSBA sites or maintaining a simple admin-updated list. The mentor matching feature connects experienced beekeepers with learners — builds community.

---

### Chunk 5 — DataBridge (University Research Hub)

**Goal:** Provide researchers standardized, anonymized, real-time access to aggregated inspection data with proper consent and data governance.
**Priority:** P1
**Dependencies:** Chunk 1 (data source), Chunk 2 (aggregation layer)
**Estimated Complexity:** [x] Complex (week+)
**Assigned Tier:** Tier 5 (Strategist) for design, Tier 4 for build

**Features:**
- [ ] Researcher dashboard with configurable queries (region, date range, metrics)
- [ ] Standardized data export (CSV, JSON, API)
- [ ] BIP-compatible format export
- [ ] COLOSS questionnaire format export
- [ ] Data consent management — beekeepers opt in/out per dataset
- [ ] Anonymization engine — no individual beekeeper or apiary identifiable
- [ ] Real-time data feeds via API
- [ ] Data quality scoring (inspections with more fields = higher quality)

**Acceptance Criteria:**
- [ ] No individual beekeeper or apiary can be identified from exported data
- [ ] Export formats pass validation against BIP and COLOSS schemas
- [ ] Researchers can query by region, date range, and metric type
- [ ] Beekeepers can see who has accessed their (anonymized) data

**Notes:** This is where SwarmCast becomes more than an app — it becomes infrastructure. If universities adopt SwarmCast as a data source, the network effect becomes self-reinforcing.

---

### Chunk 6 — SwarmFeed (Community & Communication)

**Goal:** Replace Facebook groups with a purpose-built communication layer for beekeeping associations, local clubs, and the broader community.
**Priority:** P2
**Dependencies:** Chunk 1 (user accounts)
**Estimated Complexity:** [x] Complex (week+)
**Assigned Tier:** Tier 4 (Builder)

**Features:**
- [ ] Regional feed — posts from beekeepers in your area
- [ ] Club/association channels (OSBA, county clubs)
- [ ] Swarm alert posts with GPS and photos
- [ ] Equipment marketplace (buy/sell/free)
- [ ] Help requests (someone's down, needs help with hives)
- [ ] Equipment salvage posts (beekeeper passed — gear available)
- [ ] Event calendar (club meetings, field days, conferences)
- [ ] Threaded discussions

**Acceptance Criteria:**
- [ ] Users can post to regional and club feeds
- [ ] Swarm alerts show on both the feed and the ThreatMap
- [ ] Posts are moderated (spam/abuse prevention)
- [ ] Club officers can manage their channel

**Notes:** This is the mutual aid hub. Start simple — regional feed + swarm alerts. Don't build a full social network. The value is coordination, not content consumption.

---

## Content / Data Model

| Entity | Description | Key Fields | Owned By |
|--------|------------|-----------|----------|
| **User** | Beekeeper account | id, name, email, location (county/state), certifications, data_consent_level | User |
| **Apiary** | Physical location of hives | id, user_id, name, lat/lng, county, state, hive_count | User |
| **Hive** | Individual colony/hive | id, apiary_id, name/number, type (Langstroth/Top-bar/Warre/Horizontal), status (active/dead/sold/combined), queen_info | User |
| **Inspection** | Single hive inspection record | id, hive_id, date, weather, queen_status, brood_assessment, population, stores, temperament, health_pests, actions_taken, mite_count, mite_method, notes, voice_transcript, photos[] | User |
| **ThreatReport** | Aggregated threat data point | id, region, date, threat_type (mite/disease/pesticide/loss), severity, source_count (# inspections contributing), anonymized | System |
| **CertificationProgress** | User's cert tracking | id, user_id, program (EAS/OSBA), current_level, requirements_completed[], target_level, notes | User |
| **Convention** | Conference/convention event | id, organization (EAS/OSBA/ABF), year, location, dates, registration_deadline, exams_offered[], url | System |
| **SwarmAlert** | Swarm sighting/capture | id, user_id, lat/lng, status (reported/claimed/captured/gone), photos[], notes, timestamp | User |
| **HarvestBatch** | Product batch record | id, hive_ids[], product_type, quantity, harvest_date, floral_source, moisture_content, color_class, notes | User |
| **Post** | Community feed post | id, user_id, channel, type (discussion/swarm_alert/help_request/equipment), content, photos[], location | User |

---

## Pages / Views / Screens

| View | Purpose | Key Components | Auth? | Priority |
|------|---------|---------------|-------|----------|
| **Onboarding** | First-time setup — name, location, apiaries, hives | Step wizard, voice option | Yes | P0 |
| **Dashboard** | Overview — recent inspections, alerts, threat summary | Cards, mini-map, quick actions | Yes | P0 |
| **Inspect** | Log an inspection (voice or manual) | Voice recorder, form fields, hive picker, camera | Yes | P0 |
| **Hive Detail** | Single hive — inspection timeline, health trend | Timeline, charts, photos, queen info | Yes | P0 |
| **Apiary View** | All hives at one location | Hive cards, apiary stats | Yes | P0 |
| **ThreatMap** | Geographic threat visualization | Map, heatmap, filters, time slider | Yes | P0 |
| **CamScan** | AI photo analysis | Camera, AI overlay, results card | Yes | P1 |
| **Certification** | Master Beekeeper progress | Progress bars, checklists, calendar | Yes | P1 |
| **Conventions** | Conference dates/locations | Calendar, map, registration links | Yes | P1 |
| **DataBridge** | Researcher dashboard | Query builder, export, charts | Yes (researcher role) | P1 |
| **Feed** | Community posts | Post list, compose, filters | Yes | P2 |
| **Profile** | User settings, data consent | Forms, toggles | Yes | P0 |

---

## Non-Functional Requirements

- **Performance:** Inspection logging < 500ms save. Map renders in < 2s. Voice transcription is real-time.
- **Accessibility:** WCAG 2.1 AA. Large touch targets (gloved hands). High contrast for outdoor use.
- **Offline Support:** Full inspection logging offline. Sync queue with conflict resolution. Map caches last-known state.
- **Responsive:** Mobile-first. Optimized for iPhone. Tablet and desktop supported.
- **Security:** Auth required for all data. Row-level security on all user data. API keys for researcher access.
- **Privacy:** Beekeepers own their data. Opt-in for data sharing. Anonymization before any aggregation. No individual apiary visible to other users without explicit consent.
- **i18n:** English first. Spanish (significant beekeeper population in U.S.). Extensible for other languages.

---

## Explicitly Out of Scope (v1)

1. **E-commerce / storefront** — SwarmCast is not a honey store
2. **Hive sensor hardware integration** — BroodMinder/Arnia can be a future partnership, not v1
3. **Pollination contract management** — future feature, not MVP
4. **Social media features** (likes, followers, viral content) — this is a tool, not a social network
5. **Bee genetics / breeding tracking** — specialty feature for later
6. **Automated treatment recommendations** — liability concern; show data, don't prescribe
7. **Personal brand websites** — beekeepers' business sites are separate from SwarmCast
8. **Payment processing** — no transactions in v1

---

## Success Metrics

| Metric | Target (Year 1) | How Measured |
|--------|-----------------|-------------|
| Registered beekeepers | 500 in Ohio | User signups |
| Inspections logged per month | 2,000+ | Database count |
| ThreatMap coverage | 50%+ of Ohio counties reporting | Geographic spread |
| University partnerships | 2+ (OSU + 1 other) | Signed data agreements |
| Offline reliability | 99% — zero data loss from sync failures | Error tracking |
| Inspection completion via voice | 60%+ of inspections use voice | Analytics |

---

## Competitive / Prior Art

| Name | What It Does | What's Good | What's Missing | Link |
|------|-------------|-------------|----------------|------|
| HiveTracks | Hive management + research partnerships | Mature, decent UI | No voice, no real-time threat map, no AI | hivetracks.com |
| BroodMinder | Hardware sensors + app | Weight/temp data, citizen science | Requires hardware, no inspection logging | broodminder.com |
| Apiary Book | Mobile hive logging | Simple, available | Basic, no community, no analytics | app stores |
| Arnia | Commercial remote monitoring | Acoustics, professional-grade | Expensive, no community features | arnia.co.uk |
| BeeInformed Partnership | Annual surveys + research | Largest U.S. loss dataset | Annual (not real-time), not a tool | beeinformed.org |

---

## Open Questions

- [ ] Voice transcription: Web Speech API (free, browser-dependent) vs. Whisper API (paid, reliable, offline-capable)?
- [ ] AI image analysis: build custom model vs. fine-tune existing vision model vs. partner with university lab?
- [ ] Data sharing governance: how granular should opt-in consent be? Per-inspection? Per-field? Per-dataset?
- [ ] Convention data: manual updates vs. web scraping vs. partnership with EAS/OSBA for official data feed?
- [ ] Monetization: freemium? Grant-funded? University licensing? Premium features for commercial beekeepers?

---

## Revision History

| Date | Change | Decided By | Rationale |
|------|--------|-----------|-----------|
| 2026-03-29 | Initial spec — full scope from audit and context sessions | Patrick IV + Tier 5 | Reformed from empty scaffold. Incorporates Mar 2 vision + real-time threat mapping + mutual aid direction. |
