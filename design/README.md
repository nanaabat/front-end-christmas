# Shared visual style — Grok Bot–inspired (not a Grok / xAI / Cursor theme)

A single design spec for restyling Aba's apps so they feel like one family: dark-first, warm monochrome, quiet chrome, inverted primary buttons, and one blue used sparingly.

**This is a visual-style guide, not a brand kit.** Each app keeps its **own name, wordmark, and logo**. Do not copy, redraw, or ship the Grok slashed-ring mark, the xAI wordmark, SpaceX / SpaceXAI marks, the Cursor logo, Grok Bot avatars, or the names “Grok”, “Grok Bot”, “xAI”, “SpaceXAI”, or “Cursor” as UI chrome. Do not embed licensed Grok / xAI / Cursor font files (`xVf`, Universal Sans, Cursor Gothic, `cursorDisplay`).

Apps this spec is written for:

| App | Stack | Apply to |
| --- | --- | --- |
| fiveshare | Next.js | Entire web UI |
| su-camp-front-end | Vue 3 | Entire web UI |
| Visuad | iOS SwiftUI | Entire app; use `tokens.swift` |
| front-end-christmas | Static HTML/CSS | Page chrome, typography, cards |
| peric / Egyir | libGDX | Menus, HUD, pause/settings only — not gameplay art or level skins |

Machine-readable tokens sit beside this file: `tokens.css`, `tokens.json`, `tokens.swift`.

---

## 1. The look in one breath

Warm near-black canvas (`#181716`) with a faint brown cast, not cool blue-grey. Surfaces lift a little (`#1D1C1B`, then `#201F1D`). Type is a nearly-white warm grey (`#FCFCFC`) in a variable humanist sans. Primary actions are inverted — light fill on dark, dark fill on light — not blue pills. One accent blue (`#1084FE`) is reserved for links, focus, selection, and “on” controls. Corners are soft but not bubbly: 10px controls, 12px list rows, ~20–22px composer and message cards, full pills for chips and primary buttons. Sidebar and canvas share the same ground, split by a hairline. The mood is stark, calm, and teammate-like: a messaging app, not a dashboard or a marketing site.

Light mode exists and should follow the system when the user hasn't pinned a theme (`prefers-color-scheme`, plus `[data-theme="light"|"dark"]` / SwiftUI color scheme).

---

## 2. Branding and trademarks (required)

- Keep each product's existing name and logo. If an app has no logo, use a simple typographic wordmark in the shared typeface — never a Grok or Cursor stand-in.
- Do not use Grok / xAI / SpaceX / Cursor trademarks, mascots, or the slashed-ring mark in icons, splash screens, favicons, or store listings.
- Voice: short, sentence-case labels. No exclamation marks and no emoji in chrome. Personality can live in *content*, not in the chrome.

---

## 3. Color palette

Hex values below are **official `--gc-*` tokens** from live grok.com CSS, fetched 3 Dec 2026 (America/New_York). The official “Designing Grok Bot” product figures bind `--fig-*` to these same `--gc-*` tokens, so this is the closest published palette to the Grok Bot desktop UI.

### Dark (default)

