# CONTEXT.md — Domain Knowledge and Project Background

> This file captures the WHY behind SwarmCast — the domain knowledge, industry context, and motivations that inform every decision. Read this when you need to understand the world SwarmCast operates in.

---

## Why This Project Exists

Bee colonies are dying faster than beekeepers can adapt. The Bee Informed Partnership reports 30-50% annual colony losses in the U.S. The data that could help — mite counts, disease sightings, pesticide events, colony collapse patterns — is scattered across paper notebooks, Facebook posts, and annual surveys that arrive months too late.

**SwarmCast exists to turn every hive inspection into a sensor reading on a living threat map.** When a beekeeper in Jefferson County, Ohio logs a Varroa spike, beekeepers 20 miles away should know before it hits their hives. When a university researcher needs real-time mite prevalence data, they shouldn't have to wait for next year's survey.

The beekeeping world communicates through Facebook groups, phone trees, and monthly club meetings. The data that could save colonies is trapped in notebooks and spreadsheets. SwarmCast connects the dots — beekeeper to beekeeper, beekeeper to researcher, local threat to regional response.

**The core insight: every hive inspection is a data point. Aggregate enough data points in real time, and you can see scourges moving across the landscape before they arrive at your apiary.**

---

## The Beekeeping Domain

### The Scale of the Problem

- U.S. managed honey bee colonies: ~2.7 million
- Annual colony loss rate: 30-50% (BIP surveys, 2015-2025)
- Top causes: Varroa destructor mites, pesticide exposure, poor nutrition, queen failure, diseases (AFB, EFB, Nosema), habitat loss
- Economic impact: Honey bees pollinate ~$15 billion worth of U.S. crops annually
- The problem is accelerating, not stabilizing
- **No universal data standard exists for beekeeping** — this is a confirmed gap

### What Beekeepers Actually Do

A beekeeper manages colonies (hives) across one or more apiaries (yard locations). The core activity loop:

1. **Inspect** — Open hives every 7-14 days (active season). Record what you see.
2. **Assess** — Queen laying? Enough stores? Disease signs? Mite load?
3. **Act** — Feed, treat, split, requeen, add/remove supers, or leave alone.
4. **Record** — Log findings. This is where most beekeepers fail — sticky hands, gloves, no time, no good tool.
5. **Repeat** — Season runs roughly April through October in Ohio. Winter is monitoring and preparation.

### Standard Hive Inspection Data Points

**Colony ID & Context:**
Hive number/name, apiary location, date, time, weather (temp, wind, cloud cover, recent rain)

**Queen Status:**
Queen seen (yes/no), queen marked/clipped, eggs present, laying pattern (solid/spotty/scattered), queen cells present (swarm/supersedure/emergency), queen age if known

**Brood Assessment:**
Frames of brood, brood pattern quality, stages present (eggs, open larvae, capped), brood health/appearance

**Population & Strength:**
Frames of bees (estimated), colony strength (weak/moderate/strong), number of boxes/supers

**Food Stores:**
Frames of honey, frames of pollen, stores adequacy, feeding needed (type: sugar syrup, pollen patty, fondant)

**Temperament & Behavior:**
Calm/nervous/aggressive, signs of robbing, bearding, orientation flights

**Health & Pests (THE CRITICAL DATA FOR THREAT MAPPING):**
Varroa mite count (method + count + percentage), disease signs (AFB, EFB, chalkbrood, sacbrood, Nosema, DWV), small hive beetle count, wax moth signs, other pests

**Management Actions:**
Added/removed supers, fed (type/amount), treated for mites (product/dose/date), split, requeened, combined hives, frame manipulation

### Varroa Mite Monitoring Methods

| Method | Accuracy | Kills Bees? | Threshold |
|--------|----------|-------------|-----------|
| **Alcohol Wash** | Highest | Yes (~300 bees) | >3 per 100 = treat |
| **Sugar Shake** | Good | No | >3 per 100 = treat |
| **Sticky Board** | Low-moderate | No | Trend monitoring only |

