---
name: Agarwal & Agarwal Law Chambers
description: Navy, gold and white. Engraved copperplate line work, Baskervville serif, and Anek Latin UI.
colors:
  navy-950: "#061629"
  navy-900: "#0a2039"
  navy-800: "#10304f"
  gold: "#c9a261"
  gold-light: "#e6cc98"
  gold-ink: "#7a5a1e"
  white: "#ffffff"
  paper: "#f3f6fa"
  line: "#d3dbe5"
  ink: "#0c1f36"
  slate: "#475a72"
  on-navy: "#c3d0df"
  error: "#a3261d"
typography:
  # Largest size of each style. Fluid ranges are in section 3.
  hero:
    fontFamily: Baskervville Variable
    fontSize: 6rem
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: -0.022em
  h1:
    fontFamily: Baskervville Variable
    fontSize: 5rem
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: -0.022em
  h2:
    fontFamily: Baskervville Variable
    fontSize: 3.375rem
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.012em
  h3:
    fontFamily: Baskervville Variable
    fontSize: 1.625rem
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: -0.012em
  entry:
    fontFamily: Baskervville Variable
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.35
  reading:
    fontFamily: Baskervville Variable
    fontSize: 1.1875rem
    fontWeight: 400
    lineHeight: 1.7
  lead:
    fontFamily: Anek Latin Variable
    fontSize: 1.375rem
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: Anek Latin Variable
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  action:
    fontFamily: Anek Latin Variable
    fontSize: 1.0625rem
    fontWeight: 500
    lineHeight: 1.2
rounded:
  control: 2px
  dialog: 3px
  round: 50%
spacing:
  gutter-min: 20px
  gutter-max: 80px
  section-min: 72px
  section-max: 132px
  header: 84px
  content-max: 1360px
components:
  button-primary:
    backgroundColor: "#cda766"
    textColor: "{colors.navy-950}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: 12px 28px
    height: 52px
  button-ghost:
    textColor: "{colors.white}"
    typography: "{typography.action}"
    rounded: "{rounded.control}"
    padding: 12px 28px
    height: 52px
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: 12px 14px
    height: 52px
  side-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  note:
    backgroundColor: "{colors.navy-900}"
    textColor: "{colors.white}"
    typography: "{typography.entry}"
  footer:
    backgroundColor: "{colors.navy-950}"
    textColor: "{colors.on-navy}"
---

# Design system: Agarwal & Agarwal Law Chambers

This file describes the website as it is built. Where it and the code disagree, the code is right and this file needs correcting. Tokens and styles are in `src/styles/global.css`, line artwork is in `src/lib/art.ts`, and components are in `src/components/`.

**Contents:** 1 Overview · 2 Colour · 3 Typography · 4 Layout · 5 Depth and shape · 6 Signature artwork · 7 Components · 8 Motion · 9 Page templates · 10 Words · 11 Accessibility · 12 Performance · 13 Do and don't · 14 How to extend it · 15 Known gaps

---

## 1. Overview

The site serves two readers. One is worried, holding a notice with a date on it. The other is a company deciding whether these advocates understand its work. Both need the same thing: calm, order and a plain answer.

**The idea: engraved, not decorated.** Legal authority has long been expressed in fine line work, on seals, certificates and stamp paper. The site takes that language and draws it in gold on navy. Cuttack adds its own version, *tarakasi*, the silver filigree the city is known for.

**Four principles**

1. **One ornate thing.** The gold wheel is the only elaborate object. Everything around it stays quiet so that it can be seen.
2. **Lines separate, boxes do not.** Content is divided by hairlines and changes of background, rarely by cards.
3. **Serif for reading, sans for using.** Headings and long text are in Baskervville. Menus, labels, buttons and forms are in Anek Latin.
4. **State facts, claim nothing.** The Bar Council of India restricts how advocates may present themselves. The design never boasts, and neither do the words.

---

## 2. Colour

### Core palette

| Token | Value | Use |
|---|---|---|
| `--navy-950` | `#061629` | Footer; text on gold buttons |
| `--navy-900` | `#0a2039` | Header, hero, page mastheads, navy sections, entry notice |
| `--navy-800` | `#10304f` | Selected row in search |
| `--gold` | `#c9a261` | Rules, line artwork, focus ring on navy |
| `--gold-light` | `#e6cc98` | Links and active items on navy |
| `--gold-ink` | `#7a5a1e` | Links, roles and time limits on light backgrounds |
| `--white` | `#fff` | Main page background; headings on navy |
| `--paper` | `#f3f6fa` | Alternate light section; side panels |
| `--line` | `#d3dbe5` | Hairlines on light backgrounds |
| `--ink` | `#0c1f36` | Main text on light backgrounds |
| `--slate` | `#475a72` | Secondary text on light backgrounds |
| `--on-navy` | `#c3d0df` | Body text on navy |
| `--line-navy` | `rgb(201 162 97 / .26)` | Hairlines on navy |

