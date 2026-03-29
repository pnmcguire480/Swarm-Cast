# ART.md — Visual Design and UX Direction

> Set once during planning. SwarmCast should feel like a professional field tool, not a toy.

---

## Design Philosophy

SwarmCast should feel like a trusted instrument — the way a good compass or weather station feels. Reliable, readable at a glance, built for outdoor conditions. It respects the beekeeper's time and intelligence. No whimsy, no gamification, no unnecessary decoration. Every pixel earns its place by making data faster to enter or easier to understand. The aesthetic leans into the heritage of beekeeping (warm, natural, earthy) while the UX is ruthlessly modern (voice-first, one-tap actions, glove-friendly targets).

---

## Brand Personality

| This | Not This |
|------|----------|
| Professional field tool | Cute hobby app |
| Warm and grounded | Cold and clinical |
| Fast and functional | Decorative and slow |
| Heritage-aware | Retro or nostalgic |
| Serious about the mission | Preachy or activist |

---

## Color System

### Primary Palette

| Role | Name | Hex | Usage |
|------|------|-----|-------|
| Primary | Amber Gold | #D97706 | Main actions, active states, brand identity |
| Primary Hover | Deep Amber | #B45309 | Hover/focus on primary elements |
| Secondary | Forest Green | #15803D | Success states, health indicators, "safe" readings |

### Neutral Palette

| Role | Hex | Usage |
|------|-----|-------|
| Background | #FAFAF9 | Page background (stone-50) |
| Surface | #FFFFFF | Cards, panels, elevated elements |
| Border | #D6D3D1 | Dividers, input borders (stone-300) |
| Text Primary | #1C1917 | Headings, body text (stone-900) |
| Text Secondary | #57534E | Captions, labels (stone-600) |
| Text Muted | #A8A29E | Disabled, placeholder (stone-400) |

### Semantic / Feedback Colors

| Role | Hex | Usage |
|------|-----|-------|
| Success (Healthy) | #16A34A | Healthy colony, safe mite levels, synced |
| Warning (Watch) | #D97706 | Elevated mite count, approaching threshold |
| Error (Danger) | #DC2626 | High mite load, disease detected, AFB alert |
| Info | #2563EB | Informational, tips, neutral status |

### Threat Level Colors (ThreatMap specific)

| Level | Hex | Meaning |
|-------|-----|---------|
| Clear | #16A34A | No significant threats reported |
| Elevated | #EAB308 | Moderate mite levels, watch area |
| High | #F97316 | High mite counts, disease reports |
| Critical | #DC2626 | AFB, severe outbreak, colony losses |

### Dark Mode

- [x] Planned — post-MVP
- **Method:** Tailwind `dark:` classes, system preference with toggle override
- **Default:** Light (outdoor readability priority)

---

## Typography

| Role | Family | Weight | Size (rem) | Line Height |
|------|--------|--------|-----------|-------------|
| Display / Hero | Inter | 800 | 2.25 | 1.2 |
| H1 | Inter | 700 | 1.875 | 1.2 |
| H2 | Inter | 600 | 1.5 | 1.3 |
| H3 | Inter | 600 | 1.25 | 1.4 |
| Body | Inter | 400 | 1.0 | 1.5 |
| Body Small | Inter | 400 | 0.875 | 1.5 |
| Caption / Label | Inter | 500 | 0.75 | 1.4 |
| Code / Mono | JetBrains Mono | 400 | 0.875 | 1.5 |

- **Font Source:** Google Fonts (Inter), self-hosted fallback
- **Fallback Stack:** Inter, system-ui, -apple-system, sans-serif
- **Scale:** Tailwind default type scale

---

## Layout and Spacing

- **Max Content Width:** 768px (mobile-first, no wide desktop layouts for v1)
- **Grid System:** CSS Grid for page layouts, Flexbox for component alignment
- **Spacing Unit:** 4px (0.25rem) — Tailwind default
- **Spacing Scale:** 4, 8, 12, 16, 24, 32, 48, 64

### Breakpoints

| Name | Min Width | Target |
|------|----------|--------|
| Mobile | 0 | Phones — **primary target** |
| Tablet | 768px | Tablets, large phones landscape |
| Desktop | 1024px | Laptops (DataBridge, admin views) |

- **Approach:** [x] Mobile-first (min-width)

---

## Component Design Tokens

### Buttons

| Variant | Background | Text | Radius | Min Height |
|---------|-----------|------|--------|-----------|
| Primary | amber-600 | white | 12px | 48px |
| Secondary | stone-100 | stone-900 | 12px | 48px |
| Ghost | transparent | stone-700 | 12px | 48px |
| Destructive | red-600 | white | 12px | 48px |
| Disabled | stone-200 | stone-400 | 12px | 48px |