### Key Diseases

| Disease | Cause | Severity | Reportable? |
|---------|-------|----------|-------------|
| **American Foulbrood (AFB)** | Bacteria | Colony death, equipment burned | YES — must report to state |
| **European Foulbrood (EFB)** | Bacteria | Moderate-severe | Varies by state |
| **Nosema** | Microsporidian | Chronic, weakens colony | No |
| **Chalkbrood** | Fungus | Moderate | No |
| **Deformed Wing Virus** | Virus (Varroa-vectored) | Severe at high mite loads | No |

**AFB is the nuclear option** — legally reportable, infected equipment must be burned. Early detection via AI image recognition is a prime SwarmCast use case.

---

## Bee Products & Commerce

| Product | Market | Price Range | Licensing |
|---------|--------|------------|-----------|
| **Honey** | Retail, food service | $8-15/lb local | FDA labeling; Ohio Cottage Food Law |
| **Beeswax** | Candles, cosmetics, crafts | $8-15/lb refined | Minimal |
| **Propolis** | Tinctures, supplements, skincare | $10-25/oz | DSHEA supplement rules |
| **Bee Pollen** | Health food, supplements | $5-15/lb | DSHEA; allergen warning required |
| **Royal Jelly** | Supplements, skincare | $5-15/oz | DSHEA; allergen warning |
| **Honeycomb** | Gourmet food, gifts | $15-30/lb | FDA food labeling |
| **Nucs & Package Bees** | Other beekeepers | $150-250/nuc | State registration + inspection |
| **Pollination Services** | Farmers/orchards | $50-150/hive | Liability insurance |

### Ohio Cottage Food Law (ORC 3715.023)
- Direct-to-consumer honey sales without food license
- Annual gross sales cap ~$75,000 (verify current threshold)
- Label requirements: producer name/address, date, ingredients, "This Product is Home Produced"
- Farmers markets = direct-to-consumer

---

## The Research & Data Landscape

### Bee Informed Partnership (BIP)
- National collaboration of university bee labs (USDA-NIFA funded)
- Based at University of Maryland
- Annual colony loss survey — largest U.S. dataset
- Sentinel Apiary Program, Tech Transfer Teams
- **The gap SwarmCast fills: BIP data arrives annually. SwarmCast data arrives in real time.**
- URL: https://beeinformed.org

### University Bee Research Labs (Priority Partnerships)

| University | Specialty | Notes |
|-----------|-----------|-------|
| **Ohio State University** | Varroa, pollinator health, extension | Home state, primary target |
| **Cornell University** | Dyce Lab, broad research | Leading eastern program |
| **Penn State** | Center for Pollinator Research | Very active |
| **University of Maryland** | Hosts BIP | Data pipeline target |
| **University of Minnesota** | Hygienic bee breeding | Varroa-resistant genetics |
| **UC Davis** | Laidlaw Research Facility | Major west coast |
| **Purdue University** | Neonicotinoid impact | Pesticide research |

### Data Standards
**No universal beekeeping data standard exists.** COLOSS has international survey instruments. BIP has its own format. Labs define their own schemas. SwarmCast creating a clean, exportable format could become the interoperability layer.

---

## Beekeeping Associations

### Ohio State Beekeepers Association (OSBA)
- Statewide org with county-level affiliate clubs
- Annual conference (fall/winter, location varies)
- Ohio-specific certification program
- URL: https://ohiostatebeekeepers.org

### Eastern Apicultural Society (EAS)
- Regional: eastern US and Canada
- **Runs the most prestigious Master Beekeeper certification**
- Annual conference (week-long, location rotates among eastern states/provinces)
- URL: https://easternapiculture.org

### American Beekeeping Federation (ABF)
- National, hobbyist and commercial
- Annual conference (January, location varies)
- URL: https://abfnet.org