### The three golds

This is the rule most easily broken.

- **On navy, text is `--gold-light`.** Lines and artwork are `--gold`.
- **On white or paper, text is `--gold-ink`.** Plain `--gold` on white has a contrast of only 2.4:1 and must never carry words.
- **Buttons** use their own gold, `#cda766`, with a lighter band, `#efdcb2`, that slides across on hover.

### Measured contrast

| Text | Background | Ratio |
|---|---|---|
| `--ink` | white / paper | 16.6 / 15.3 |
| `--slate` | white / paper | 7.1 / 6.5 |
| `--gold-ink` | white / paper | 6.3 / 5.9 |
| White | `--navy-900` | 16.4 |
| `--on-navy` | `--navy-900` / `--navy-950` | 10.5 / 11.6 |
| `--gold-light` | `--navy-900` / `--navy-950` | 10.5 / 11.7 |
| `--navy-950` | button gold | 8.1 |
| Error red `#a3261d` | white | 7.4 |

WCAG AA asks for 4.5:1 for normal text. Every pair above passes.

### One-off values

These appear once or twice, for a single job. Do not reuse them elsewhere. If one is needed in a second place, make it a token first.

| Value | Where |
|---|---|
| `#14395c` | Soft glow behind the hero wheel |
| `#e4ebf3` | Header links at rest |
| `#a9bace` | Sector names at rest on the home page |
| `#8fa3ba`, `#9fb2c8` | Search placeholder; result type |
| `#8fa9c4` | Blue strokes of the large practice icon |
| `#a67c2c` | Gold strokes of small icons on light backgrounds |
| `#8494a8` | Form field border, 3.1:1 on white |
| `#94a6bb` | Disclaimer line in the bottom strip |
| `#a3261d` | Form errors only |

### Section rhythm

Backgrounds alternate between `.light` (white), `.light.paper` (pale blue-grey) and `.navy`. Place a `<Band />`, a one-pixel gold line, where a page changes between light and navy. Two light sections need no line between them.

---

## 3. Typography

| Role | Typeface | Why |
|---|---|---|
| Headings, reading text, entries | **Baskervville** (`--serif`) | A Baskerville revival. The style belongs to books and formal printing, so it reads as legal without gavels or columns. Its sharp contrast suits the engraved artwork. |
| Navigation, body, labels, forms | **Anek Latin** (`--sans`) | Open, clear shapes at small sizes. It belongs to a family that also covers Odia and Devanagari, so translated pages could keep the same voice. |

Both are open-source Google Fonts. They are served from the site itself through Fontsource, with the main Latin files preloaded.

### Scale

| Style | Selector | Size | Line height | Tracking |
|---|---|---|---|---|
| Hero | `.hero h1` | `clamp(2.75rem, 6vw, 6rem)` | 1.04 | -.022em |
| Page title | `h1` | `clamp(2.5rem, 5.2vw, 5rem)` | 1.04 | -.022em |
| Section | `h2` | `clamp(2rem, 3.5vw, 3.375rem)` | 1.12 | -.012em |
| Detail section | `.detail h2` | `clamp(1.75rem, 2.4vw, 2.25rem)` | 1.12 | -.012em |
| Article section | `.article h2` | `clamp(1.5rem, 2vw, 1.875rem)` | 1.12 | -.012em |
| Sub-heading | `h3` | `clamp(1.375rem, 1.7vw, 1.625rem)` | 1.25 | -.012em |
| Statement | `.statement` | `clamp(1.625rem, 3vw, 2.875rem)` | 1.34 | -.012em |
| Sector name | `.stage .name` | `clamp(1.5rem, 2.35vw, 2.25rem)` | 1.2 | 0 |
| Entry title | `.row b`, `.plist b`, `.faq summary` | `1.25rem` | 1.3 to 1.4 | 0 |
| Time limit | `.row .time` | `1.375rem` | 1.3 | 0 |
| Reading text | `.serif` | `1.1875rem` | 1.7 | 0 |
| Lead | `.lead` | `clamp(1.1875rem, 1.5vw, 1.375rem)` | 1.55 | 0 |
| Body | `body` | `1.0625rem` (17px) | 1.6 | 0 |
| Navigation | `.nav a` | `1.0313rem` | 1.6 | 0 |
| Small | `.row small` | `1rem` | 1.5 | 0 |

