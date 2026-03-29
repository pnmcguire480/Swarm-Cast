# SCENARIOS.md — User Journeys and Flows

> How users move through SwarmCast. Step by step, screen by screen.

---

## Core Scenarios

### [SC-001] Voice Hive Inspection (Happy Path)

**User:** Working beekeeper (gloves on, at the hive)
**Goal:** Log a complete inspection using voice
**Entry Point:** Dashboard → "Inspect" tab → hive selection
**Preconditions:** User has set up at least one apiary with hives
**Related Chunk:** Chunk 1 — HiveLog

#### Happy Path

1. User taps "Inspect" in bottom nav
2. App shows apiary picker (if multiple) → user taps apiary
3. App shows hive list for that apiary → user taps hive
4. Inspection screen loads with big voice button in center
5. User taps voice button → button turns red, pulsing, recording starts
6. User speaks: "Queen seen, marked blue, good laying pattern. About seven frames of brood, solid. Six frames of honey, two pollen. Bees are calm. Did a sugar shake, got four mites out of 300 bees. Added a honey super."
7. Real-time transcript appears on screen as user speaks
8. User taps voice button again → recording stops
9. AI parses transcript into structured fields:
   - Queen: seen, marked (blue), laying pattern: solid
   - Brood: 7 frames, solid pattern
   - Stores: 6 honey, 2 pollen
   - Temperament: calm
   - Mite count: 4/300 (1.3%) — Sugar Shake — **SAFE** (green)
   - Actions: added honey super
10. Summary card shows all parsed fields with edit buttons
11. User reviews — taps "Save Inspection"
12. Data saves to local storage → background sync to Supabase
13. Confirmation: "Inspection saved. Synced." (or "Saved offline. Will sync when connected.")
14. User returns to hive detail showing new inspection in timeline

#### Sad Path(s)

- **Voice doesn't parse a field:** Unparsed text goes to "Notes." User can manually fill the field.
- **User says hive number that doesn't exist:** App prompts "I don't recognize Hive 12. Did you mean Hive 2, or add a new hive?"
- **No microphone permission:** App shows "Enable microphone in Settings to use voice logging" with a direct link. Manual entry still works.
- **Whisper API is down/unreachable:** Falls back to on-device Web Speech API (lower quality). If that fails too, shows "Voice unavailable — use manual entry" and presents the form.

#### Edge Cases

- User speaks in fragments across multiple recordings (start/stop/start)
- User speaks weather info ("it's about 75 and sunny") — AI captures it
- User mentions actions on the WRONG hive ("oh wait, that was Hive 3") — needs edit flow
- Very short inspection ("queen seen, no issues, added a super") — app should accept brevity
- User records but says nothing useful — app should handle gracefully

#### State Changes

- **Before:** Hive has N inspections
- **After:** Hive has N+1 inspections. Last inspection date updated. Mite trend data updated. If mite count exceeds threshold, ThreatMap receives anonymized data point.

---

### [SC-002] Checking the Threat Map

**User:** Beekeeper at home, preparing for upcoming inspections
**Goal:** See what threats are active in their area
**Entry Point:** Dashboard → "Map" tab
**Preconditions:** User is authenticated, has location set
**Related Chunk:** Chunk 2 — ThreatMap

#### Happy Path

1. User taps "Map" in bottom nav
2. Map loads centered on user's primary apiary location
3. Heatmap overlay shows mite levels by region (county-level granularity)
4. Color-coded markers show disease reports, pesticide events, colony losses
5. User's own apiaries shown as pins (only visible to them)
6. Bottom sheet shows "Your Area Summary":
   - "Mite levels: ELEVATED in Jefferson County (avg 3.2% from 12 reports this week)"
   - "1 AFB report in Belmont County (15 miles east) — 3 days ago"
7. User taps the AFB marker → detail card: date, county, severity, source count (never individual beekeeper)
8. User drags time slider to see how mite levels changed over the last month
9. User taps bell icon to set alert radius (e.g., 25 miles)

#### Sad Path(s)

- **No data in user's area:** "No reports yet in your area. Be the first — log an inspection!"
- **Map tiles fail to load:** Show data overlay on a simple outline map
- **User is offline:** Show cached version with "Last updated X hours ago"

#### Edge Cases

- New user with no inspections yet — map should still show regional data from other beekeepers
- User zooms out to state/national level — data aggregation must scale
- Two reports in same county same day — deduplicate display, aggregate

---

### [SC-003] AI Frame Analysis (CamScan)

**User:** Beekeeper inspecting hive, holding a frame
**Goal:** Photograph a frame and get AI analysis for mites, brood health, queen
**Entry Point:** During inspection → camera icon, or "Scan" tab
**Preconditions:** Camera permission granted
**Related Chunk:** Chunk 3 — CamScan

#### Happy Path

1. User pulls a frame from the hive
2. Taps camera icon on inspection screen (or opens Scan tab)
3. Camera viewfinder opens — overlay text: "Hold frame steady, capture both sides"
4. User taps shutter (48px+ button)
5. Photo captured, preview shown with "Analyze" button
6. User taps "Analyze" → loading spinner (5-10 seconds)
7. Results overlay on photo:
   - Mite detection: "3 Varroa mites detected on visible cells (confidence: 87%)"
   - Brood pattern: "Solid brood pattern — healthy (confidence: 92%)"
   - Queen: "Queen not detected in this frame"
8. Banner: "AI analysis is advisory. Always verify manually."
9. User can save analysis to current inspection or retake

#### Sad Path(s)