| Role | Token | Hex | Official source token |
| --- | --- | --- | --- |
| Background / sidebar | `--color-bg` | `#181716` | `--gc-bg-muted`, `--gc-bg-sidebar`, `--gc-card-surface` |
| Surface (cards, inputs) | `--color-surface` | `#1D1C1B` | `--gc-card-surface-2` |
| Elevated (menus, sheets, composer) | `--color-elevated` | `#201F1D` | `--gc-bg-elevated`; also `.dark .grok-home --background: 30 5% 12%` → `#201F1D` |
| Deeper canvas (optional) | `--color-bg-deep` | `#131211` | converted from `.dark .grok-home --card: 30 5% 7%` |
| Border / divider | `--color-border` | `#FFFFFF0F` (6% white) | `--gc-border`, `--gc-border-translucent` |
| Border strong (inputs) | `--color-border-strong` | `#FFFFFF14` (8% white) | `--gc-border-control` |
| Text primary | `--color-text` | `#FCFCFC` | `--gc-fg-primary` |
| Text secondary | `--color-text-secondary` | `#9E9E9E` | `--gc-fg-secondary`, `--gc-fg-chrome` |
| Text muted / placeholder | `--color-text-muted` | `#858585` | `--gc-fg-tertiary` |
| Text faint | `--color-text-faint` | `#636363` | `--gc-fg-quaternary` |
| Primary button fill | `--color-primary` | `#FCFCFC` | `--gc-fg-primary` used as the inverted fill |
| On-primary text | `--color-on-primary` | `#181716` | canvas, so type sits on the inverted fill |
| Primary hover | `--color-primary-hover` | `#FFFFFF` | one step up; not a named `--gc-*` token |
| Primary pressed | `--color-primary-pressed` | `#E6E5E3` | light-theme border token, used here as a pressed grey |
| Hover / secondary wash | `--color-hover` | `#FFFFFF0E` | `--gc-bg-secondary`, `--gc-bg-highlight` |
| Hover stronger | `--color-hover-strong` | `#FFFFFF1F` | `--gc-bg-secondary-hover` |
| Selected row | `--color-selected` | `#FFFFFF1A` | `--gc-bg-ghost-selected` |
| Accent (links, focus, “on”) | `--color-accent` | `#1084FE` | `--gc-fg-brand`, `--gc-bg-brand`, `--gc-ring`, `--gc-accent-blue` |
| Accent hover | `--color-accent-hover` | `#4B9CFF` | `--gc-bg-brand-hover` |
| Accent pressed | `--color-accent-pressed` | `#0076E8` | `--gc-bg-brand-active` |
| Success | `--color-success` | `#00C972` | `--gc-success`, `--gc-palette-green` |
| Warning | `--color-warning` | `#FF9800` | **See “Approximated”** — not in today's `--gc-*` block |
| Danger | `--color-danger` | `#FF263C` | `--gc-palette-red` |
| Modal scrim | `--color-scrim` | `#05050580` | corroborating grok.com capture (`rgba(5,5,5,0.5)`); official fig dim is `#0000008C` |

Washes in dark are white at 5–18% opacity, not a separate grey paint.

### Light

| Role | Token | Hex | Official source token |
| --- | --- | --- | --- |
| Background / sidebar | `--color-bg` | `#F9F8F7` | `--gc-bg-muted`, `--gc-bg-sidebar` |
| Surface / elevated | `--color-surface`, `--color-elevated` | `#FEFEFC` | `--gc-bg-elevated` |
| Tinted card | `--color-surface-tinted` | `#F2F0EE` | `--gc-card-surface` |
| Card alt | `--color-surface-alt` | `#F8F6F4` | `--gc-card-surface-2` |
| Page ground (optional) | `--color-bg-page` | `#F8F8F6` | converted from `.grok-home --card: 40 12% 97%` |
| Border | `--color-border` | `#E6E5E3` | `--gc-border` |
| Border strong | `--color-border-strong` | `#D4D3CF` | `--gc-border-control` |
| Text primary | `--color-text` | `#2C2C2B` | `--gc-fg-primary` |
| Text secondary | `--color-text-secondary` | `#7E7A74` | `--gc-fg-secondary` |
| Text muted | `--color-text-muted` | `#A29E98` | `--gc-fg-tertiary` |
| Text chrome / faint | `--color-text-faint` | `#5F5E59` | `--gc-fg-chrome` |
| Primary button fill | `--color-primary` | `#2C2C2B` | ink fill |
| On-primary | `--color-on-primary` | `#FEFEFC` | elevated paper |
| Hover / wash | `--color-hover` | `#3B14000D` | `--gc-bg-secondary` (warm wash `#2B1C00` at ~5%) |
| Hover strong | `--color-hover-strong` | `#E6E5E3` | `--gc-bg-secondary-hover` |
| Selected | `--color-selected` | `#2B1C0012` | `--gc-bg-ghost-selected` |
| Accent | `--color-accent` | `#1084FE` | same as dark |
| Accent hover | `--color-accent-hover` | `#4B9BFF` | `--gc-bg-brand-hover` |
| Accent pressed | `--color-accent-pressed` | `#0475E6` | `--gc-bg-brand-active` (light; dark uses `#0076E8`) |
| Success | `--color-success` | `#05A95F` | `--gc-success` (light) |
| Warning | `--color-warning` | `#D77F02` | **See “Approximated”** |
| Danger | `--color-danger` | `#FF263C` | `--gc-palette-red` |
| Scrim | `--color-scrim` | `#0F0D0A59` | soft warm dim; official fig dim light is `#00000080` |