### Rules

- The serif is always weight 400. Size creates hierarchy, not boldness.
- The sans is 400, with 500 for buttons, links, form labels and roles.
- Body copy is 17px (`1.0625rem`). Secondary UI metadata, captions and badges stay `>= 13px` (`>= 14px` for readable controls and mobile touch interfaces); mobile form inputs stay `>= 16px` (`1rem`) to prevent iOS Safari focus zoom.
- Sentence case everywhere. No small all-caps kickers above headings.
- Do not colour or italicise one word of a heading for effect.
- Figures are always lining figures, so dates and sections sit level in legal text.
- Keep lines readable: `.prose` is capped at 40rem and `.lead` at 42em.
- Headings use `text-wrap: balance` and paragraphs `text-wrap: pretty`.

---

## 4. Layout

| Token | Value | Meaning |
|---|---|---|
| `--gut` | `clamp(20px, 5vw, 80px)` | Page side margin |
| `--sec` | `clamp(72px, 8.6vw, 132px)` | Space above and below a section |
| `--head` | `84px` | Header height |
| `.wrap` | up to `1360px` | Content width |

### Grids

| Class | Columns on wide screens | Used for |
|---|---|---|
| `.two` | 5 : 7 | Heading beside text |
| `.head.split` | 7 : 5 | Section heading with a lead on the right |
| `.chapter` | 4 : 8 | Practice group beside its list |
| `.detail` | 7.6 : 4.4 | Detail page with side panel |
| `.trio` | 3 equal | Advocates |
| `.sgrid` | 3 equal | All sectors |
| `.cols` | 1.7 : 1 : 1.15 : 1.35 : 1.2 | Footer |

Columns are deliberately unequal. Text aligns left; nothing is centred or justified.

### Breakpoints

Each component changes where its own content needs it, so there is no single set. The important ones:

| Width | What changes |
|---|---|
| 640px | Sector grid, tick lists and issue lists go to two columns; entry notice leaves its compact phone layout |
| 720px | Advocates sit side by side |
| 760px | Footer groups go to four columns |
| 900px | Main two-column layouts begin; the home sector list becomes interactive; the wheel moves to the right |
| 1000px | Detail pages gain the sticky side panel; sector grid goes to three columns |
| 1080px | Full navigation replaces the menu button |
| 1200px | Footer becomes one row; its bottom strip becomes one line |

On phones the home sector list becomes a horizontal, snapping row. Everything else stacks.

---

## 5. Depth and shape

**The site is flat.** Depth comes from navy against white, and from the wheel. The search dialog has the only drop shadow, `0 40px 120px rgb(0 0 0 / .5)`.

**Corners are nearly square.** Buttons and fields have a 2px radius and the search dialog 3px. Only icon buttons and the seal are round. Never use pill shapes or large rounded cards.

**Lines**

| Line | Use |
|---|---|
| 1px `--line` | Between rows on light backgrounds |
| 1px `--line-navy` | Between rows on navy |
| 1px `--gold` | `<Band />` between sections; top of each step in "How we handle a matter" |
| 2px `--gold` | Top of the side panel and the "message sent" notice |

**Layers (`z-index`)**: header 40, reading progress 45, entry notice 50, skip link 60. Menus and search are native dialogs, so the browser places them on top.

---

## 6. Signature artwork

### Hero monument, masthead plates & sector engravings

Architectural and domain copperplate SVG line work generated at build time (`src/lib/heroArt.ts`, `src/lib/art.ts`, and `src/lib/practiceArt.ts`).

- **Home hero monument (`HeroMonument.astro`):** Supreme Court cupola, classical columns, scales and dais rendered on `760 × 600` viewBox with subtle pointer depth parallax on fine-pointer desktops.
- **Inner page mastheads (`.mast`):** Standardized compact height (`min-height: 390px` on desktop, ~`444px–453px` with artwork) paired with scoped `HeroPlate`, static multi-color `PracticePlate`, or `Plate` graphics (`max-width: 340px` desktop, `260px` mobile).
- **Twelve sector plates (`480 × 400`):** Gold on navy (`--gold`, `--gold-light`, `--navy-900` fill masking `.f`), self-drawing once when entering view.
- **Practice plates (`PracticePlate.astro`):** Multi-color architectural/statutory compositions for each of the fifteen practice subpages.

