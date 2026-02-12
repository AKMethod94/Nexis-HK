# NEXIS — Website Build Prompt for AI Coding Agent

## Project Overview

Build a single-page marketing website for **Nexis**, an IT agency offering Software Development, UI/UX Design, Product Analytics, and IT Consulting. The design language is **neo-brutalist / industrial tech** — high contrast, monospace typography, thick black borders, zero border-radius, no box-shadows, minimal imagery. Content is text-only with cards, badges, and icons (Lucide React).

**Design reference:** [r-sun.ai](https://r-sun.ai/)
**Design system:** `nexis-design-system.json` (load and use for all tokens: colors, typography, spacing, components)

---

## Tech Stack

- **Framework:** Next.js 14+ (App Router) or plain React + Vite
- **Styling:** Tailwind CSS or CSS Modules (no component libraries — everything custom)
- **Icons:** `lucide-react`
- **Fonts:** Google Fonts — `Space Grotesk` (headings), `JetBrains Mono` (body/labels)
- **Animations:** CSS transitions + Intersection Observer for scroll reveals
- **Form:** Simple HTML form with POST action (or Formspree/Getform integration)
- **No images.** All visuals are typographic, icon-based, or card-based.

---

## Global Rules

1. **Border-radius: 0px everywhere.** No rounded corners on anything — buttons, cards, inputs, badges.
2. **No box-shadows.** Depth comes from thick borders and color contrast.
3. **No stock photos or illustrations.** Only text, icons (Lucide), and colored blocks.
4. **Monospace body text.** All descriptive text uses JetBrains Mono.
5. **Uppercase headings.** All H1–H3 are uppercase with Space Grotesk Bold.
6. **Navigation items in brackets:** `[SERVICES]` `[PROJECTS]` `[ABOUT]`
7. **Red accent (#FF0000)** used for: CTAs, underlines, badges, hover states, vertical bars.
8. **Numbered badges** on step/process cards: white text on black background, positioned top-left.
9. **Text selection color:** Red background, white text (`::selection { background: #FF0000; color: #FFF; }`)
10. **Mobile-first responsive:** 3-column → 2-column → 1-column.

---

## Section-by-Section Structure

---

### 1. NAVBAR (sticky)

**Layout:** Flex row, space-between, vertically centered.
**Height:** 72px
**Background:** White, no border-bottom (clean)

| Left | Right |
|------|-------|
| **NEXIS** logo (text-only, Space Grotesk Bold, uppercase, 1.5rem). Optional: accent treatment — e.g., `NEX[IS]` with red brackets or `N[EX]IS` with red background on "EX") | Nav items in brackets: `[SERVICES]` `[HOW WE WORK]` `[PROJECTS]` `[CONTACT]` — monospace, uppercase, 0.875rem. Hover: color → red. |

**Mobile:** Hamburger icon (Lucide `Menu`), slide-out menu with full-screen black overlay.

---

### 2. HERO SECTION

**Background:** White
**Padding:** 120px top, 80px bottom (use clamp for responsive)

#### Content:

**H1 Headline (3 lines, stacked):**
```
WE BUILD SOFTWARE
THAT DRIVES
[REAL GROWTH]
```
- `[REAL GROWTH]` wrapped in a red bordered box (2px solid #FF0000, inline-block, padding 4px 12px) — same treatment as "SURVIVAL FILTER" on r-sun.
- Font: Space Grotesk, 700, clamp(2.5rem, 6vw, 5.5rem), uppercase, line-height 1.0.

**Descriptor paragraph (below headline):**
```
Full-cycle digital partner for businesses that need precision engineering — from analytics to architecture, from interface to infrastructure.
```
- Red vertical bar on left (4px solid #FF0000, padding-left 24px).
- Font: JetBrains Mono, 400, 1.125rem, line-height 1.6.
- Max-width: 750px.

**Service overview cards (3 columns, no gap — borders create separation):**

| 01 | 02 | 03 | 04 |
|----|----|----|-----|
| → SOFTWARE DEVELOPMENT | → UI/UX DESIGN | → PRODUCT ANALYTICS | → IT CONSULTING |
| Full-cycle web & mobile development. Scalable architecture from MVP to enterprise. | User-centered design that converts. Research-driven interfaces, validated with data. | Turn raw data into decisions. Dashboards, funnels, cohorts — structured for action. | Technology strategy, audits, vendor assessment. We tell you what works and what doesn't. |

- Each card: 2px solid black border, 32px padding, numbered black badge top-left.
- Arrow prefix "→" before each title.
- Cards hover: border-color transitions to red.

**CTA Button below cards:**
```
GET FREE CONSULTATION
```
- Red background, white text, uppercase monospace, 16px 40px padding, no border-radius.

---

### 3. SERVICES SECTION

**Background:** White
**Section header:**
```
OUR SERVICES
```
- Red underline bar below (4px height, ~40% width, #FF0000).

**Layout:** 2 rows of 2 cards (2x2 grid), or 4 stacked full-width cards. Each card is a "solution card" style:

#### Card structure (per service):

```
┌─────────────────────────────────────────────────────────────────┐
│ [TAG: SERVICE]                                                  │
│                                                                 │
│ SERVICE NAME (H3)                                               │
│                                                                 │
│ WHAT WE DO                                                      │
│ Description text...                                             │
│                                                                 │
│ KEY DELIVERABLES                                                │
│ • Deliverable 1                                                 │
│ • Deliverable 2                                                 │
│ • Deliverable 3                                                 │
│                                                                 │
│ TIMELINE        STARTING FROM                                   │
│ 2-8 weeks       €5,000                                          │
│                                                                 │
│ [LEARN MORE →]                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### Service 1: SOFTWARE DEVELOPMENT

- **Tag:** SERVICE (black badge)
- **Title:** SOFTWARE DEVELOPMENT
- **Icon:** `<Code2 />` (Lucide)
- **Description:** Full-cycle web and mobile development. We build from scratch or modernize legacy systems. Clean architecture, test coverage, CI/CD — no shortcuts.
- **Key deliverables:**
  - Web applications (React, Next.js, Node.js)
  - Mobile apps (React Native, Flutter)
  - API development & integrations
  - Database design & migration
  - DevOps & cloud infrastructure
- **Timeline:** 4–12 weeks
- **Starting from:** €8,000
- **CTA:** Learn More →

#### Service 2: UI/UX DESIGN

- **Tag:** SERVICE
- **Title:** UI/UX DESIGN
- **Icon:** `<Palette />`
- **Description:** Design that works, not just looks good. We research your users, map their journeys, prototype fast, and validate before development starts.
- **Key deliverables:**
  - User research & competitor analysis
  - Information architecture
  - Wireframes & interactive prototypes
  - Design systems & component libraries
  - Usability testing
- **Timeline:** 2–6 weeks
- **Starting from:** €5,000
- **CTA:** Learn More →

#### Service 3: PRODUCT ANALYTICS

- **Tag:** SERVICE
- **Title:** PRODUCT ANALYTICS
- **Icon:** `<BarChart3 />`
- **Description:** You can't improve what you don't measure. We set up analytics infrastructure, define KPIs, and build dashboards that actually drive decisions.
- **Key deliverables:**
  - Analytics strategy & KPI framework
  - Tracking implementation (GA4, Mixpanel, Amplitude)
  - Custom dashboards & reporting
  - Funnel analysis & conversion optimization
  - A/B testing setup & analysis
- **Timeline:** 2–4 weeks
- **Starting from:** €3,000
- **CTA:** Learn More →

#### Service 4: IT CONSULTING

- **Tag:** SERVICE
- **Title:** IT CONSULTING
- **Icon:** `<MessageSquare />`
- **Description:** Technology decisions shouldn't be guesswork. We audit your stack, evaluate vendors, plan migrations, and build roadmaps grounded in business reality.
- **Key deliverables:**
  - Technology audits & assessments
  - Architecture review & recommendations
  - Vendor evaluation & selection
  - Digital transformation roadmaps
  - Team structure & process consulting
- **Timeline:** 1–4 weeks
- **Starting from:** €2,000
- **CTA:** Learn More →

---

### 4. HOW WE WORK (Process Section)

**Section header:**
```
HOW WE WORK
```
- Red underline bar.

**Intro text (with red left border):**
```
Every project follows a clear process.
No surprises, no scope creep, no black boxes.
```

**Steps layout:** 3-column grid of numbered cards + a dark block below.

#### Step Cards:

| 01 — DISCOVERY | 02 — DESIGN & PROTOTYPE | 03 — DEVELOPMENT |
|---|---|---|
| We learn your business, audit existing systems, and define measurable KPIs before writing a single line of code. | Wireframes → prototypes → user validation. You see the product before we build it. No wasted effort. | Agile sprints with weekly demos. You control scope, budget, and direction at every stage. |

| 04 — TESTING & QA | 05 — LAUNCH & SUPPORT |
|---|---|
| Automated tests, manual QA, load testing, security review. We don't ship hope. | Deployment, monitoring, documentation. Post-launch support for 30 days included. |

- Use `numbered_card` component from design system.
- First row: 3 cards. Second row: 2 cards centered (or 2 cards + 1 empty).

**Dark "STOP RULE" Block (below steps):**

```
┌─────────────────────────────────────────────────────────────┐
│ [STOP RULE]  (red tag badge)                                │
│                                                             │
│ If KPIs are not met at the prototype stage, we stop.        │
│ No scaling. No sunk-cost theater. We reassess together.     │
│                                                             │
│ You pay only for stages completed.                          │
│ Full transparency at every step.                            │
└─────────────────────────────────────────────────────────────┘
```
- Black background, white text.
- Red left border (4px).
- "we stop" in red color.
- Tag badge: red background ("STOP RULE").

**Side block (optional, right column):**
```
THIS IS HOW WE THINK

This approach is shaped by projects that went sideways —
scope creep, unclear metrics, handoffs without ownership.
We fixed the process so the product doesn't break.

Read our philosophy →
```

---

### 5. PROJECTS SECTION

**Section header:**
```
PROJECTS
```
- Red underline bar.

**Layout:** Vertical stack of project cards, or 2-column grid.

Each project card follows the `case_card` pattern:

```
┌──────────────────────────────────────────────────────────┐
│ [CASE_01]  (tag badge, e.g. "HEALTHTECH")                │
│                                                          │
│ PROJECT NAME (H3)                                        │
│                                                          │
│ Short description of the project and what was delivered.  │
│                                                          │
│ • Key metric or outcome 1                                │
│ • Key metric or outcome 2                                │
│ • Key metric or outcome 3                                │
│                                                          │
│ Result: One-line business impact summary                  │
└──────────────────────────────────────────────────────────┘
```

#### Sample Projects (replace with real ones):

**CASE_01 — E-COMMERCE PLATFORM**
- Tag: E-COMMERCE
- Description: Built a high-load marketplace from scratch. 50K+ SKUs, real-time inventory, payment integrations, admin dashboard.
- Outcomes: 3x faster page loads, 40% conversion increase, €2M+ GMV in first year.
- Result: Platform handles 10K daily orders with zero downtime.

**CASE_02 — FINTECH DASHBOARD**
- Tag: FINTECH
- Description: Designed and developed a real-time analytics dashboard for a financial services startup. Complex data visualization, role-based access.
- Outcomes: 60% reduction in reporting time, 98% data accuracy, adopted by 200+ internal users.
- Result: Became the primary decision-making tool for the C-suite.

**CASE_03 — HEALTHCARE SAAS**
- Tag: HEALTHTECH
- Description: UX redesign and frontend rebuild of a patient management system. Simplified 47-step workflow to 12 steps.
- Outcomes: 82% task completion rate (was 51%), NPS from 23 to 67, 35% reduction in support tickets.
- Result: Doctors save 2 hours daily on administrative tasks.

**CASE_04 — LOGISTICS OPTIMIZATION**
- Tag: LOGISTICS
- Description: Consulting engagement + custom routing engine for a delivery company. Analyzed operations, identified bottlenecks, built automated dispatch.
- Outcomes: 28% fuel cost reduction, 45% faster dispatch, ROI within 3 months.
- Result: Fleet efficiency doubled without adding vehicles.

---

### 6. TOOLS & TECH STACK

**Section header:**
```
TECHNOLOGIES WE WORK WITH
```
- Red underline bar.

**Intro text:**
```
We're technology-agnostic. We pick the right tool for your problem, not the other way around.
```

**Tech marquee (scrolling horizontal ticker):**
Black background bar with white text scrolling infinitely:
```
REACT // NEXT.JS // NODE.JS // PYTHON // TYPESCRIPT // POSTGRESQL // MONGODB // DOCKER // AWS // FIGMA // REACT // NEXT.JS // ...
```
- Separator: `//` in red.
- Animation: CSS translateX marquee, 30s linear infinite.
- Duplicate content for seamless loop.

**Core Capabilities list (below marquee):**

Use `capability_list` component — each item has a red bullet square + bordered label + description:

| Label | Description |
|-------|-------------|
| Frontend | React, Next.js, Vue.js, TypeScript — performant, accessible interfaces |
| Backend | Node.js, Python, Go — APIs, microservices, event-driven architecture |
| Mobile | React Native, Flutter — cross-platform apps from a single codebase |
| Databases | PostgreSQL, MongoDB, Redis — optimized for your data structure |
| Cloud & DevOps | AWS, GCP, Docker, Kubernetes, CI/CD — scalable infrastructure |
| Design | Figma, prototyping, design systems, usability testing |
| Analytics | GA4, Mixpanel, Amplitude, custom dashboards, data pipelines |
| Automation | n8n, Zapier, custom integrations — eliminate manual work |

---

### 7. CTA FORM + VALUES (Contact Section)

**Section header:**
```
LET'S TALK
```
- Red underline bar.

**Layout:** 2-column grid — form on left, company values/philosophy on right.

#### Left: Contact Form

Wrapped in 2px black border container, 48px padding.

**Fields:**
1. **NAME** — text input, placeholder "Your name"
2. **COMPANY** — text input, placeholder "Company name"
3. **EMAIL** — email input, placeholder "name@company.com"
4. **SERVICE** — dropdown/select: "Software Development" | "UI/UX Design" | "Product Analytics" | "IT Consulting" | "Not sure yet"
5. **MESSAGE (OPTIONAL)** — textarea, placeholder "Tell us about your project, goals, and budget..."

**Submit button:** `SUBMIT REQUEST` — full-width red button.

All labels: uppercase monospace, 0.75rem, bold.
All inputs: 2px black border, monospace font, 14px padding, no border-radius.
Focus state: border-color → red.

#### Right: Company Values (Accordion)

Stack of expandable value items (use `philosophy_accordion` component):

```
NO VANITY PROJECTS[+]
BORING PROBLEMS FIRST[+]
SMALL BETS, FAST PROOF[+]
WE'LL TELL YOU "NO"[+]
TRANSPARENT PRICING[+]
NO WIZARDS HERE[+]
```

Each expands on click to reveal a short paragraph:

- **NO VANITY PROJECTS:** We don't build things because they look cool in a pitch deck. Every feature must solve a real problem — faster delivery, fewer errors, less manual work.
- **BORING PROBLEMS FIRST:** The glamorous projects fail. We start with messy data, repetitive tasks, and bottlenecks nobody wants to fix. That's where the real ROI hides.
- **SMALL BETS, FAST PROOF:** One feature. One sprint. Two weeks. See results before committing budget. If it doesn't work — you've lost days, not months.
- **WE'LL TELL YOU "NO":** Sometimes your idea needs a different approach. Sometimes the timing is wrong. We'd rather lose a deal than waste your money on the wrong solution.
- **TRANSPARENT PRICING:** Fixed-stage payments. Full budget control. No black boxes. You know exactly what you're paying for and when.
- **NO WIZARDS HERE:** Good software looks like magic until you see the grind behind it. Edge cases, testing, documentation, fixes. We're engineers, not magicians.

---

### 8. FOOTER

**Border-top:** 2px solid black.
**Background:** White.
**Padding:** 48px vertical.

**Layout:** 4-column grid.

| Column 1 (wider) | Column 2 | Column 3 | Column 4 |
|---|---|---|---|
| **NEXIS** (logo) | **Services** | **Company** | **Connect** |
| Short company description in small monospace text. | Software Development | About | Email: hello@nexis.dev |
| Legal entity info. | UI/UX Design | How We Work | LinkedIn → |
| Address. | Product Analytics | Projects | GitHub → |
| | IT Consulting | Blog | |

**Bottom bar:**
```
© 2026 NEXIS | All rights reserved
Privacy Policy • Terms of Service
```
- Font: 0.75rem monospace, color #999.
- Separator between policies: bullet `•`.

---

## Responsive Behavior Summary

| Element | Desktop (1024+) | Tablet (768-1023) | Mobile (<768) |
|---------|-----------------|-------------------|---------------|
| Nav items | Inline brackets | Inline brackets | Hamburger menu |
| Hero cards | 4 columns | 2 columns | 1 column |
| Service cards | 2x2 grid | 2 columns | 1 column |
| Process steps | 3 + 2 columns | 2 columns | 1 column |
| Project cards | 2 columns | 1 column | 1 column |
| Contact layout | 2 columns (form + values) | 1 column (form → values) | 1 column |
| Footer | 4 columns | 2x2 grid | 1 column |
| H1 size | 5.5rem | 3.5rem | 2.5rem |
| Section padding | 128px | 80px | 48px |

---

## Interaction & Animation Notes

1. **Scroll reveal:** Cards and sections fade-in-up on scroll (Intersection Observer, 0.6s ease-out). Stagger child elements by 100ms.
2. **Card hover:** Border-color transitions from black to red (0.2s ease).
3. **Button hover:** Red darkens to #CC0000 (0.2s ease).
4. **Nav hover:** Text color transitions to red.
5. **Tech marquee:** Infinite horizontal scroll, pauses on hover.
6. **Accordion:** Smooth height transition (max-height or grid-template-rows trick), toggle [+]/[-].
7. **Smooth scroll:** All anchor links use `scroll-behavior: smooth` with offset for sticky nav.
8. **No parallax, no heavy animations.** Keep it fast and clean.

---

## Performance Requirements

- Lighthouse score: 95+ across all categories.
- No external images to load.
- Fonts: Use `font-display: swap`, preload critical fonts.
- Above-the-fold renders in <1s on 3G.
- Total page weight: <500KB (excluding fonts).
- Use semantic HTML5 elements: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.
- ARIA labels on interactive elements.
- Keyboard navigable (tab order, focus states).

---

## File Structure (Suggested)

```
/src
  /app
    layout.tsx
    page.tsx
    globals.css
  /components
    Navbar.tsx
    Hero.tsx
    Services.tsx
    HowWeWork.tsx
    Projects.tsx
    TechStack.tsx
    ContactForm.tsx
    Footer.tsx
    /ui
      NumberedCard.tsx
      TagBadge.tsx
      SectionHeader.tsx
      Button.tsx
      Accordion.tsx
      Marquee.tsx
      FormField.tsx
  /lib
    design-tokens.ts    ← parsed from nexis-design-system.json
  /public
    (no images — intentionally empty)
```

---

## Content Tone Guide

- **Direct and confident.** No fluff, no filler, no "leverage synergies."
- **Short sentences.** Punchy. Declarative.
- **Address the reader.** "You" and "your" — not "our clients" or "one might."
- **Quantify where possible.** Timelines, percentages, prices.
- **Honest about limitations.** "We'll tell you no" and "we stop" if KPIs aren't met.
- **Technical but accessible.** Engineers will respect it, executives will understand it.

---

## Quick Checklist Before Shipping

- [ ] All border-radius is 0px
- [ ] No box-shadows anywhere
- [ ] No stock images or illustrations
- [ ] All headings uppercase
- [ ] Nav items in [BRACKETS]
- [ ] Red underlines on section headers
- [ ] Numbered badges on process cards
- [ ] Form inputs have focus state (red border)
- [ ] Mobile hamburger menu works
- [ ] Smooth scroll to sections
- [ ] Tech marquee animates
- [ ] Accordion expands/collapses
- [ ] All text is real (no lorem ipsum)
- [ ] Fonts loaded (Space Grotesk + JetBrains Mono)
- [ ] Meta tags + OG tags set
- [ ] Favicon set (simple "N" in red square)