**Min touch target: 48x48px** — gloved hands need big targets.

### Cards

- Background: white
- Border: 1px stone-200
- Border Radius: 12px
- Shadow: sm (subtle)
- Padding: 16px
- Hover: shadow-md transition

### Inputs and Forms

- Input height: 48px minimum (glove-friendly)
- Border: 1px stone-300
- Border radius: 8px
- Focus ring: 2px amber-500 ring
- Error state: red-500 border + error text below
- Label position: Above input
- Required indicator: * in red

### Navigation

- Type: Bottom tabs (mobile), top bar (desktop)
- Background: white, border-top stone-200
- Active state: amber-600 icon + label
- 5 tabs max: Dashboard, Inspect, Map, Certify, More
- Sticky: Yes

### Voice Recording Button

- **The most important UI element in the entire app**
- Size: 64x64px minimum (thumb target while wearing gloves)
- Color: amber-600 background, white microphone icon
- Active/Recording: pulsing red ring, red background
- Position: Prominent, center or bottom of inspection screen
- Haptic feedback on tap (if supported)

---

## Iconography

- **Icon Set:** Lucide (clean, consistent, MIT licensed)
- **Default Size:** 24px (20px for tight spaces, 32px for nav)
- **Style:** Outline (1.5px stroke)
- **Color:** Inherit text color
- **Accessibility:** aria-hidden on decorative, aria-label on functional

---

## Imagery and Media

- **Photography Style:** Real beekeeping photography — hands in hives, smokers, frames. Never stock-photo-perfect. Authentic.
- **No illustrations or mascots** — this is a professional tool
- **AI-Generated Art:** None in the product UI. May use for marketing/landing only.
- **Preferred Formats:** WebP for photos, SVG for icons
- **Lazy Loading:** Yes, all images below fold
- **Placeholder:** Skeleton screens (shimmer)

---

## Animation and Motion

- **Philosophy:** Minimal and functional. Motion communicates state change, never decoration.
- **Default Duration:** 150ms for micro-interactions, 300ms for transitions
- **Default Easing:** ease-out
- **Loading States:** Skeleton screens for data, spinner for actions
- **Page Transitions:** None (instant navigation)
- **Reduced Motion:** Always respect prefers-reduced-motion

---

## Accessibility Requirements

- **Target:** WCAG 2.1 Level AA
- **Color Contrast:** 4.5:1 normal text, 3:1 large text
- **Focus Indicators:** 2px amber-500 ring on ALL interactive elements
- **Keyboard Navigation:** Full keyboard access
- **Screen Reader:** Semantic HTML, ARIA where needed
- **Touch Targets:** 48x48px minimum (44px is WCAG; we go bigger for gloves)
- **Outdoor Readability:** High contrast mode option, avoid light-on-light
- **Reduced Motion:** Respected everywhere

---

## Anti-Patterns (Do NOT Do These)

- No tiny tap targets (nothing smaller than 48px interactive)
- No light gray text on white background (outdoor unreadable)
- No swipe-only interactions (sticky gloves can't swipe reliably)
- No auto-playing audio or video
- No infinite scroll on inspection history (paginate or date-filter)
- No modal dialogs during voice recording
- No animations during data entry
- No social-media-style engagement metrics (no like counts, no streaks)
- No skeleton loading that looks like real content (confuses older users)

---

## Reference / Inspiration

| Reference | What to Take From It | Link |
|-----------|---------------------|------|
| Weather apps (Dark Sky, Weather.com) | Map-based threat visualization, clear severity indicators | — |
| Strava | Simple logging flow, history timeline, community without being social media | strava.com |
| Merlin Bird ID (Cornell Lab) | AI identification from photos/audio, citizen science done right | merlin.allaboutbirds.org |
| BroodMinder | Sensor dashboard layout, data visualization for beekeepers | broodminder.com |
| Field Notes (brand) | The aesthetic — tools for people who work outdoors | fieldnotesbrand.com |

---

## AI Agent UI Instructions

1. **Use the design tokens above.** Do not invent colors, spacing, or font sizes.
2. **Mobile-first.** Start at 320px. Add complexity at breakpoints.
3. **Semantic HTML.** nav, main, section, article, aside, footer, header. Divs are last resort.
4. **Tailwind utilities only.** No custom CSS unless no Tailwind equivalent exists.
5. **Every interactive element gets a focus state.** No exceptions.
6. **Every image gets an alt.** No exceptions.
7. **48px minimum touch targets.** Gloved hands. Non-negotiable.
8. **No fixed heights on text containers.** Content varies.
9. **No `!important`.** Ever.
10. **Test with sunlight in mind.** High contrast, no subtle distinctions.
11. **Voice recording button is the hero.** Make it unmissable.