| Sector | Subject |
|---|---|
| Steel and Metals | A rolled section, drawn in contour |
| Mining and Minerals | The benches of an open-cast pit |
| Maritime, Ports and Shipping | A hull, in naval architect's sections |
| Power and Renewable Energy | Conductors hung between towers |
| Banking and Financial Services | A banknote rosette |
| Infrastructure and Construction | The stays of a cable bridge |
| Real Estate and Development | A layout plan and its plots |
| Government and Public Sector | A colonnade in elevation |
| Manufacturing and MSME | Two gears in mesh |
| Technology and Start-ups | A lattice of nodes |
| Healthcare and Pharmaceuticals | A double helix, unwound |
| Education and Institutions | The leaves of an open book |

Stroke is `.9` in `--gold`. Class `k` is the key line, `1.2` in `--gold-light`. Class `t` is fine detail, `.55` and fainter. Class `f` fills with navy to hide lines behind it.

### Practice icons

Fifteen icons, one for each practice area, on a 48-unit grid. Strokes are 1.25 with round ends and no fills. Each has two parts: the main drawing in the text colour, and one detail in gold. They are drawn for this site. Do not mix in an icon library.

### Portraits

Active website portraits (`*-advocate-pen-4k.jpg` in `src/assets/people/`) in exact 4:5 studio proportion (`3840 × 4800` JPEGs), alongside all preserved variants in `src/assets/people/`:
- `*-advocate-pen-4k.jpg` / `*-advocate-pen-white-4k.jpg` (`3840 × 4800` 4K UHD navy & white studio backgrounds, Montblanc pocket fountain pen clipped in chest welt)
- `*-advocate-4k.jpg` / `*-advocate-white-4k.jpg` (`3840 × 4800` 4K UHD navy & white studio backgrounds, no pocket pen)
- `*-advocate.jpg` (`1600 × 2000` navy studio court-attire set)
- `dilip-kumar-agarwal.jpg`, `abhisek-agarwal.jpg`, `abhijeet-agarwal.jpg` (original non-court portraits)

All dark-backdrop variants share one midnight navy studio background with a soft light behind the shoulders and dark corners. Any new site portrait must match.

- Active website portraits use strict Indian High Court Advocate dress (`*-advocate-pen-4k.jpg`) — crisp white poplin shirt, closed collar, twin straight-cut white Advocate's bands, matte black court coat with a subtle black-and-gold pocket pen clipped into the left chest welt, and pleated black Advocate's gown. No open collars, patterned cloth or pocket squares.
- Never smooth skin or reshape a face.
- Get the person's approval before publishing.

### Logo

`src/assets/brand/logo.png` pairs the Chambers shield crest (navy wings with a hairline brass-gold perimeter, pointed negative-space archway, and ascending brass-gold arrow) alongside the horizontal `AGARWAL & AGARWAL / LAW CHAMBERS` wordmark in gold on navy. It renders up to 192px wide in the header on small screens, 214px on large screens, 192px in the Rule 36 entry modal (152px on small screens), and 228px in the footer. On `/about/`, `src/assets/brand/seal.png` displays the stacked vertical lockup in navy and brass-gold on a framed `--paper` archival plate.

---

## 7. Components

### Buttons and links

| Style | Class | Use |
|---|---|---|
| Gold | `.btn` | The main action. One in each group |
| Outline | `.btn.ghost` | The second action |
| Text link | `.link` | Everything else |

Buttons are at least 52px tall, with 12px × 28px padding. On hover a band of light slides across the gold; on press the button moves down 1px. Text links have a permanent underline that withdraws on hover. There are no arrows after link text.

### Header

Sticky and 84px tall. In browsers that support it, the header starts transparent and turns solid navy over the first 140px of scrolling; elsewhere it is always solid. The current page is gold with an underline. Below 1080px the links move into a full-screen menu.

### Search

Opens from the header icon or with Ctrl K. Results come from `/find.json`. Arrow keys move, Enter opens, Escape closes. If nothing matches, it suggests what to try instead.

### Entry notice (`Gate.astro`)

The Bar Council of India Rule 36 notice, displayed as a centered modal card on first visit.