- **Blurry photo:** "Image too blurry for analysis. Hold steady and retake."
- **AI can't determine anything:** "Unable to analyze this image. Try a clearer photo of the frame face."
- **No connectivity:** "Photo saved. Analysis will run when connected."

---

### [SC-004] Setting Up for First Time

**User:** Brand-new beekeeper who just installed the app
**Goal:** Get set up and log their first inspection
**Entry Point:** App install → first launch
**Preconditions:** None
**Related Chunk:** Chunk 1 — HiveLog (setup portion)

#### Happy Path

1. Welcome screen: "SwarmCast — Every inspection is a broadcast."
2. "Get started" → email input for magic link (or Google/Apple sign-in)
3. Magic link sent → user taps link in email → authenticated
4. Setup wizard (3 steps):
   - Step 1: "What's your name?" + "Where are you located?" (county/state picker or GPS auto-detect)
   - Step 2: "Set up your first apiary" — name it, confirm location on map
   - Step 3: "How many hives?" — add hives with names/numbers
5. "You're ready! Log your first inspection."
6. App goes to dashboard with the apiary and hives visible

#### First Impression Questions

- Within 5 seconds: "This helps me track my hives and see threats" — yes (tagline on welcome screen)
- Within 30 seconds: Signing up — yes (magic link, no password)
- Within 2 minutes: Set up and ready to inspect — yes (3-step wizard)
- Account required to do anything? Yes, but setup is < 2 minutes
- Come back tomorrow? Dashboard shows their apiaries, prompts first inspection

---

### [SC-005] Tracking Certification Progress

**User:** Beekeeper working toward EAS Master Beekeeper
**Goal:** See what requirements remain and when the next exam is
**Entry Point:** Dashboard → "Certify" tab or "More" → Certification
**Preconditions:** User has selected a certification program to track
**Related Chunk:** Chunk 4 — HiveMaster

#### Happy Path

1. User taps "Certify" tab
2. Progress dashboard shows:
   - Current level: Certified Beekeeper (EAS)
   - Target: Journeyman
   - Progress: 60% (4 of 7 requirements met)
3. Requirements checklist:
   - [x] Hold Certified level for 1+ year
   - [x] Completed advanced written study
   - [x] Attended 2 EAS conferences
   - [ ] Pass Journeyman written exam
   - [ ] Pass practical/lab exam
   - [x] Documented 50+ inspections (auto-counted from HiveLog!)
   - [ ] Mentor sign-off
4. "Next Exam" card: "EAS 2026 Conference — Ithaca, NY — August 3-7, 2026. Registration deadline: June 15."
5. User taps a requirement → detail view with resources, study links, notes field
6. Convention history tab shows past EAS conferences (2020-2025) with locations

---

### [SC-006] Swarm Alert (Future — P2)

**User:** Homeowner found bees swarming on their mailbox
**Goal:** Alert local beekeepers for rescue
**Entry Point:** Feed tab → "Report Swarm" button
**Preconditions:** User is authenticated (could be non-beekeeper with basic account)
**Related Chunk:** Chunk 6 — SwarmFeed

#### Happy Path

1. User taps "Report Swarm" in feed
2. Photo prompt → user takes photo of swarm
3. GPS auto-captures location (or user pins on map)
4. Quick details: size estimate (small/medium/large), height, accessibility
5. Post goes live in regional feed + appears on ThreatMap as swarm marker
6. Nearby beekeepers get push notification: "Swarm reported 3 miles from your apiary"
7. Beekeeper responds "Claiming" → status updates to "Claimed by [beekeeper]"
8. Beekeeper captures swarm → marks "Captured"
9. Data point logged: swarm location, date, season, outcome

---

## Error and Recovery Scenarios

### [SC-ERR-001] Network Failure During Inspection

- **During:** Voice inspection logging (SC-001)
- **User sees:** Normal inspection flow — no visible difference
- **Recovery:** All data saves to IndexedDB. Sync icon shows "offline" indicator. When connectivity returns, background sync runs automatically. If sync conflicts (same hive inspected on two devices), most-recent-wins with both versions preserved in history.
- **Data loss risk:** Zero — offline-first architecture guarantees local persistence

### [SC-ERR-002] Voice Transcription Failure

- **During:** Voice recording (SC-001, step 6-8)
- **User sees:** "Voice transcription unavailable. Your recording was saved." + option to retry or switch to manual entry
- **Recovery:** Audio file saved locally. Can be re-submitted for transcription later. Manual form always available as fallback.

### [SC-ERR-003] Photo Upload Failure

- **During:** CamScan analysis (SC-003)
- **User sees:** "Photo saved. Analysis will run when connected."
- **Recovery:** Photo stored locally with inspection. Queued for upload and analysis. Results appear retroactively.

---

## Scenario Coverage Matrix

| SPEC Chunk | User Story | Scenario ID | Status |
|-----------|-----------|-------------|--------|
| Chunk 1 — HiveLog | Voice inspection logging | SC-001 | [x] Complete |
| Chunk 1 — HiveLog | First-time setup | SC-004 | [x] Complete |
| Chunk 2 — ThreatMap | View regional threats | SC-002 | [x] Complete |
| Chunk 3 — CamScan | AI frame analysis | SC-003 | [x] Complete |
| Chunk 4 — HiveMaster | Certification tracking | SC-005 | [x] Complete |
| Chunk 5 — DataBridge | Researcher data access | — | [ ] Draft needed |
| Chunk 6 — SwarmFeed | Swarm alert | SC-006 | [x] Complete |
| — | Offline sync recovery | SC-ERR-001 | [x] Complete |
| — | Voice failure | SC-ERR-002 | [x] Complete |
| — | Photo failure | SC-ERR-003 | [x] Complete |
