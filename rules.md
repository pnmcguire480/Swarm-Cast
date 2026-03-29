# CodeGlass — Rules File

Rules accumulate over time. Every rule represents a lesson learned.
Claude reads this file before generating code. Every rule is a constraint
that prevents known mistakes.

---

## How Rules Work

1. Claude generates code → the eval harness runs → the CodeGlass walkthrough explains the result
2. If something broke (or almost broke), a rule gets proposed
3. Patrick reviews the proposed rule and decides whether to add it here
4. On every future code generation, Claude reads this file first and follows every rule

---

## Rules

### Rule: No Service Role Key in Client Code
- **Do this:** Keep `SUPABASE_SERVICE_ROLE_KEY` in server-side code only (Edge Functions, API routes, scripts)
- **Don't do this:** Import or reference service role keys anywhere in `src/` client-facing code
- **Why:** The service role key bypasses all RLS policies. If it leaks to the browser, any user can read/write/delete any row in any table.
- **Stack:** Supabase
- **Source:** PALADIN quality references
- **Date:** 2026-03-23

### Rule: RLS on Every Public Table
- **Do this:** Enable Row Level Security on every table in the `public` schema and add at least one policy per table
- **Don't do this:** Leave tables without RLS — they're readable/writable by any authenticated (or anon) user
- **Why:** Supabase exposes every `public` table through PostgREST. Without RLS, the anon key grants full access.
- **Stack:** Supabase
- **Source:** PALADIN quality references
- **Date:** 2026-03-23

### Rule: Document All Env Vars in .env.example
- **Do this:** Maintain a `.env.example` with every env var the app references, with placeholder values and comments
- **Don't do this:** Let env vars accumulate undocumented
- **Why:** `process.env.MISSING_VAR` returns `undefined` at runtime, not a build error.
- **Stack:** Universal
- **Source:** PALADIN quality references
- **Date:** 2026-03-23

### Rule: No Console Statements in Production Code
- **Do this:** Remove `console.log`, `console.warn`, `console.debug` from production files. Use Sentry for error tracking.
- **Don't do this:** Ship debug logging
- **Why:** Exposes internals to devtools, clutters output, hides real errors.
- **Stack:** TypeScript
- **Source:** PALADIN quality references
- **Date:** 2026-03-23

### Rule: Always Check .gitignore for Secrets Files
- **Do this:** Verify `.env`, `.env.local`, `.env.production`, and `*secret*` files are in `.gitignore` before first commit
- **Don't do this:** Commit env files and try to remove later — git history preserves them forever
- **Why:** Once a secret hits git, it requires full history rewrite plus rotating every credential.
- **Stack:** Universal
- **Source:** PALADIN quality references
- **Date:** 2026-03-23

### Rule: Images Must Have Alt Attributes
- **Do this:** Every `<img>` must have `alt`. Decorative = `alt=""`. Meaningful = descriptive text.
- **Don't do this:** Omit `alt` — screen readers announce the filename
- **Why:** WCAG 2.1 Level A requirement. Breaks accessibility.
- **Stack:** HTML, React, JSX
- **Source:** PALADIN quality references
- **Date:** 2026-03-23

### Rule: Async Functions Need Error Boundaries
- **Do this:** Wrap async operations in try/catch or attach `.catch()` handlers. In React, pair with error boundaries.
- **Don't do this:** Fire async calls without handling rejection
- **Why:** Unhandled promise rejection = blank screen with no error message for the user.
- **Stack:** TypeScript, React
- **Source:** PALADIN quality references
- **Date:** 2026-03-23

### Rule: Offline-First Writes
- **Do this:** All data writes go to IndexedDB first, then sync to Supabase in background
- **Don't do this:** Write directly to Supabase and fail silently when offline
- **Why:** Beekeepers work in rural areas with no cell signal. Any write that requires connectivity is a broken feature.
- **Stack:** SwarmCast-specific
- **Source:** SwarmCast architecture decision
- **Date:** 2026-03-29

### Rule: Never Expose Individual Location in Aggregated Data
- **Do this:** Anonymize inspection data before it enters the threat_reports table. Blur coordinates to county centroid. Strip user_id.
- **Don't do this:** Include precise GPS coordinates or user identifiers in any data visible to other users
- **Why:** Beekeeper apiary locations are sensitive — theft, vandalism, and pesticide targeting are real risks.
- **Stack:** SwarmCast-specific
- **Source:** SwarmCast privacy requirement
- **Date:** 2026-03-29

### Rule: 48px Minimum Touch Targets
- **Do this:** All interactive elements must be at least 48x48px
- **Don't do this:** Use standard 32px or 36px touch targets
- **Why:** Beekeepers wear gloves. Standard mobile touch targets are too small. WCAG says 44px; we go bigger.
- **Stack:** SwarmCast UI
- **Source:** SwarmCast UX requirement (ART.md)
- **Date:** 2026-03-29
