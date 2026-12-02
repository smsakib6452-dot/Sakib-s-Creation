# DESIGN.md — Sakib's Creation

The design rules for sakibscreation.vercel.app. Every page and component follows this file.
Goal: look like the work of one real designer with a clear taste, not a generated template.

Chosen direction: **"Direction D" — simple editorial with one orange.** Light warm paper background,
an elegant serif for headings with one orange italic word, plain sans for reading, lots of space,
thin lines, real photo in colour, real screenshots. Calm and trustworthy for local businesses,
mature enough for international clients. Demo: https://claude.ai/artifact/1UBJCDvqJnZKfnWrnjJ8RH#artboard-DirectionD

Why this one (decided on the user's behalf):
- Least "AI-looking" of the five explored: no glow, 3D, grain or gimmicks; taste carried by type and space.
- Light background reads well on cheap phones and in daylight; most Bangladeshi clients browse on phones.
- Different from the many dark "cinematic" portfolios on Instagram, so it is remembered.
- Proof (real work) and contact stay the loudest things on the page.

Ideas kept from the other references:
- Kimi (getlayers): projects stack on scroll like a pile of cards (the one signature motion).
- Marcus Vane (getlayers): a dark closing band with a huge email address.
- Kai Nomura (getlayers): paper background, serif headlines, meta row, numbered process list.
- dennissnellenberg.com / gilhuybrecht.com: real person + real work early, plain words, availability line.
Nothing is copied: our photo, words, colours and work are Sakib's own.

---

## 0. Page order

Header → Hero → Meta row → Selected work (stack) → Services → About → How it works → Contact band → Footer.

Hero: "Available for new projects" line · H1 with one orange italic phrase · two buttons (See my work / WhatsApp me) · colour cut-out portrait with NO frame or box, standing on the hero's bottom line (its cropped bottom edge meets the meta row's top border, so it never looks pasted on).

## 1. Color

| Token | Value | Role |
|---|---|---|
| `--paper` | `#F6F3EE` | Page background |
| `--paper-2` | `#EDE6DC` | Photo frame, card behind card, subtle fills |
| `--card` | `#FFFFFF` | Project cards, form fields |
| `--line` | `#D9D2C7` | All borders and dividers (1px) |
| `--ink` | `#1A1714` | Headings, body text, dark buttons, contact band background |
| `--ink-2` | `#5C564F` | Secondary text (6.5:1 on paper) |
| `--ink-3` | `#665F57` | Meta labels, captions (5.7:1 on paper) |
| `--ink-4` | `#948B80` | Large decorative numerals only, 40px+ (3:1) |
| `--orange` | `#E8571A` | Primary button bg, the orange italic word in headings (large text only, 3.3:1) |
| `--orange-text` | `#C2410C` | Orange for small text and links on paper (4.7:1) |
| `--orange-on-dark` | `#F26522` | Orange inside the dark contact band |
| `--on-orange` | `#1A1714` | Text on orange buttons (4.9:1). Never white on orange. |
| `--success` | `#2F9E44` | "Available" dot, Live project dot |
| `--whatsapp` | `#25D366` | WhatsApp icon only |

Rules
- Orange appears in exactly three ways: the primary button, ONE italic word/phrase per heading, and links. Nothing else.
- The only dark area is the contact band (and the footer under it).
- No gradients, glows, grain, glass, dot grids, shadows.

## 2. Typography

| Family | Use |
|---|---|
| **Archivo** (400–800, 800 for headings) | H1, H2, H3, project numbers, process numbers, body, buttons, nav, labels, forms |
| **Archivo Black** (400) | Brand wordmark (`SAKIB'S CREATION`) |
| **Bangla version**: Hind Siliguri | Archivo has no Bangla letters |

Scale (desktop / mobile)