- `.gate-card` uses a flex column (`overflow: hidden`) with fixed header, scrollable body (`.gate-body`), and pinned footer actions (`.gate-foot`) so **"I agree & enter"** and **"I do not agree"** always remain visible without scrolling on compact and landscape mobile screens.
- Nothing behind it can be reached until the visitor agrees (`inert` background + keyboard `Tab` wrapping).
- The choice is stored in the browser as `aalc-notice` with the value `2026-12`. **If the notice wording changes, change that value in both `Base.astro` and `site.ts`** so that visitors are asked again.
- A page opts out with `gate={false}`. Only the disclaimer and privacy pages do this.

### Masthead (`Mast.astro`)

Opens every inner page in a compact, consistent height (`min-height: 390px` desktop): optional breadcrumb, `h1` (`clamp(2.125rem, 3.6vw, 3.5rem)`), lead, and scoped artwork on the right (`max-width: 340px` desktop, `260px` mobile).

### Lists

| Component | Class | Use |
|---|---|---|
| Practice index | `.plist` | Icon and name; the icon lifts 3px on hover |
| Document rows | `.row` | Paper or step, time limit, explanation |
| Tick list | `.ticks` | Short facts in two columns, divided by lines |
| Issue list | `.issues` | Term beside its explanation |
| Notes | `.post` | Topic, title, summary |
| Questions | `.faq` | Native expanding rows, so they work without scripts |

### Sector exhibition & sector stage

- **Home page (`.sector-viewport`):** Horizontal exhibition (1 card on mobile, 2 at `560px`, 3 at `840px`, 4 at `1180px`) with group tabs, `44×44px` circular prev/next controls, GPU `scaleX()` progress indicators (`52×44px` tap targets), and touch swipe support.
- **Sectors index:** Full 3-column responsive grid (`.sgrid`) displaying all twelve sectors.

### Side panel and note

`.side` is a paper panel with a 2px gold top, and sticks while the reader scrolls. `.note` is a navy block with serif text, used for "What to watch". Use one note per page at most.

### Contact brief & Chambers (`ContactChambers.tsx`)

Implemented with React, shadcn/ui primitives, Radix Select, and Lucide icons:

- Equal-height two-column grid on desktop (`Speak with Counsel` navy card alongside `Submit a Matter Brief` paper form card).
- Visible labels above every field; `16px` mobile input typography (`min-h-11` = `44px` height) to prevent iOS Safari zoom and maintain accessible touch targets; WCAG AA contrast placeholders (`#576a82`).
- Validation on blur and submit; button updates to `"Sending..."`; success replaces form only after `/enquiry.php` accepts the brief.

### Footer

Eight main pages in two groups, then the two office addresses.

| The Chambers | Our work |
|---|---|
| About, People, Insights, Contact | Practice areas, Sectors, Courts and tribunals, Time limits |

A darker strip below holds the copyright and the Disclaimer and Privacy links. **Never list individual practice areas or sectors here.** They have their own index pages.

---

## 8. Motion

Motion shows what changed, or marks one moment. It is never added to make a page feel busy.

Standard curve: `--ease`, `cubic-bezier(.22, .7, .2, 1)`.

| Moment | Duration |
|---|---|
| Colour changes | .2 to .3s |
| Underlines | .4 to .6s |
| Question opening | .45s |
| Page change | .28s, with moving elements at .42s |
| Button sheen | .8s |
| Entry notice leaving | .9s, with the hero text rising behind it |
| Portrait on hover | 1.2s, to 102.5% |
| Plate drawing itself | 1.5s, each line starting 9ms after the last |

- A sector plate moves into place between the index and its page. Portraits do the same.
- Articles have a 2px gold reading progress line.
- Sections do not fade or slide in on scroll. Do not add this.
- With reduced motion switched on, the wheel stays still, plates appear complete and transitions are effectively instant.

---

## 9. Page templates

| Page | Structure |
|---|---|
| Home | Hero, statement, practice index, sector exhibition, document finder, advocates (`trio` preview), offices, recent notes |
| The Chambers | Masthead, how it began, outlook, 4-stage method, seal & values, link to advocates |
| People | Masthead, three horizontal rule-separated advocate dossiers (`roster` / `dossier`: portrait, role/tenure, focus, opening bio, facts, clickable practice links, direct contact) |
| Practice area | Masthead with plate; introduction, what we handle, time limits, questions, related notes; side panel with governing law, courts, sectors and advocates |
| Sector | Masthead with plate; introduction, where legal questions arise, what to watch; side panel with practice areas and next sector |
| Advocate | Portrait beside full biography, areas of practice, details and direct contact |
| Note on the law | Progress line, sections in reading text, points to check, sources |
| Time limits | Filter, then grouped rows |