### How Clubs Currently Communicate
- **Facebook groups** — dominant (this is what SwarmCast replaces)
- Email newsletters (monthly, variable quality)
- Monthly in-person meetings
- Phone trees (still exist in older clubs)
- **No modern purpose-built tools in widespread use**

---

## Master Beekeeper Certification

### EAS Program (4 Sequential Levels)

| Level | Requirements | Exam |
|-------|-------------|------|
| **Certified** | Entry level | Written — basic beekeeping |
| **Journeyman** | Must hold Certified | Written + practical/lab |
| **Master** | Must hold Journeyman | Written + oral + practical (live hive inspection, evaluated) |
| **Master Craftsman** | Must hold Master | Thesis/research + teaching + peer review |

- Sequential — must pass each before attempting next
- Exams at annual EAS conference (location varies yearly)
- Master Craftsman is the PhD of beekeeping — very few hold it

### OSBA Certification
- Ohio-specific, separate from EAS
- Includes Apprentice, Journeyman, Master levels (verify at ohiostatebeekeepers.org)

### What the App Tracks
- Current certification level and target level
- Requirements checklist for next level (hours, exams, mentorship, documentation)
- Exam dates and locations (tied to conference schedule)
- Convention locations (yearly, varies) — historical and upcoming
- Study resources and prep materials
- Mentor connections

---

## Swarm Management & Mutual Aid

### Current State (Broken)
- Local club phone trees and Facebook groups
- Homeowners call pest control (who often kill bees)
- No centralized real-time system
- No geographic matching
- No data collection on swarm patterns