| Name | Size | Line height | Use |
|---|---|---|---|
| display | 88 / 44px | 1.0 | H1 |
| h2 | 64 / 36px | 1.0 | Section headings (Selected work, Services, About, Contact) |
| h2-small | 52 / 32px | 1.0 | Process heading |
| h3 | 36 / 28px | 1.0 | Project titles, service titles, process step titles |
| numeral | 44 / 32px | 1.0 | Project "01", process "01" |
| lead | 20 / 18px | 1.5 | Intro text |
| body | 16px | 1.6 | Paragraphs (never smaller) |
| meta | 12–13px, uppercase, 0.08–0.1em tracking | 1.4 | Meta row labels, project meta line only |

Rules
- Headings in sentence case, weight 800, tracking `-0.03em`, line-height `1.0`; one phrase in orange (colour only, no italic). Never two orange phrases in one heading.
- Paragraph width ≤ 680px.
- No mono "terminal" labels, no `01 //`, no "PHASE 01 •".

## 3. Spacing and layout

- 4px base: 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 72, 96, 120, 128.
- Section padding: 128px desktop / 72px mobile. Content width 1240px, side padding 40px desktop / 20px mobile.
- Left-aligned by default. 12-column grid on desktop; everything stacks to one column below 768px.

## 4. Shape

- Radius: 6px images and photo frame · 12px cards · 999px buttons and pills.
- Borders 1px `--line`. No shadows.

## 5. Components

**Buttons** — height 52px (48 inside cards), padding 0 26px, Jakarta 600 15–16px, pill.
- Primary: `--orange` bg, `--on-orange` text. Hover: `--ink` bg, `--paper` text.
- Dark: `--ink` bg, `--paper` text (nav "Let's talk", "Visit live site").
- Outline: 1px `--ink`, `--ink` text. Hover `--paper-2` bg.
- Text link: `--ink` 600 with underline on hover. Focus (all): 2px `--orange-text` outline, 2px offset.

**Header** — symbol + wordmark "SAKIB'S CREATION" (Archivo Black, 15–16px), nav links `--ink-2`, dark "Let's talk" pill. Sticky with `--paper` background and bottom `--line` after scroll. Mobile: menu button 44px, full-screen menu with Archivo 800 links 28px. Brand line: From sketch to launch.

**Meta row** — 4 cells between top and bottom lines: Based in / I make / Tools / Clients. Label = meta style, value = body. 2×2 on mobile.

**Project stack (signature motion)** — one white card per project: screenshot (16:10, 7 cols) + text (5 cols): orange numeral "01", serif title, one paragraph, meta line "LIVE PROJECT · DESIGN & DEVELOPMENT · 2026", dark "Visit live site ↗" + text link "View details". Cards are `position: sticky` with a small top offset each, so the next card slides over the previous one. Pure CSS sticky. `prefers-reduced-motion`: plain list. Mobile: image on top, text below, same stacking.

**Project details** — drawer from the right on desktop (560px), bottom sheet on mobile (90vh), `--paper` bg, close button 44px, Esc closes, focus trapped.

**Services** — list rows divided by `--line`: serif title (32px) · one sentence · "What you get" toggle. No identical feature cards.

**Process** — heading left (5 cols), list right (7 cols): grey serif numeral, serif step name, one sentence.

**Contact band** — `--ink` background: H2 with italic orange phrase, the email in serif 48px underlined in orange, a WhatsApp button, one reassurance line.

**Forms** — fields 52px, `--card` bg, 1px `--line`, radius 8, 16px text, label above. Focus: border `--ink`.

## 6. Imagery and icons

- Portrait: Sakib's real photo, in colour, transparent background, placed directly on the paper with no frame, box or circle behind it. Its bottom edge always sits on a line or the section edge. Never AI images of Sakib.
- Project images: real screenshots, 16:10, radius 6.
- Icons: lucide-react, 20px, stroke 1.75, `--ink-2`. No emoji.

## 7. Motion

- Signature: the project stack. Nothing else may compete with it.
- Everything else: fade + 12px rise on first view, 400ms ease-out. No letter-by-letter reveals, no preloader, no custom cursor, no magnetic buttons, no marquee, no sound.
- Respect `prefers-reduced-motion` everywhere.

## 8. Do not use

Dark full-page theme · glows · grain · glass · gradients · mono labels · `01 //` · more than one orange phrase per heading · white text on orange · emoji icons · fake numbers or claims · stock photos.
