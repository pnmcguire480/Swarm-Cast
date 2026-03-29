# CODEGUIDE.md — Code Conventions and Standards

> Check this file before writing any code for SwarmCast.

---

## Language and Runtime

- **Primary Language:** TypeScript
- **Language Version:** ES2022+ target, TypeScript 5.x strict mode
- **Runtime:** Node.js 20+
- **Strict Mode:** Yes — `"strict": true` in tsconfig.json

---

## File and Folder Conventions

### Naming

| Type | Convention | Example |
|------|-----------|---------|
| Folders | kebab-case | `components/`, `hive-detail/` |
| Component files | PascalCase.tsx | `InspectionCard.tsx`, `VoiceButton.tsx` |
| Utility files | camelCase.ts | `formatDate.ts`, `parseMiteCount.ts` |
| Type files | camelCase.ts | `inspection.ts`, `hive.ts` |
| Test files | [name].test.ts(x) | `InspectionCard.test.tsx` |
| Hook files | use[Name].ts | `useVoice.ts`, `useOffline.ts` |
| Constants | camelCase.ts | `routes.ts`, `thresholds.ts` |
| API routes | route.ts (Next.js convention) | `src/app/api/voice/route.ts` |

### Where Things Go

| Type of Code | Location | Notes |
|-------------|----------|-------|
| Page / Route components | `src/app/[module]/page.tsx` | Next.js App Router convention |
| Reusable UI components | `src/components/ui/` | Buttons, cards, inputs — module-agnostic |
| Module-specific components | `src/components/[module]/` | InspectionForm, ThreatHeatmap |
| Business logic / services | `src/lib/[domain]/` | supabase/, ai/, offline/, threats/ |
| Custom hooks | `src/hooks/` | useVoice, useOffline, useCamera |
| Type definitions | `src/types/` | One file per entity domain |
| Utility functions | `src/utils/` | Pure functions, no side effects |
| API route handlers | `src/app/api/[resource]/route.ts` | Next.js API routes |
| Database migrations | `supabase/migrations/` | Timestamped SQL files |
| Tests | `tests/[unit|integration|e2e]/` | Mirror src structure |
| Static assets | `public/` | Images, icons, manifest |

### Import Order

```
1. React / Next.js imports
2. Third-party libraries
3. Internal lib/ imports
4. Internal components/ imports
5. Internal hooks/ imports
6. Internal types/ imports
7. Relative imports (./same-directory)
```

Biome enforces this automatically.

---

## Naming Conventions

| Element | Convention | Example |
|---------|-----------|---------|
| Variables | camelCase | `miteCount`, `isRecording` |
| Functions | camelCase, verb-first | `parseTranscript()`, `saveToDB()` |
| Components | PascalCase | `InspectionCard`, `VoiceButton` |
| Constants | SCREAMING_SNAKE | `MAX_MITE_THRESHOLD`, `SYNC_INTERVAL_MS` |
| Types / Interfaces | PascalCase | `Inspection`, `HiveStatus` |
| Enums | PascalCase (members too) | `ThreatLevel.Critical` |
| Database tables | snake_case plural | `inspections`, `hive_photos` |
| Database columns | snake_case | `mite_count`, `created_at` |
| API routes | kebab-case | `/api/voice-transcribe`, `/api/threat-data` |
| Environment variables | SCREAMING_SNAKE | `SUPABASE_SERVICE_ROLE_KEY` |
| Git branches | type/short-description | `feat/voice-inspection`, `fix/offline-sync` |

---

## Code Style Rules

### General

- **Max line length:** 100 (soft — Biome handles wrapping)
- **Indentation:** 2 spaces (tabs forbidden)
- **Trailing commas:** Always (ES5+)
- **Semicolons:** Always
- **Quotes:** Double quotes (Biome default)
- **Bracket style:** Same line (K&R)

### Functions

- **Prefer:** Arrow functions for callbacks/inline, function declarations for top-level/exported
- **Max parameters:** 3 before extracting to an options object
- **Return type annotations:** Required on exported functions, optional on internal
- **Error handling:** try/catch at boundaries, Result-pattern for business logic

### Components

- **Component style:** Functional only. No class components.
- **Props:** TypeScript interface, destructured in function signature
- **State:** useState for local, React Context for auth/theme, TanStack Query for server state
- **Event handlers:** `handle` prefix: `handleTap`, `handleVoiceStart`, `handleSave`

### Types

- **Prefer:** `type` for unions/intersections/primitives, `interface` for object shapes (extensible)
- **Strict null checks:** Yes
- **`any` usage:** Forbidden. Use `unknown` and narrow.
- **Enums vs unions:** Prefer string unions for simple cases, enums for 4+ options with associated logic