"Start with the paper in your hand" on the home page is the most useful idea on the site. It begins with the document a visitor is holding, not with a legal category. Keep it prominent.

---

## 10. Words

- Plain, short and exact. Name the section, the court and the number of days.
- Use "we" for the Chambers and "you" for the reader.
- Explain a legal term the first time it appears.
- A button says what happens: "Send message", "See all time limits".
- Date legal content, and cite the source of every time limit.

**Never publish:** claims to be best, leading or top; success rates; client names; testimonials; fees or offers; or any invitation to engage the Chambers. This follows the Bar Council of India's rules on advertising. The partners should approve all legal content and any change to the disclaimer.

---

## 11. Accessibility

The target is WCAG 2.2 AA.

- One `h1` on each page, with headings strictly ordered (`h1 → h2 → h3`, no skipped levels).
- A 2px focus outline with a 4px gap: `--gold` on navy, `--gold-ink` on light.
- Interactive controls and touch links hit at least `44×44px` on touch screens; mobile inputs use `16px` font sizing to avoid browser auto-zoom.
- `viewport-fit=cover` paired with `env(safe-area-inset-*)` padding protects notched iOS/Android screens.
- A skip link comes first on every page; background landmarks become `inert` while the Gate modal is active.
- Decorative artwork is hidden from screen readers. Portraits have descriptions.
- Colour is never the only signal.
- Everything works keyboard-only; content pages work without client scripts (`ContactChambers` progressively handles form posts).
- Pages must not scroll sideways at `360px` wide or in phone landscape.

---

## 12. Performance

- Most pages ship static Astro HTML (`build.inlineStylesheets: 'auto'`), preloaded variable `woff2` fonts, and optimized `webp` portraits/logos.
- Unused legacy `wheel.png` (`4.1 MB`) and Three.js `wheel.ts` (`544 KiB`) imports are detached from production routes; React/Radix client hydration ships strictly on `/contact/`.
- CSS animations use GPU `transform` / `opacity` without layout-property transitions (`width`, `height`), and respect `prefers-reduced-motion`.

---

## 13. Do and don't

| Do | Don't |
|---|---|
| Use a single gold line between sections | Use patterned or woven strips |
| Let the wheel be the only ornate element | Add a second decorative motif |
| Use `--gold-ink` for gold text on white | Put `--gold` text on white |
| Divide with lines and space | Put everything in rounded, shadowed cards |
| Keep the footer to main pages | List every practice area and sector in it |
| Draw new icons in the same two-part style | Mix in stock icons or emoji |
| Show the subject of the work | Use stock photographs of gavels, scales or handshakes |
| Write facts with dates and sections | Write slogans or superlatives |

**Tried and removed, December 2026**

- **The woven "guilloche" strip.** It stood between sections to suggest stamp paper. At real size it became a busy ribbon and competed with the wheel.
- **The 33-link footer.** It repeated pages that already have their own indexes.
- **The large contact block above the footer.** It repeated the Contact page.

---

## 14. How to extend it

**Add a practice area**
1. Add the entry to `src/data/practices.ts`.
2. Draw a two-part icon in `src/lib/art.ts` under the same slug.
3. Add the slug to the right advocates in `src/data/firm.ts`.
4. Correct the number of areas wherever it is written out, on the home, Chambers and practice index pages.

**Add a sector**
1. Add the entry to `src/data/sectors.ts`.
2. Draw a 480 × 400 plate in `src/lib/art.ts` under the same slug.
3. Correct the word "Twelve" on the sector index page.

**Add a note on the law**
1. Add the entry to `src/data/insights.ts`, with its date, sources and points to check. The home page shows the first three in the list, so put the newest first.

**Before publishing any change**
1. Run `npm run check` and `npm run build`.
2. Look at the page at 390, 768, 1024 and 1440px wide.
3. Go through it once with only the keyboard.
4. Upload the new `dist` folder.

---

## 15. Known gaps

- `--navy-700` is defined but nothing uses it. Use it or remove it.
- A few pages have small inline spacing styles that could become classes.
- The one-off colours in section 2 are not tokens yet.
- There are no photographs of the offices.
- The original portrait photos are soft at full size, the one of Dilip Kumar Agarwal most of all. A new portrait session would give sharper files.
- There is no Odia or Hindi version, though the typeface family allows for one.
- Safari, Firefox and real phones have not been tested.