Light washes mix a warm brown (`#2B1C00` / `#3B1400`), not black.

### Accent rule (Grok Bot behavior)

Official Grok Bot settings: appearance is Follow system / Light / Dark. A separate **Accent** control colors 1:1 bot messages and cards with each bot's color, or keeps them **Black** (monochrome). For these apps:

- Default chrome stays monochrome. Primary buttons are ink/paper, never blue.
- Use `#1084FE` for links, focus rings (2px, ~80–90% alpha), text selection, toggles in the on state, and one accent button when a view truly needs a colored action.
- Optional: a per-entity accent (a school color, a house color, a saved-event tint) may tint that entity's **cards and avatar chips only**, the way Grok Bot tints 1:1 cards. It must not recolor the sidebar, app bar, or primary buttons.

---

## 4. Typography

### Families (licensing)

The official grok.com / marketing site loads **`xVf`** (X Variable Font, `XVF_Variable`, weights 200–800) as `--font-sans` and **Geist Mono** as `--font-mono`. The same site also preloads **`cursorDisplay`** (Cursor Display Medium) for marketing headlines. Independent captures of the Grok product app also name Universal Sans / `universalSans` as the in-app face.

**None of those product families may be copied or embedded.** They are commercial fonts licensed to xAI / Cursor.

Use this **freely licensed** stack:

- **UI and body:** [Inter](https://fonts.google.com/specimen/Inter) (variable, OFL). Inter is the documented free substitute; its variable axis can hit the product weights 425 / 525 / 650. Fallback: `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.
- **iOS (Visuad):** prefer the system stack (`San Francisco` / `Font.system`) so the app feels native; Inter is allowed if you bundle the OFL files. Do not bundle `xVf` or Cursor fonts.
- **Mono (code, data, tabular numbers):** [Geist Mono](https://vercel.com/font) (OFL) or [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) (OFL). Geist Mono is what grok.com actually loads.

CSS:

```css
--font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
--font-mono: "Geist Mono", "IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace;
```

Load Inter variable, or at least weights 400, 500, 600 (and 425/525/650 if using the variable file).

### Scale

Named size/weight tokens were **not** in the grok.com CSS chunk fetched today (that file exposes a generic rem scale and weights 400/500/600/700). The scale below is from independent computed-style captures of the Grok *product* UI (see Sources). Use it so body text and chrome match the product, not the marketing site.

| Role | Token | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (empty-state title) | `--text-display` | 28px | 525 | 1.15 | 0 |
| Title | `--text-title` | 20px | 525 | 26px | 0 |
| Title small | `--text-title-sm` | 17px | 650 | 22px | 0 |
| Body | `--text-body` | 15px | 425 | 24px | 0.0027em |
| Chrome (nav, buttons, sidebar) | `--text-chrome` | 14px | 425 / 525 | 20px | 0.0071em |
| Section label | `--text-label` | 13px | 650 | 16px | 0.0077em |
| Hint / caption | `--text-hint` | 12px | 425 | 16px | 0.01em |
| Code | `--text-code` | 0.9em | 425 | 1.5 | 0 |

If Inter is not variable, map 425→400, 525→500, 650→600. Do not jump to 700 for headlines. No bold display type.

Rules: sentence case for UI labels; markdown headings inside a reading column may use 650 at 1.5em / 1.35em / 1.1em with 32px space before and 8px after; 16px between paragraphs. Tabular numbers use the mono stack.

---

## 5. Radius, spacing, shadow, motion

### Radius

| Token | Value | Use |
| --- | --- | --- |
| `--radius-xs` | 4px | tiny chips, tags on a dense table (official `--radius-xs`) |
| `--radius-sm` | 6px | tooltips, tight badges |
| `--radius-md` | 8px | default `--radius` on grok.com (0.5rem) |
| `--radius-control` | 10px | text inputs, icon buttons (product captures) |
| `--radius-lg` | 12px | sidebar rows, code blocks, small cards |
| `--radius-xl` | 16px | popovers, medium cards, official `--radius-2xl` |
| `--radius-2xl` | 22px | composer island, large cards (product “island” radius) |
| `--radius-bubble` | 20px | message / event cards |
| `--radius-dialog` | 24px | modal dialogs (official `--radius-3xl` is 24px; product figures use 16–24px) |
| `--radius-pill` | 9999px | primary buttons, chips, toggles |

### Spacing

4px base. Scale: 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48. Screen / pane padding 16–24px. List row height 40px. Sidebar width 256px, collapsed rail 56px. Reading column max-width 800px; dashboards and event grids may go wider (up to ~1120px) but keep a single clear column of attention.

### Shadows (official `--gc-elevation-*`)

Dark:

- Raised: `0 2px 8px #0000002E`
- Composer: `0 2px 6px #0000001F, 0 8px 12px #0000001A`
- Menu: `0 2px 6px #0000004D, 0 8px 12px #00000040`
- Outline: `0 0 0 1px #FFFFFF16, 0 12px 32px #00000040`
- Modal (corroborating capture): `0 12px 40px rgba(0,0,0,0.55), 0 2px 8px rgba(0,0,0,0.35)`

Light:

- Raised: `0 1px 2px #0F0D0A0D, 0 2px 8px #0F0D0A0D`
- Composer / menu: `0 2px 6px #46250008, 0 8px 12px #46250008`
- Outline: `0 0 0 1px #2B1C0012, 0 12px 32px #46250008`

Prefer hairlines and wash fills over heavy drop shadows. Cards on the canvas often need only a 1px border.

### Motion

- Fast 120ms, default 180ms, slow 320ms.
- Standard easing: `cubic-bezier(.2, 0, 0, 1)`.
- Spring (large layout morphs, e.g. a composer docking): `cubic-bezier(.22, 1, .36, 1)`.
- Honor `prefers-reduced-motion: reduce` (instant or 1ms, no springs).

---

## 6. Icons

Use an open outline set: **[Lucide](https://lucide.dev)** (ISC license). 16–20px in chrome, stroke 1.5–1.75, rounded caps and joins, currentColor (secondary text at rest, primary on the active item). No filled brand-color icons in the nav. libGDX menus should follow the same stroke language with vector or generated glyphs, not game-world sprites.

---

## 7. Layout

Grok Bot is a **messaging shell**, officially: left roster, main transcript, optional right inspector, settings as a dialog — not a session history of chats.

Apply that skeleton:

1. **Left sidebar (256px).** Same background as the canvas, hairline on the trailing edge only. Top: search + primary “new” control. Middle: a scannable list of the app's main objects (events, camps, boards, games — not a dump of every page). Rows 40px tall, 12px radius, 14px type, hover wash, selected = `--color-selected`. Bottom: account / settings entry (Grok Bot puts this at the bottom-left; do not invent a gear in the header if the app already has an account menu). Collapse to a 56px icon rail on a compact toggle; on small screens, an overlay drawer.
2. **Main column.** One job at a time. Reading and chat-like views cap at 800px and stay centered. Collection views (event grids, camper tables) may use the remaining width with 24px gutters.
3. **Right inspector (optional).** Contextual detail (an event, a camper, a board) in a pane the user can close. Not a second sidebar of global nav.
4. **Composer / primary input.** If the view is conversational or is a search/ask field, use a large rounded island (22px, elevated fill, 1px border, composer shadow). On an empty state it can sit mid-column under a 28px sentence-case greeting; once there is content, dock it to the bottom with 16–24px padding.
5. **Settings** open as a modal (24px radius, elevated fill, scrim), with a ~200px left rail of sections, not a full-page settings site unless the platform (iOS) requires a Settings stack.

Header bars should be quiet: thin or frosted, no heavy brand banner.

---

## 8. Components

### Buttons

- Heights: 28 / 32 / 36 / 44px. Labels: 14px, weight 525, sentence case.
- **Primary:** `--color-primary` fill, `--color-on-primary` text, pill radius. Hover one step lighter (dark) or darker (light). Not blue.
- **Secondary:** wash fill (`--color-hover`) or 1px strong border, primary text, 10–12px or pill radius.
- **Ghost / icon:** transparent, secondary text, wash on hover.
- **Accent:** `#1084FE` fill, white text — only when the action is a link-like emphasis (e.g. “Open registration”).
- **Danger:** `#FF263C` fill, white text; destructive secondary uses the same color at ~14% alpha.
- Disabled: 40% opacity or faint text on a muted fill. Focus: 2px accent ring, offset 2px.

### Inputs

- 36–44px tall, 10px radius, 1px `--color-border-strong`, elevated or surface fill, 15px body text. Placeholder = muted. Focus = accent ring (and a slightly stronger border). Errors: danger border + 12px hint text under the field. Helper text in hint size, secondary color.

### Cards

- Surface fill, 1px `--color-border`, 16px radius (12px if tight lists, 20px if the card is a message/event). Padding 16px. No colored left stripe unless it is a per-entity accent at ≤4px. Hover may lift the border, not a large shadow.

### Chips / pills

- Full pill, 28–32px, wash fill, 13–14px. Selected: accent at ~14% fill with accent text, or inverted primary if the chip is a hard filter. Trailing × is a ghost icon.

### Nav / sidebar

- As in Layout. Section labels: 13px, weight 650, muted or faint, a little tracking. No custom sidebar background color.

### Lists

- 40px default rows, 12px row radius or hairline dividers — pick one, don't stack both heavily. Leading 32–36px circular avatar or 16px icon. Trailing meta in hint/muted type.

### Empty states

- Centered, mid-column. 28px display sentence (not a shouty marketing headline), 15/24 body, then the primary action or the composer island. No illustration required; if you add one, keep it monochrome line art, not clip art or copyrighted posters.

### Modals / sheets

- Elevated fill, 16–24px radius (24px for large dialogs), menu or modal shadow, scrim. Title 17/20px. Footer: secondary + primary pill buttons, right-aligned. iOS: use a sheet where it is the platform pattern, with the same colors and type.

### Messages / feed items (if the app has a thread)

- User/self: right-aligned, surface or 30% ink on elevated, 20px radius, max ~70% width.
- The other party / system: prefer **plain text on the canvas** in the reading column, or a very quiet card. Do not wrap every bot/system reply in a heavy bubble.
- Structured results (approvals, events, files) are **cards**, not bubbles.

---

## 9. Platform notes

- **fiveshare (Next.js):** import `tokens.css` once in the root layout. Use CSS variables in components. Theme via `prefers-color-scheme` and a `data-theme` toggle. Inter via `next/font/google` (variable). Lucide-react for icons. Event cards and the sign-up flow should feel like the messaging shell: sidebar of schools/regions optional, main list/detail, RSVP as a primary inverted button, “open official registration” as the accent link.
- **su-camp-front-end (Vue 3):** same `tokens.css`. Do not restyle only one page — apply globally (layout, router views, forms). House colors, if any, are per-entity accents on cards and avatars only.
- **Visuad (SwiftUI):** use `tokens.swift` (`Color.gb*` and `Font.gb*` helpers). Follow the system color scheme. Replace any remaining copyrighted poster art with event photography or monochrome placeholders before a public release. Navigation: leading roster or tab bar in the same monochrome language; detail uses the inspector pattern.
- **front-end-christmas (static):** link `tokens.css`, restyle typography, page background, buttons, and cards. Holiday illustration may stay; chrome should still use this type, radius, and palette so the page sits in the same family.
- **peric / Egyir (libGDX):** restyle **menus, pause, HUD bars, dialogs, and setting screens only**. Map tokens to `scene2d.ui` styles (background colors, font, button nine-patches with pill/10–12px radii). Leave in-game sprites, physics, and level art alone.

---

## 10. Sources

Fetched or read on 3 Dec 2026 (America/New_York):

1. **Official live CSS on grok.com** — `--gc-*` color, elevation, and sidebar tokens; `--font-sans: var(--font-x-vf)` and Geist Mono; `.grok-home` / `.dark .grok-home` blocks; product-figure `--fig-*` aliases. Stylesheets linked from `https://grok.com/news/designing-grok-bot` (canonical of the official design article), including `/grok-marketing-site/_next/static/chunks/` CSS that defines `.grok-home`. This is the primary numeric source.
2. **Official article (product figures and structure):** [Designing Grok Bot for a world of persistent agents](https://grok.com/news/designing-grok-bot) (also at `https://x.ai/news/designing-grok-bot`). Bot roster, presence, computer preview, routines. Inline figure chrome includes a computer-preview window at `#141414`. Traffic-light mock colors `#FF5F57` / `#FFBD2E` / `#28C840` are macOS window chrome, not app tokens.
3. **Official docs:** [Settings and notifications](https://docs.x.ai/grok-bot/settings-and-notifications) — Follow system / Light / Dark; Accent = Bot color or Black. [Message and collaborate](https://docs.x.ai/grok-bot/chat-and-collaboration) — sidebar, composer, compact sidebar, inspector. [Overview](https://docs.x.ai/grok-bot/overview). Local map of real UI paths: `/home/box/reference/app-ui.md`.
4. **Official marketing typography:** grok.com preloads `XVF_Variable` (`font-family: xVf`) and `GeistMono_Variable`; also `cursorDisplay` for marketing. Confirms which families are licensed.
5. **Independent computed-style captures of the Grok product app** (type scale, some radii, corroborating colors — unofficial, not affiliated with xAI): [brands.nickharty.com Grok DESIGN.md](https://brands.nickharty.com/designs/xai/DESIGN.md); [Screenrove Grok DESIGN.md](https://screenrove.com/guides/grok-DESIGN.md) (capture 19 Nov 2026). These also document Universal Sans licensing and Inter as the free substitute; body 15/24 at weight 425; composer island 22px; sidebar 256px / 56px rail.
6. **Grok Bot iOS App Store screenshot measurements** (unofficial, mostly light mode; dark values derived): [Tech Dev Notes Grok Bot design system](https://techdevnotes.com/apps/ios/grok-bot/6794501026/design-system) — light `#FCFCFC` / `#F1F1F1` / `#1E1E1E`; estimated 17/15/13pt type. The “Cursor Icons 16” bundle font is an icon font, not a UI face.
7. **Cursor marketing heritage** (related family, not used as the app palette): [tastekit Cursor spec](https://tastekit.dev/gallery/apps/cursor) and [siteprint Cursor fonts](https://siteprint.app/design/cursor/) — Cursor Gothic is licensed; marketing dark `#14120B` / `#EDECEC`. Recorded only so agents do not accidentally apply the marketing pastel logo gradient to UI.
8. **Unofficial fan theme** (not used as a numeric source; checked for shape language only): [p4cs-974/t3-grok-bot](https://github.com/p4cs-974/t3-grok-bot) — pill buttons, 20px bubbles, 24px dialogs, 28px composer, Lucide stroke 1.75.

---

## 11. Approximated or not taken from official `--gc-*` tokens

Be explicit with agents: do not treat the following as first-party named tokens.

- **Warning yellow `#FF9800` (dark) and `#D77F02` (light):** used in third-party captures of grok.com `--grok-*` semantic tokens, and `#FF9800` appears as an avatar `--fg` on the official design-article figures. Today's official `--gc-*` block has no `--gc-warning`. Do not use the marketing-site `--warning` HSL (`45 93% 47%` / `58%`, which convert to a harsher gold) for product chrome.
- **Primary hover `#FFFFFF` and pressed `#E6E5E3` (dark):** interpolated one step from official ink `#FCFCFC`; pressed reuses a documented grey. Official CSS does not name a primary-button hover on dark. Light primary pressed `#1B1B1B` is similarly one step down from ink.
- **Type scale (28 / 20 / 17 / 15 / 14 / 13 / 12 and weights 425 / 525 / 650):** from independent computed-style captures of the Grok product UI, not from a named type token in the CSS fetched today.
- **Composer island radius 22px, control radius 10px, bubble 20px:** product-capture + official figures (rounded-2xl / 16–24px dialogs are official). 22px and 10px are capture values.
- **Modal shadow `0 12px 40px rgba(0,0,0,0.55)` and scrim `#05050580`:** corroborating capture; official `--gc-elevation-outline-diffuse` and fig `--fig-dim` are listed above and should be preferred when they conflict.
- **Computer-preview `#141414`:** official inline style on a 175×127 desktop-preview frame in the design article — use it only if you draw an in-app “computer” or device preview, not as the app canvas.
- **HSL conversions** (`30 5% 12%` → `#201F1D`, `30 5% 7%` → `#131211`, `30 5% 16%` → `#2B2927`, `40 12% 97%` → `#F8F8F6`, `40 25% 99%` → `#FDFDFC`, `45 6% 91%` → `#E9E7E6`): converted mathematically from official unitless HSL variables. Prefer the official hex `--gc-*` values when both exist.

Values **not** invented: all `--gc-*` hex colors in the tables, accent blue and its hover/active, success, danger, elevations, Geist Mono / xVf font *names* (for licensing warnings), layout behavior from official docs, and the Inter / Geist Mono / IBM Plex Mono / Lucide recommendations as free substitutes.