---

## Comment Standards

```typescript
// WHY comments — explain reasoning, not mechanics
// TODO: description — tracked, planned for resolution
// FIXME: description — broken, fix before shipping
// HACK: description — intentional shortcut, explain when to fix
```

**Do:**
- Comment non-obvious beekeeping domain logic
- Explain mite threshold calculations
- Reference SPEC.md chunk numbers when implementing features

**Don't:**
- Comment obvious code
- Leave commented-out code (git has history)
- Write paragraphs — if it needs that much explanation, the code is too complex

---

## Error Handling

- **Strategy:** try/catch at service boundaries (API calls, Supabase, AI). Components use error boundaries.
- **User-facing errors:** Plain language. "Couldn't save your inspection. It's stored safely on your device and will sync when you're back online."
- **Logging:** Sentry for production errors. No console.log in production.
- **Sensitive data:** Never include user email, location coordinates, or API keys in error messages.

---

## Git Workflow

### Branch Strategy

- **Main branch:** `main` — always deployable
- **Feature branches:** `feat/[short-description]`
- **Bug fixes:** `fix/[short-description]`
- **Hotfixes:** `hotfix/[short-description]`

### Commit Message Format

```
type(scope): short description

[optional body]
```

**Types:** `feat`, `fix`, `refactor`, `docs`, `style`, `test`, `chore`, `build`
**Scopes:** `hivelog`, `threatmap`, `camscan`, `hivemaster`, `databridge`, `feed`, `auth`, `ui`, `offline`

**Examples:**
```
feat(hivelog): add voice inspection recording
fix(offline): resolve sync conflict on duplicate inspections
docs(spec): update mite threshold calculation
test(threatmap): add aggregation query unit tests
```

### Commit Discipline

- One logical change per commit
- Never commit broken code to main
- Never commit .env files or API keys
- Write commits so `git log --oneline` tells a story

---

## Testing Standards

- **Unit/Integration:** Vitest
- **E2E:** Playwright
- **Coverage target:** 80% statements, 70% branches for business logic
- **Test file location:** `tests/unit/`, `tests/integration/`, `tests/e2e/`
- **Test naming:** `describe("[Module/Function]", () => { it("should [behavior]", ...) })`

### What to Test

- Mite count parsing and assessment logic — always
- Voice transcript → structured data parsing — always
- Offline sync queue behavior — always
- Threat aggregation calculations — always
- User-facing component interactions — always

### What NOT to Test

- Supabase SDK internals
- Whisper API accuracy (that's OpenAI's problem)
- Tailwind class output
- Anything in SNIFFTEST.md

---

## Dependency Rules

- **Before adding:** Is there a built-in or existing solution?
- **Prefer:** Smaller packages. date-fns over moment. idb over localforage.
- **Avoid:** jQuery, lodash (use native Array methods), any package > 50KB that has a lighter alternative
- **Audit:** Before every deploy (`pnpm audit`)

---

## Patterns to Follow

### Pattern: Offline-First Write

**When to use:** Every data write (inspections, settings, photos)
```typescript
// Always write to IndexedDB first, then sync
async function saveInspection(data: Inspection) {
  await offlineStore.put("inspections", data);
  if (navigator.onLine) {
    await syncToSupabase(data);
  }
  // Sync worker handles retry when back online
}
```

### Pattern: Voice → Structure Pipeline

**When to use:** Voice inspection flow
```typescript
// 1. Record audio → 2. Transcribe (Whisper) → 3. Parse (AI) → 4. Present for review → 5. Save
// User can edit any parsed field before saving. Unparsed text → notes field.
```

### Pattern: Threat Anonymization

**When to use:** Any data leaving a user's scope for aggregation
```typescript
// Individual inspection → edge function → strip user_id, blur coordinates to county centroid → threat_reports table
// NEVER expose individual beekeeper identity or precise location in aggregated data
```

---

## Anti-Patterns to Avoid

### Anti-Pattern: Blocking on Network

**Why:** Rural apiaries have no signal. Any feature that requires connectivity to function is broken by design.
**Do this:** Write locally first, sync in background. Cache aggressively. Show stale data over no data.

### Anti-Pattern: Touch-Only Interactions

**Why:** Beekeepers wear gloves. Swipe gestures, small tap targets, and drag-and-drop are unusable.
**Do this:** Large buttons (48px+), voice input, simple taps. No gestures required.

---

## Environment Setup

1. Clone the repo
2. `pnpm install`
3. Copy `.env.example` to `.env.local` and fill in Supabase + OpenAI keys
4. `pnpm dev` — runs Next.js dev server at localhost:3000
5. `pnpm test` — runs Vitest
6. `pnpm lint` — runs Biome
