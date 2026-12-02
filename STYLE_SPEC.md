# STYLE_SPEC — "402 glass" restyle

Source: `Screen_Recording_2026-12-01_at_9_37_50_PM.mov` (2828×1498 @ 60 fps, 34.5 s).
Frames pulled with ffmpeg at 2 fps (whole clip) and 10 fps (7–9 s page change, 31–34 s theme toggle).
Hex values below were sampled from the frames (JPEG, so ±3 per channel). All values live in
`app/src/styles/tokens.css`; nothing below should be hard-coded in components.

This is a visual and motion spec only. Content, data, routes and the hard rules in `CLAUDE.md`
(team level only, icon + word + color for status, sample-data label, WCAG 2.2 AA) still apply.

---

## 1. Color

**Decision (Dec 1): colors come from the 402d SWEG emblem (`logo.png`), not the rose/wine of the
reference.** The reference still drives *where* color goes (filled hero, one filled tile per row,
dark feature card, dark pill buttons, glowing active nav). Only the hues changed.

### Sampled from the emblem
| Emblem part | Sampled | Token | Used for |
|---|---|---|---|
| Shield navy | `#000c84`, `#002490` | `--brand #0B2A8F` | filled tiles, accent word, links, chart series family |
| Globe royal blue | `#003c9c`, `#00489c` | `--hero-a #2F5BC4` → `--hero-b #0A1F7A` | hero gradient |
| Deep shield shadow | — | `--navy #0A1236`, `--ink-navy #070C24` | feature card, primary pills, selected chips, body ink |
| Gold border / wrench / bolts | `#fcd83c`, `#a86c00` | `--gold #F2C230`, glow `#FDE68A → #D49A12` | active nav circle, % ring, hero dot, dark-mode accent |
| Red continents | `#e1182b` | `--red #E1182B` | bell count badge only. Off target uses `--bad-*` so red still means status |
| Silver gear | grey | glass tints | `--glass rgba(230,236,248,.62)`, `--card rgba(247,249,255,.64)` |

### How the reference roles map
| Reference (sampled) | Role | Now |
|---|---|---|
| Hero `#963f52 → #731a38` | hero banner | `#2F5BC4 → #0A1F7A` |
| Tile `#790f37` | filled KPI tile, bars | `#0B2A8F` (dark mode `#1D4FC4`) |
| Plum `#241117` | feature card | `#0A1236` |
| Near-black `#200f15` | dark pills | `#070C24` |
| Sidebar `#3c2831` | icon rail | `rgba(10,18,54,.92)` |
| Glow `#dfa6b5` | active nav | gold radial, navy icon |
| Glass `#dccaca` | panel | silvery blue glass |
| Background `#532f3b` blurred room | backdrop | navy/steel gradient mesh with a small gold lamp glow |

### Dark mode
Panel `rgba(12,18,46,.74)` over a near-black navy mesh, cards `rgba(255,255,255,.05)`, text
`#EEF2FC / #CFD7EC / #A9B4D0`, accent word gold `#F2C94C`, chart series `#8FB1FF`.

### Status (reserved for status; always icon + word + color)
| Status | bg | fg (icon) | text |
|---|---|---|---|
| On target | `#DCEFDC` | `#1E6B2A` | ink |
| Watch | `#FBEBC8` | `#7A4E00` | ink |
| Off target | `#FADDE0` | `#B0141F` | ink |

## 2. Type

The reference font is a geometric sans with single-storey `a`, round `o`, flat terminals: **Outfit**
(Google Fonts; self-hosted through `@fontsource/outfit` so it works offline). IBM Plex Mono stays for
work-item IDs.

| Role | Size / line | Weight | Notes |
|---|---|---|---|
| Page title | 56 / 60 | 300 | letter-spacing −0.02em, accent word in brand blue (gold in dark) |
| Hero headline | 22 / 28 | 500 | one word italic |
| Card title (large) | 30 / 36 | 400 | "Close the quarter stronger" |
| Card title | 17 / 22 | 500 | |
| Big number | 56 / 60 | 400 | "$559K" |
| KPI tile number | 34 / 40 | 400 | |
| Top bar title | 22 / 28 | 400 | with 18 px icon |
| Date line | 12 / 16 | 400 | muted |
| Body | 14 / 20 | 400 | |
| Small / captions | 12–13 / 16–18 | 400 | muted |
| Chip / pill | 12–13 / 16 | 500 | |

## 3. Shape, space, depth

| Token | Value | Where |
|---|---|---|
| `--r-panel` | 28px | the one big glass panel |
| `--r-card` | 22px | cards, KPI tiles, table card |
| `--r-tile` | 16px | stat tiles inside cards, week chips |
| `--r-pill` | 999px | every button, chip, search, segmented bar |
| Panel inset | 16px from viewport edges (reference ~48 px at 2828 wide ≈ 24 px CSS) | |
| Sidebar | 56px wide dark pill, 28px radius, 16px inset inside panel | |
| Card padding | 20–24px | |
| Grid gap | 16px | |
| Hairlines | `rgba(29,10,16,.08)` | dividers, table rows |
| Inner highlight | `inset 0 1px 0 rgba(255,255,255,.65)` + 1px border `rgba(255,255,255,.55)` | panel, cards |
| Panel shadow | `0 30px 80px -20px rgba(60,10,30,.45)` | |
| Card shadow | `0 1px 2px rgba(60,10,30,.06), 0 8px 24px -12px rgba(60,10,30,.18)` | |
| Card hover shadow | `0 2px 4px rgba(60,10,30,.08), 0 18px 40px -16px rgba(60,10,30,.32)` | |
| Blur | panel `blur(30px) saturate(140%)`; background photo blur ≈ 40px | |