### Future SwarmCast Feature (Mutual Aid Hub)
- Real-time swarm alert network with GPS
- Beekeeper-to-beekeeper help requests (someone's down, needs help with hives)
- Equipment salvage (beekeeper passed away or quit — gear shouldn't go to waste)
- Bee rescue coordination
- Community safety net

---

## Famous Beekeepers & Bee History

*SwarmCast leans into the history and future of beekeeping — not personal branding.*

### Pioneers of Modern Beekeeping

- **Rev. Lorenzo Langstroth (1810-1895)** — Father of modern beekeeping. Discovered "bee space" (3/8" gap). Invented the movable-frame hive used by 90%+ of beekeepers today.
- **Charles Dadant (1817-1902)** — Founded the American Bee Journal (still in print). Dadant & Sons is the oldest U.S. bee supply company.
- **A.I. Root (1839-1923)** — Founded the A.I. Root Company in **Medina, Ohio**. Published *Gleanings in Bee Culture* (now *Bee Culture* magazine). Witnessed and first published an account of the Wright Brothers' flight.
- **Moses Quinby (1810-1875)** — Invented the bee smoker. First practical American beekeeping manual.

### Scientists & Nobel Laureates

- **Karl von Frisch (1886-1982)** — 1973 Nobel Prize for decoding the honey bee waggle dance.
- **Brother Adam (1898-1996)** — Benedictine monk, Buckfast Abbey. 70 years breeding the Buckfast bee — gentle, productive, disease-resistant.
- **Thomas Seeley (living)** — Cornell professor. *Honeybee Democracy* — how swarms make collective decisions. Directly relevant to SwarmCast's distributed intelligence philosophy.
- **Marla Spivak (living)** — University of Minnesota. MacArthur "Genius Grant" (2010). Developed Minnesota Hygienic bees (Varroa-resistant). TED talk: 4M+ views.
- **Samuel Ramsey (living)** — "Dr. Sammy." University of Colorado. Discovered Varroa feeds on fat bodies, not hemolymph (overturned decades of assumption). Huge social media presence, rising star.

### Advocates & Modern Voices

- **Dr. Leo Sharashkin (living)** — Russian-American beekeeper. Major YouTube advocate for horizontal (Layens) hives and treatment-free beekeeping. Wrote *Keeping Bees with a Smile*. Large following.
- **Kirsten Traynor** — Bee scientist, editor, educator. Bridges research and practice.

### Cultural Figures Who Kept Bees

- **Leo Tolstoy** — Kept bees at Yasnaya Polyana. Bee metaphors throughout his novels.
- **Sir Edmund Hillary** — Beekeeper before and after Everest.
- **Sylvia Plath** — "Bee sequence" poems. Father Otto Plath was an entomologist (*Bumblebees and Their Ways*).

### Ohio Connections

- **A.I. Root** — Medina, Ohio. The Root Company is still there. Medina County is a beekeeping hub.
- **Ohio State University Bee Lab** — Active since early 1900s.
- **OSBA** — One of the oldest and most active state beekeeping associations in the U.S.

### Mythology & Patron Saints

- **Aristaeus** — Greek god of beekeeping (also cheesemaking, olive growing). Son of Apollo.
- **St. Ambrose** — Patron saint of beekeepers (Catholic). Legend: bees landed on his face as an infant, leaving honey.
- **Bhramari Devi** — Hindu goddess of bees.
- **Ah-Muzen-Cab** — Mayan god of bees and honey.

---

## The Competitive Landscape

| App | Focus | Strengths | What's Missing |
|-----|-------|-----------|---------------|
| **HiveTracks** | Hive management | Mature, research partnerships | No voice, no threat map, no social |
| **Apiary Book** | Hive logging | Simple, mobile | Basic, no community |
| **BroodMinder** | Hardware sensors | Weight/temp/humidity, citizen science | Requires hardware, no inspections |
| **Arnia** | Remote monitoring | Acoustics, commercial-grade | Expensive, no community |

### SwarmCast's Differentiation

1. **Real-time threat mapping** — aggregate inspections into collective early warning
2. **Voice-first logging** — gloves + honey = can't use touchscreen
3. **AI visual diagnosis** — camera-based mite/disease/queen detection
4. **University data bridge** — no standard exists; SwarmCast defines one
5. **Certification tracking** — nobody integrates with EAS/OSBA
6. **Offline-first** — rural apiaries have no signal
7. **Community/mutual aid** — replacing Facebook groups

---

## Key Terminology

| Term | Definition |
|------|-----------|
| **Apiary** | A location where hives are kept (a "bee yard") |
| **Colony** | The living organism — bees, queen, brood, comb |
| **Hive** | The physical structure (boxes, frames, bottom board, lid) |
| **Super** | A box added on top for honey storage |
| **Brood** | Bee larvae and pupae |
| **Frames of bees** | Standard colony population measurement |
| **Nuc** | Nucleus colony — small starter (typically 5 frames) |
| **Requeen** | Replacing a colony's queen |
| **Split** | Dividing one colony into two |
| **Bee space** | 3/8" gap — bees leave it open |
| **Robbing** | Bees stealing honey from a weak hive |
| **Bearding** | Bees clustering outside (heat regulation) |
| **Absconding** | Entire colony abandoning their hive |
| **Dearth** | Period with no nectar flow |
| **Flow** | Period of abundant nectar |
| **Propolis** | Resinous substance bees collect to seal and sanitize |
| **Varroa** | Varroa destructor — parasitic mite, #1 honey bee threat worldwide |
| **AFB** | American Foulbrood — reportable bacterial disease |
| **EFB** | European Foulbrood |
| **DWV** | Deformed Wing Virus (Varroa-vectored) |
| **BIP** | Bee Informed Partnership |
| **EAS** | Eastern Apicultural Society |
| **OSBA** | Ohio State Beekeepers Association |
| **ABF** | American Beekeeping Federation |

---

## Values and Principles

1. **Save the bees.** Every feature decision filters through this.
2. **Data should flow, not sit.** Trapped data is useless data.
3. **Respect the beekeeper's hands.** If they can't use it with gloves on, it's broken.
4. **Open data, not open season.** Beekeepers own their data. Universities access aggregated/anonymized data with consent.
5. **History matters.** This practice is millennia old. Honor it.
6. **The future is collective.** One beekeeper's observation is a data point. A thousand is a weather map.