Cards inside the panel do **not** add their own `backdrop-filter` (the panel already blurs, and nested
blur is slow). They are translucent fills only.

## 4. Components (reference → this app)

| Reference | Look | Used here for |
|---|---|---|
| Floating glass panel over blurred photo | §3 | App shell |
| Dark icon sidebar, glowing active circle, tab marker on right edge, dark tooltip with count badge | 56px pill; 40px circles; tooltip `#1D0A10` 12px text, 8px radius | 6 views (icon-only), search + theme toggle at bottom. Tooltip badge on Leadership = "needs attention" count |
| Top bar: date + title with icon; pill search with ⌘K; round bell w/ dot; round settings; avatar | 44px pills / circles | Date + view name; search jumps to any view/team/KPI; bell = needs-attention count (goes to Leadership). No settings or avatar (no accounts); a "Sample data" pill sits there instead |
| Wine hero banner with 3 inline stats, white pill + ghost pill, % ring with orbiting avatars | gradient `--hero-a → --hero-b` (blue), 22px radius | Leadership: status summary across 27 team-KPIs, Export (white) + KPI guide (ghost), ring = % on target, orbiting **team** initials (A–Z), never people |
| Big title + muted summary + search / dark "+ Add" on the right | §2 | `PageHeader`; Export button becomes the dark pill |
| Row of 4 KPI tiles, first filled blue | tiles 22px radius | KPI cards; the first card on each page is the blue one |
| Segmented filter pill bar with count badges, dark selected chip | `--seg` bar, `--ink-navy` selected | Team tabs (badge = KPIs needing attention), period toggle |
| Glass table: hairline rows, score bar, status pill, dark row-action pill | | Leadership status grid, aging items, chart data tables |
| Goal card: progress bar with hatched remainder and "Target" tooltip marker | 10px bar | Horizontal bar charts (hatched track) |
| Deep navy feature card: ring avatar, tag pills, checklist, white + ghost button | `--navy` | Team overview "Needs attention" |
| Card grid in rotating 3 styles (blue / light glass / navy), type badge, meta, round icon buttons; Collections panel | | KPI guide: one card per KPI, group as type badge; "Metrics we chose not to show" as the side panel |

## 5. Motion (timed from the 10 fps frames)

| # | What | Measured in video | Spec |
|---|---|---|---|
| 1 | Page change | old content gone in < 100 ms (one frame); empty glass shapes visible ~100–300 ms; content in by ~600 ms | old view unmounts instantly; card shells fade in 160 ms; card content fades + rises 8px, 400 ms `cubic-bezier(.2,.7,.2,1)`, stagger 60 ms per card starting at 120 ms |
| 2 | Numbers count up | 3 → 4 → 5, 28 → 38 → 45 → 51 → 57 over ~0.8 s | 0 → value, 800 ms, ease-out cubic, starts with its card |
| 3 | Table rows | rows appear top-down ~40 ms apart | fade + 8px rise, 360 ms, 40 ms stagger |
| 4 | Bars / ring | score bars and ring fill from 0 | 900 ms ease-out, starts with its card; line charts draw left → right |
| 5 | Sidebar glow | active circle slides to new item | 450 ms `cubic-bezier(.65,0,.35,1)`; tooltip fades + slides 4px in 160 ms |
| 6 | Theme toggle | dark blob grows from the toggle (bottom-left), irregular edge, floods screen in ~450–550 ms; toggling back floods light from the same corner | View Transitions API, new snapshot clipped by an animated organic `path()` blob centred on the toggle, 560 ms `cubic-bezier(.7,0,.25,1)`; fallback `circle()` reveal; no API → instant switch |
| 7 | Hover | cards lift, buttons brighten | card `translateY(-2px)` + stronger shadow 200 ms; buttons `filter: brightness(1.08)` 150 ms |

`prefers-reduced-motion: reduce`: every movement becomes a 150 ms opacity fade, counters show the
final value at once, the theme switch is a 200 ms cross-fade, and the glow jumps.

## 6. Charts

Same rules as before (one y-axis, 2px lines, bars ≤ 28px with 4px rounded tops, dashed labeled
target, end label on the latest value, legend for 2+ series, hover tooltip, "Show table").
Series color is emblem blue (`--series`), org median is muted slate dashed, tooltips are `--tooltip` navy pills.

## 7. Dark mode

Deep navy glass on a darkened mesh (see §1). Blue fills turn brighter (`--brand-fill #1D4FC4`) so they
read on the dark panel. Status pills keep light backgrounds
and dark text so they stay AA in both themes. Choice is saved in `localStorage`; first visit follows
light (like the reference).

## 8. Contrast decisions

- Muted text sampled from the reference (`#725f61` on `#dccaca`) is ~3.3:1 and fails AA. Per the brief,
  cards were made more opaque (`--card` 64%) instead of lightening text; muted text is `#47526F`
  (≥ 6:1 on the composited card) and body text `#0A1236`.
- White on `--brand #0B2A8F` ≈ 11.6:1; white on `--navy` ≈ 17:1; deltas on filled tiles use
  `--on-brand-good #B8F0C2` / `--on-brand-bad #FFC9CF` (≥ 7:1).
- Gold `#F2C94C` accent on the dark panel ≈ 11:1. Gold is never used for text on light glass.
- Status pills: dark text on light pill ≥ 10:1 in both themes.

## 9. Logo

`logo.png` has its checkerboard baked into the pixels (no alpha). The app uses
`app/src/assets/logo.png`: background flood-filled to transparent from the edges, cropped, 256 px.
The original file is untouched. It sits at the top of the sidebar and is the favicon.
