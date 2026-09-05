# Crspy App Design System — AI Agent UI Specification

> Use token names in implementation. Color values: §0 YAML.

---

## 0. Design Tokens

```yaml
version: alpha
name: Crspy-Design-System
source: Hojo-Pa-Library Figma Variables

# ── Colors ──────────────────────────────────────────────
colors:
  # Text
  textPrimary:            "#2b2d28"   # Body, headings — warm near-black
  textSecondary:          "#959693"   # Descriptions, timestamps
  textBtDefault:          "#997b1b"   # Brand gold on light bg · §2.1
  textBtOnDark:           "#e0c46b"   # Brand gold on dark bg · §2.1
  textErrorDefault:       "#ef2727"   # Error / warning / conflict text
  textSuccessDefault:     "#00c659"   # Success text / positive labels
  textPrimaryDisabled:    "#cacac9"   # Disabled text, placeholders
  textInverse:            "#ffffff"   # Text on dark / dark CTA

  # Icon (System Fill only)
  iconPrimary:            "#2b2d28"   # Primary system icons
  iconSecondary:          "#959693"   # Chevrons, weak hints
  iconInverse:            "#ffffff"   # System icons on dark surfaces

  # Background
  backgroundDefault:      "#f4f4f4"   # Page canvas only

  # Container / Surface
  containerPrimary:       "#ffffff"   # Cards, inputs, sheets (not canvas)
  containerSecondary:     "#2b2d280d" # 5% neutral inset
  containerSecondaryHover: "#2b2d2833"# 20% hover
  containerBsDefault:     "#2b2d281a" # 10% tertiary surface
  containerBtWeakDefault: "#edece1"   # Small chips/tags accent
  containerBpDefault:     "#2b2d28"   # Dark surface, CTA, pinned cards
  containerBpHover:       "#000000"   # Dark container hover
  containerErrorHover:    "#dc2727"   # Error container hover

  # Border
  borderDefault:          "#ffffff"   # User bubble stroke only
  borderWeakDefault:      "#2b2d281a" # Card stroke, dividers
  borderBtWeakDefault:    "#e6e5d9"   # Brand chip/tag border

# ── Typography ──────────────────────────────────────────
typography:
  family:
    ui:        "Montserrat"
    aiVoice:   "JetBrains Mono"

  # Headline — Montserrat, line-height 1.3
  headlineMStrong:
    fontFamily: "{typography.family.ui}"
    fontSize:   28px
    fontWeight: 600
    lineHeight: 1.3
    use:        "Hero, max-impact headings"
  headlineSStrong:
    fontFamily: "{typography.family.ui}"
    fontSize:   24px
    fontWeight: 600
    lineHeight: 1.3
    use:        "Sparse page title (rare)"
  headlineCustom:
    fontFamily: "{typography.family.ui}"
    fontSize:   20px
    fontWeight: 600
    lineHeight: 1.3
    use:        "Page / sheet title (default)"
  headlineMsStrong:
    fontFamily: "{typography.family.ui}"
    fontSize:   16px
    fontWeight: 600
    lineHeight: 1.3
    use:        "Nav title, module/card title"
  headlineMs:
    fontFamily: "{typography.family.ui}"
    fontSize:   16px
    fontWeight: 400
    lineHeight: 1.3
    use:        "16px regular title"
  headlineXsStrong:
    fontFamily: "{typography.family.ui}"
    fontSize:   14px
    fontWeight: 600
    lineHeight: 1.3
    use:        "Card / task title"
  headlineXxsStrong:
    fontFamily: "{typography.family.ui}"
    fontSize:   12px
    fontWeight: 600
    lineHeight: 1.3
    use:        "Small title, chip"

  # Body — Montserrat Regular
  bodyXl:
    fontFamily: "{typography.family.ui}"
    fontSize:   20px
    fontWeight: 400
    lineHeight: 1.6
    use:        "Large body"
  bodyL:
    fontFamily: "{typography.family.ui}"
    fontSize:   16px
    fontWeight: 400
    lineHeight: 1.6
    use:        "Long paragraphs"
  bodyM:
    fontFamily: "{typography.family.ui}"
    fontSize:   14px
    fontWeight: 400
    lineHeight: 1.6
    use:        "Card body, descriptions"
  bodyS:
    fontFamily: "{typography.family.ui}"
    fontSize:   12px
    fontWeight: 400
    lineHeight: 1.3
    use:        "Meta, timestamps"
  bodyXs:
    fontFamily: "{typography.family.ui}"
    fontSize:   10px
    fontWeight: 400
    lineHeight: 1.3
    use:        "Tab labels, micro copy"

  # AI Voice — JetBrains Mono Medium, line-height 1.3
  aiHeadlineXsStrong:
    fontFamily: "{typography.family.aiVoice}"
    fontSize:   14px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.02em
    use:        "AI voice (large)"
  aiHeadlineXxs:
    fontFamily: "{typography.family.aiVoice}"
    fontSize:   12px
    fontWeight: 500
    lineHeight: 1.3
    use:        "Suggestion card opener"

# ── Spacing ─────────────────────────────────────────────
spacing:
  base: 4px
  scale:
    xs:   4px
    sm:   8px
    md:   12px
    lg:   16px
    xl:   20px
    xxl:  24px
  # Common semantic spacings
  iconTextInline:    4px
  iconTextStacked:   8px
  inComponent:       8px
  cardRow:           10px
  cardGap:           10px
  cardPadding:       16px
  cardPaddingLarge:  20px
  pageInset:         20px
  sectionGap:        24px

# ── Radius ──────────────────────────────────────────────
radius:
  comp2:  4px   # Tags, micro badges
  comp0:  8px   # buttonXs, Apply, outline chips
  comp1:  10px  # buttonM/S, chat input (NOT content cards)
  card:   16px  # Content cards, suggestion cards, feature cards, agent list, search bar
  sheet:  20px  # Sheets, modals
  pill:   100px # Tab dock, sheet icon nav

# ── Elevation ───────────────────────────────────────────
# Crspy has no shadows. All depth comes from surface contrast + 1px borders.
elevation:
  l0:
    surface: "{colors.backgroundDefault}"
    border: none
    use: "Canvas"
  l1:
    surface: "{colors.containerPrimary}"
    border: "1px solid {colors.borderWeakDefault}"
    use: "Cards"
  l2:
    surface: "{colors.containerPrimary}"
    border: "1px solid {colors.borderWeakDefault}"
    overlay: "{colors.containerBpDefault} @ 30%"
    use: "Centered dialog, confirm alert — scrim required"
  l3:
    surface: "{colors.containerPrimary}"
    border: "1px solid {colors.borderWeakDefault}"
    overlay: "{colors.containerBpDefault} @ 30%"
    use: "Modal bottom sheet — scrim required; top radius {radius.sheet}. Excludes inline chat input bar"
  dark:
    surface: "{colors.containerBpDefault}"
    border: none
    use: "Immersive, pinned"

# ── Layout ──────────────────────────────────────────────
layout:
  canvasWidth: 402px      # iPhone 16/17 Pro reference
  statusBar:   47px       # Includes system top bar
  navBar:      44px
  tabArea:     80px       # Includes 34px Home indicator
  homeIndicator: 34px
  tabDockHeight: 46px

# ── Preview frame (HTML test pages only — not product UI) ─
previewFrame:
  width:         402px    # Same as layout.canvasWidth
  borderRadius:  0        # Square outer shell — no phone mockup radius
  boxShadow:     none     # No shadow on preview chrome
  scope:         "preview/index.html shell + *-ai-test.html root .phone"
  note:          "Preview presentation only; does not override product radius.* / elevation.*"
```

**Preview frame** (required when generating `preview/*-ai-test.html`; separate from §0 product tokens):

- Canvas width **402px**, matches `{layout.canvasWidth}`
- Root `.phone` / `.phone-frame`: **square corners** (`border-radius: 0`), **no `box-shadow`**
- Do not wrap pages in rounded phone shells, device mockups, or outer drop shadows
- When embedded in `index.html`, the platform injects styles; standalone pages must follow the same `.phone` rules

**Token rules**

- Text: `text*` · Icons: `icon*` (color & usage per §4.6)
- `backgroundDefault` for page canvas only; surfaces use `containerPrimary`
- 8-digit hex alpha in last two chars: `0d`≈5% · `1a`≈10% · `33`≈20%
- Reference any token by path, e.g. `{colors.textPrimary}`, `{typography.bodyM.fontSize}`, `{spacing.cardPadding}`, `{radius.comp1}`.

---

## 1. Visual Theme & Atmosphere

Crspy reads as a quiet, capable personal assistant: white cards on a warm gray canvas, hierarchy from contrast and 1px weak borders. There are no shadows in the system. The signature move is **dual brand gold**—`textBtDefault` on light surfaces, `textBtOnDark` on dark—used only when AI speaks, acts, or shows state (≤3 per screen), replacing cold blue “tech” accents. Immersive screens go full `containerBpDefault` for a browse / focus dual mode.

**Key characteristics**

- Canvas `{colors.backgroundDefault}` (warm olive gray—not f1/f2/f3 cool grays)
- Cards `{colors.containerPrimary}` + `{colors.borderWeakDefault}`; borders only, no shadows
- Brand gold by background tier (§2.1); primary text `{colors.textPrimary}` warm near-black
- `{typography.family.ui}` for all UI copy; `{typography.family.aiVoice}` **only** for AI proactive voice (`aiHeadline*`)
- Agent Rail (§4.5.1): left icon stands as its own track, right content indents into a column—separates AI identity from business content
- Agents, icons, decoration: §4.6

---

## 2. Color Palette & Roles

> Same names and values as §0. Implement with `{colors.*}` references.

### Text · Container · Border · Icon

| Category | Token | Use |
| --- | --- | --- |
| Primary text | `{colors.textPrimary}` | Body, headings |
| Secondary | `{colors.textSecondary}` | Descriptions, timestamps |
| Disabled | `{colors.textPrimaryDisabled}` | Disabled, placeholders |
| Inverse | `{colors.textInverse}` | Text on dark / dark CTA |
| Brand gold | `{colors.textBtDefault}` / `{colors.textBtOnDark}` | AI accent · §2.1 |
| White surface | `{colors.containerPrimary}` | Cards, inputs, sheets (not canvas) |
| Weak fill | `{colors.containerSecondary}` / `{colors.containerBsDefault}` | Insets, tags |
| Brand weak fill | `{colors.containerBtWeakDefault}` | Small chips/tags |
| Dark surface | `{colors.containerBpDefault}` | Immersive, CTA, pinned cards |
| Weak border | `{colors.borderWeakDefault}` | Card stroke, dividers |
| System icons | `{colors.iconPrimary}` / `{colors.iconSecondary}` / `{colors.iconInverse}` | §4.6 |

> Bt weak = brand accent; secondary container = neutral inset. Do not swap.

### 2.1 Brand Gold Rules

**Meaning**: Signals AI / Agent presence—not general decoration.

| Background | Token |
| --- | --- |
| Light / white card | `{colors.textBtDefault}` |
| Dark | `{colors.textBtOnDark}` |

**Use for**: Agent name · proactive/process copy · GUI state fields · AI-edited field highlights · function pills · key numbers · waveform/timestamp on dark

**Don't**

- Mix light/dark gold tokens
- Brand gold in AI chat bubble body (use `{colors.textPrimary}` / `{colors.textInverse}`)
- Non-AI charts in gold; CTA fill uses `{colors.containerBpDefault}`, not gold background

---

## 3. Typography

### Families

- **{typography.family.ui}**: All UI headings and body (CN + EN)
- **{typography.family.aiVoice}**: `{typography.aiHeadline*}` — AI speaking proactively to the user (with brand gold)

### Scale (Figma style name = token)

**Headline · {typography.family.ui} · line-height {typography.headlineMStrong.lineHeight}**

| Token | Size | Weight | Use |
| --- | --- | --- | --- |
| `{typography.headlineMStrong}` | `{typography.headlineMStrong.fontSize}` | `{typography.headlineMStrong.fontWeight}` | Hero |
| `{typography.headlineSStrong}` | `{typography.headlineSStrong.fontSize}` | `{typography.headlineSStrong.fontWeight}` | Sparse page title (rare) |
| `{typography.headlineCustom}` | `{typography.headlineCustom.fontSize}` | `{typography.headlineCustom.fontWeight}` | Page / sheet title (default) |
| `{typography.headlineMsStrong}` | `{typography.headlineMsStrong.fontSize}` | `{typography.headlineMsStrong.fontWeight}` | Nav title, module/card title |
| `{typography.headlineMs}` | `{typography.headlineMs.fontSize}` | `{typography.headlineMs.fontWeight}` | 16px regular title |
| `{typography.headlineXsStrong}` | `{typography.headlineXsStrong.fontSize}` | `{typography.headlineXsStrong.fontWeight}` | Card / task title |
| `{typography.headlineXxsStrong}` | `{typography.headlineXxsStrong.fontSize}` | `{typography.headlineXxsStrong.fontWeight}` | Small title, chip |

**Body · {typography.family.ui} Regular · 1.6 (10/12px → 1.3)**

| Token | Size | Use |
| --- | --- | --- |
| `{typography.bodyXl}` | `{typography.bodyXl.fontSize}` | Large body |
| `{typography.bodyL}` | `{typography.bodyL.fontSize}` | Long paragraphs |
| `{typography.bodyM}` | `{typography.bodyM.fontSize}` | Card body |
| `{typography.bodyS}` | `{typography.bodyS.fontSize}` | Meta, timestamps |
| `{typography.bodyXs}` | `{typography.bodyXs.fontSize}` | Tab, micro copy |

**AI voice · {typography.family.aiVoice} Medium · line-height {typography.aiHeadlineXxs.lineHeight}**

| Token | Size | Use |
| --- | --- | --- |
| `{typography.aiHeadlineXsStrong}` | `{typography.aiHeadlineXsStrong.fontSize}` | AI voice (large) |
| `{typography.aiHeadlineXxs}` | `{typography.aiHeadlineXxs.fontSize}` | Suggestion card opener |

**Pick**: Content titles default `{typography.headlineCustom}`; nav center title `{typography.headlineMsStrong}`. Chat agent replies use `{typography.body*}`, not mono.

---

## 4. Layout

### 4.1 Canvas & safe areas

| Element | Token | Size |
| --- | --- | --- |
| Canvas width | `{layout.canvasWidth}` | `{layout.canvasWidth}` |
| Status bar | `{layout.statusBar}` | `{layout.statusBar}` |
| Nav bar | `{layout.navBar}` | `{layout.navBar}` |
| Tab area (incl. home indicator) | `{layout.tabArea}` | `{layout.tabArea}` |

### 4.2 Spacing ({spacing.base}px base)

| Context | Token | Value |
| --- | --- | --- |
| Icon–text inline | `{spacing.iconTextInline}` | `{spacing.iconTextInline}` |
| Icon–text stacked | `{spacing.iconTextStacked}` | `{spacing.iconTextStacked}` |
| In-component | `{spacing.inComponent}` | `{spacing.inComponent}` |
| Card row / gap | `{spacing.cardRow}` / `{spacing.cardGap}` | `{spacing.cardGap}` |
| Card padding | `{spacing.cardPadding}` | `{spacing.cardPadding}` |
| Large card padding | `{spacing.cardPaddingLarge}` | `{spacing.cardPaddingLarge}` |
| Page horizontal inset | `{spacing.pageInset}` | `{spacing.pageInset}` |
| Section gap | `{spacing.sectionGap}` | `{spacing.sectionGap}` |

### 4.3 Radius

| Token | Value | Use |
| --- | --- | --- |
| `{radius.comp2}` | `{radius.comp2}` | Tags, micro badges |
| `{radius.comp0}` | `{radius.comp0}` | buttonXs, Apply, outline chips |
| `{radius.comp1}` | `{radius.comp1}` | buttonM/S, chat input |
| `{radius.card}` | `{radius.card}` | Content cards, suggestion cards, feature cards, agent list, search bar |
| `{radius.sheet}` | `{radius.sheet}` | Sheets, modals |
| `{radius.pill}` | `{radius.pill}` | Tab dock, sheet icon nav |

### 4.4 Layout modes

- **Single column** default; 2-column grids for quick actions only
- **Fixed top/bottom**: Nav, tab, input bar; scrollable middle
- **Grouping**: discrete cards / grouped blocks / flowing lists

### 4.5 Whitespace

Gray canvas is whitespace; `{spacing.sectionGap}` between modules; ≤4 suggestion cards on home; browse loose, immersive tight.

### 4.5.1 Agent Rail · AI identity track

Across many business surfaces Crspy uses a "left Agent icon as its own track, right content indented into a column" layout. It separates AI / Agent identity from business content: the icon preserves the Agent's distinct presence, the content column keeps a stable reading line.

**Structure**

- Left: Agent / Business icon, usually 20px, standalone, not part of body text flow
- Right: title, description, AI proactive copy, structured content, attachments, action buttons
- Right-column start stays consistent within the same card
- Across consecutive cards the right content column forms one shared reading line
- Top-right more action (`...` / more) is a conditional slot, not a required part of the Agent Rail

**When to use**

- Home AI suggestion cards
- Agent capability list / agent-center cards
- AI-generated structured task cards
- Flight / schedule / meeting / translation and other business confirm cards

**Hierarchy meaning**

- Outer white card: current AI suggestion / Agent capability / business confirm scenario
- Left Agent icon: identity and source
- Right content column: the body the user reads, judges, and acts on
- Inner gray card: events, docs, flights, schedules and other business objects; may carry a subtle graphic texture for event semantics, but the texture must come from Crspy / Hojo graphic assets or a defined pattern. When no suitable asset exists, use a plain `{colors.containerSecondary}` gray card.

**Bottom Action Footer**

- The card's bottom action area is not part of the Agent Rail right column; it should leave the indented track
- The footer spans full width inside the outer white card, with `{spacing.pageInset}` 20px on each side or equivalent card padding
- Left holds secondary actions / status notes; right holds the primary CTA
- Primary CTA uses `{colors.containerBpDefault}` + `{colors.textInverse}`, radius per §6.6

**Don't**

- Let icon and title collapse into an ordinary list row
- Let title, description, attachments, buttons each re-align on their own
- Indent the Bottom Action Footer into the Agent Rail right column
- Mechanically place a top-right more on every card; it appears only when secondary actions exist (ignore, later, pin, delete, more settings)
- Enlarge the Agent icon into a decorative illustration
- Substitute emoji for Agent / Business icons

### 4.6 Icons & graphics

No emoji. Figma source: [Hojo-Pa-Library](https://www.figma.com/design/YnzeGoynWLJLkKxnjBPFGE/Hojo-Pa-Library) — [System](https://www.figma.com/design/YnzeGoynWLJLkKxnjBPFGE/Hojo-Pa-Library?node-id=3373-1934) · [Business](https://www.figma.com/design/YnzeGoynWLJLkKxnjBPFGE/Hojo-Pa-Library?node-id=3369-1448) · [Illust](https://www.figma.com/design/YnzeGoynWLJLkKxnjBPFGE/Hojo-Pa-Library?node-id=3392-1985)

**Two workflows** (same component names, different assets):

| Scenario | Use |
| --- | --- |
| **Figma design** | Drag `icon/*` from Library; naming & sizes from Figma doc pages above |
| **Code generation** (HTML / React / native, etc.) | daily **OSS URLs** (see “When generating code” below); **do not open Figma** |
| **Figma → code** (when Figma tools are connected) | Read component names from the file; still map to OSS URLs in code |

Figma defines **what to call it and how big**; OSS defines **which file URL to embed**. No OSS account needed; Figma library access for design, OSS host reachable for code.

#### Three tiers

| Tier | Figma component | OSS folder | Sizes | Use |
| --- | --- | --- | --- | --- |
| **System** | `icon/system-{name}` | `system/` | 16 / 20 / 24 / 32 | Generic UI: nav, actions, forms, media |
| **Business** | `icon/business-{name}` | `business/` | 16 / 20 / 24 / 32 | Agents, tabs, focus, business features |
| **Illust** | `icon/illust-{name}` | `illust/` | 40 / 60 / 80 / 100 | Empty states, onboarding, feature art |

System & Business share one size scale; Illust has its own — **do not mix scales**.

#### System

- Mostly single-color; Fill → `{colors.iconPrimary}` / `{colors.iconSecondary}` / `{colors.iconInverse}`
- Many icons ship **filled / outline (line)** pairs: **default to filled**; use line when the screen is visually dense or icon weight should be reduced. **Do not swap variants by selected state**
- Sizes: **16** dense inline · **20** lists/forms · **24** buttons/cards/toolbars (default) · **32** nav bar / hero features
- e.g. back `icon/system-nav-back` · search `icon/system-search` · chevron `icon/system-chevron-right`

#### Business

Four groups (see Figma Business doc page):

1. **Tab nav** — `icon/business-tab-*`, **active / inactive pairs**, tabs at **24px**
2. **Business core** — meeting, docs, knowledge, AI, etc.; list/agent rows **20px**, cards/toolbars **24px**
3. **Focus** — `icon/business-focus-*`, **Focus mode / schedule contexts only**; not generic agent icons
4. **Brand logos** — `icon/business-logo-*`, **never recolor**

- Except logos, Fill may change in Figma; multi-color / Focus assets render **as shipped** in OSS & component library
- Icon–text gap **≥ `{spacing.iconTextInline}` (4px)**
- Switch size via Size property — **do not scale manually**

#### Illust

- Unlike System: larger, multi-color illustration — **no Fill overrides**
- **Color** set: empty states, guidance, primary explanations
- **Gray** set (`-gray` suffix or inherently gray): disabled, secondary, low-emphasis
- **One tone per screen** — do not mix color & gray illust on the same view
- Sizes: **40** inline/bubble · **60** in-card · **80** standard empty state (default) · **100** full-screen onboarding

#### When generating code (OSS)

Use when generating UI code (HTML, React, native, etc.) — not HTML-only. Default to daily **OSS URLs** (below). If you have [pa-omni-ui](https://codeup.aliyun.com/673aa266ffd4b2733385b812/UI/pa-omni-ui) access, cross-check `registry/*-entries.ts` and component usage:

```
https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-static/assets/pa/icon/{folder}/{filename}.svg
```

Filename = Figma component minus `icon/` prefix + `.svg` (e.g. `icon/system-nav-back` → `system/system-nav-back.svg`).

```
# Web example · System nav 24 · Business row 20 · Illust empty 80
.../system/system-nav-back.svg
.../business/business-meeting.svg
.../illust/illust-document.svg
```

Lookup: [pa-omni-ui](https://codeup.aliyun.com/673aa266ffd4b2733385b812/UI/pa-omni-ui) → `registry/*-entries.ts` (system/business) · `iconLibrary/index.tsx` → `ILLUST_ITEMS`

**Fallback**: When OSS has no matching file, use [Remix Icon](https://remixicon.com/) **fill** style (closest semantic match). **System-tier generic UI only** — never substitute Remix for missing Business / Illust assets. No emoji.

```
# Remix fallback (Web)
https://cdn.jsdelivr.net/npm/remixicon@4.6.0/fonts/remixicon.css
<i class="ri-arrow-left-fill"></i>  → prefer `ri-*-fill` names
```

#### Other

- **Avatars**: Circle · 80 / 44 / 24px
- **Decorative graphics**: Reuse from Library「图形化」canvas, bottom layer, no custom draw

---

## 5. Depth & Elevation

| Level | Token | Use |
| --- | --- | --- |
| L0 | `{elevation.l0.surface}` | Canvas |
| L1 | `{elevation.l1.surface}` + `{elevation.l1.border}` | Cards |
| L2 | `{elevation.l2.surface}` + `{elevation.l2.border}` + `{elevation.l2.overlay}` | Centered dialog, confirm alert |
| L3 | `{elevation.l3.surface}` + `{elevation.l3.border}` + `{elevation.l3.overlay}` | Modal bottom sheet (language picker, confirm sheet, etc.) |
| L3-inline | `{elevation.l3.surface}` + `{elevation.l3.border}` (**no scrim**) | Inline chat input bar · §6.3 |
| Dark | `{elevation.dark.surface}` | Immersive, pinned |

**Scrim rule:** `{elevation.l2.overlay}` and `{elevation.l3.overlay}` share the same value — `{colors.containerBpDefault}` @ **30%**, full-screen, blocks interaction with content beneath. Do not use pure black `rgba(0,0,0,.5)` or shadows instead.

**Divider rule:** dividers use 1px `{colors.borderWeakDefault}`, only for grouping information within a single surface. Align lines to the content column or inner-card padding, not edge-to-edge; weaken or omit them inside `{colors.containerSecondary}` gray cards. No pure black / dark gray / 2px+ heavy lines.

**Depth philosophy:** gray canvas vs white card contrast first; borders before shadows.

---

## 6. Components

> Prefer Library instances; below are token and structure rules.

### 6.1 Tab Bar

- `Selected`: Home / Following / Knowledge / Me
- Split floating dock; `icon/business-tab-*` active/inactive
- Reserve `{layout.tabArea}` bottom (includes `{layout.homeIndicator}`)

### 6.2 Navigation Bar

- Back `icon/system-nav-back` · center `{typography.headlineMsStrong}` · trailing icons or `{colors.textBtDefault}` text action
- `{layout.navBar}` + `{layout.statusBar}` · horizontal padding `{spacing.pageInset}`

### 6.3 Input Entry

Crspy has two input entries: Home's **primary input entry** starts one real task; Chat's **full conversation input** drives ongoing dialogue and context. Visually similar, different roles—not interchangeable.

**Home primary entry (Ask / Task Entry)**: `{colors.containerPrimary}` · `{colors.borderBtWeakDefault}` · `{radius.card}` · placeholder `{typography.bodyM}` `{colors.textSecondary}` · 32px voice / submit button (`{colors.containerBpDefault}` + `{colors.iconInverse}`)

- It is the home task-launch entry, not a search component
- Sits below the Hero; one placeholder line guides the user to input a real task
- Fills the content width with `{spacing.pageInset}` each side; height ~50px
- A lightweight entry card—no full toolbar, no multi-turn context
- Tapping / submitting enters the Chat execution state

**Chat conversation input**: `{colors.containerPrimary}` · `{radius.comp1}` · placeholder `{typography.bodyM}` `{colors.textSecondary}` · toolbar + / model / Instant / voice · **inline on page, no scrim** (L3-inline)

- Chat pages must use the full conversation input, not the home entry's compact state
- Structure: left tool entry (+ / attach) + center input + model / Instant / voice
- Fills the content width with `{spacing.pageInset}` each side; fixed above the bottom safe area
- Radius `{radius.comp1}`, not `{radius.card}`; never the home entry-card style

### 6.4 Suggestion Card

`{colors.containerPrimary}` · `{radius.card}` · padding `{spacing.cardPadding}` · gap `{spacing.cardGap}`

1. Agent icon 20 + name `{typography.headlineXxsStrong}` `{colors.textBtDefault}` + time `{typography.bodyS}` `{colors.textSecondary}`
2. AI opener: `{typography.aiHeadlineXxs}` + `{colors.textBtDefault}`
3. Nested content (optional)
4. Apply: `{colors.containerBpDefault}` + `{colors.textInverse}` · `{radius.comp0}`

### 6.5 Agent List Item

`{colors.containerPrimary}` · `{radius.card}` · padding `{spacing.cardPaddingLarge}` · gap `{spacing.cardGap}` · name `{colors.textBtDefault}` · desc `{typography.bodyM}` `{colors.textSecondary}` · quick-command chip (1px `{colors.textBtDefault}` stroke)

### 6.6 HojoButton

- CTA **not** full pill radius
- `buttonM` 52px · `buttonS` 44px · `buttonXs-fill/line` 34px
- Variants: default · `-line` · `-delete` (S) · `-disable` · `-loading` (S)
- Xs default width 120px; long label → `{spacing.pageInset}` side padding

| | default | line | delete | disabled |
| --- | --- | --- | --- | --- |
| Fill | `{colors.containerBpDefault}` | white | `{colors.textErrorDefault}` | `{colors.containerSecondary}` |
| Text | `{colors.textInverse}` | `{colors.textPrimary}` | `{colors.textInverse}` | `{colors.textPrimaryDisabled}` |

### 6.7–6.11 Other

- **Status tag**: error `{colors.containerSecondary}`+`{colors.textErrorDefault}`; neutral `{colors.containerBsDefault}`+`{colors.textPrimary}` · `{radius.comp2}`
- **Task card**: `{radius.card}` · title `{typography.headlineXsStrong}`
- **Message row**: default white; pinned `{colors.containerBpDefault}` · `{colors.textInverse}` / AI fields `{colors.textBtOnDark}`
- **Chat bubble**: user right `{colors.containerSecondary}`+`{colors.borderDefault}` `{radius.card}`; AI left `{typography.bodyM}` **no brand gold**
- **Ambient header**: Default ~200–280px; Focus dark; Conflict error
- **Settings list**: grouped `{colors.containerPrimary}` on `{colors.backgroundDefault}` · chevron `{colors.iconSecondary}`

---

## 7. Screen Patterns

§6 = components; §7 = page skeleton. Flow: **pick pattern → compose §6**.

| Type | Traits | Canvas |
| --- | --- | --- |
| Tab shell | §6.1 tab · scrollable | `{colors.backgroundDefault}` |
| Feature subpage | §6.2 back · no tab | `{colors.backgroundDefault}` |
| Immersive / hybrid | Dark player or full dark | Per-region tokens |

| Pattern | Entry | Skeleton | §6 |
| --- | --- | --- | --- |
| Home | Home tab | Hero + search + shortcuts + suggestions | 6.1·6.3·6.4 |
| Following | Following tab | Pinned dark card + notification feed | 6.2·6.9 |
| Schedule agent | Agent | Ambient header + tasks + agenda | 6.8·6.7 |
| Me | Me tab | Avatar hero + Pro card + settings | 6.2 |
| Agent directory | push | Agent list | 6.5 |
| Agent home | push | Identity + dual actions + list/empty | 6.2·6.5 |
| Transcript detail | push | Dark player top + sheet tabs bottom | 6.2·6.6 |
| Scenario chat | Chat | Bubbles + structured scene card + input | 6.3·6.4·6.6 |

Not yet covered (Knowledge tab, chat list, etc.): nearest pattern + §6.

### 7.1 Standard template · Home entry state

This template defines the default visual rhythm of the Crspy home entry state. It does not fix specific business content, Agent names, or copy. When generating other home screens, carry over the layout density, hierarchy, brand-gold placement, and module rhythm—do not copy the example content.

**When to use**

- App home / AI assistant entry
- Default home entry state
- First screen showing "primary input entry + high-frequency capabilities + AI proactive suggestions"

**Slot structure**

1. **Top system area**
   - Status Bar 47px, Nav area ~44px
   - Left menu / center brand mark / right notification or tool entry
   - Keep the top sparse; no large title-style navigation

2. **Hero positioning copy**
   - Use `{typography.headlineMStrong}`, 28px, line-height 1.3
   - Starts at the left `{spacing.pageInset}`
   - Max 2 lines; prioritize "welcome to Crspy + start one real task"
   - Tone: direct, restrained, action-oriented—no marketing slogans
   - Examples: `Welcome to Crspy.` / `Try one real task first`
   - Hero is the largest text anchor; do not add a big illustration or long subtitle

3. **Primary input entry (Ask / Task Input)**
   - Fills the content width without touching canvas edges: `{layout.canvasWidth} - {spacing.pageInset} * 2`, i.e. 402 - 20×2 = 362px
   - `{spacing.pageInset}` 20px page margin on each side
   - `{colors.containerPrimary}` + `{colors.borderBtWeakDefault}` + `{radius.card}`
   - Height ~50px
   - Placeholder `{typography.bodyM}` + `{colors.textSecondary}` or disabled opacity
   - Optional voice button on the right: dark `{colors.containerBpDefault}` + inverse icon

4. **Quick-function area**
   - Below the primary input entry, as the first-screen capability entry
   - Unlike the primary input / suggestion feed: it may span full width and is not required to keep the `{spacing.pageInset}` 20px margin
   - Full-bleed collage may sit near or slightly crop to the canvas edges, creating first-screen capability tension
   - Recommend 2–4 function cards, no more than 4
   - Uneven collage allowed: 1 large + 2 small cards for recognizability
   - Cards use `{radius.card}`, may have a weak border
   - Function cards may use a subtle material / graphic texture, but must not become colorful marketing cards

5. **Suggestion feed title**
   - Use `{typography.headlineCustom}`
   - Clear paragraph spacing from the function area above
   - Keep the title short, e.g. `Suggestion for you.`

6. **AI suggestion card feed**
   - Single-column cards, full content width
   - `{colors.containerPrimary}` + `{colors.borderWeakDefault}` + `{radius.card}`
   - Card gap ~12–20px; keep the page rhythm loose
   - Prepare 2–4 cards by default; near the first screen usually only 1–2 show, the rest via vertical scroll
   - Each card requires: Agent icon 20px, AI proactive copy, inner event gray card; attachment chips, action buttons, more depend on the user query and UX structure
   - Alignment: Agent icon occupies its own left 20px track; AI copy, card title, content summary, attachments, action buttons all indent into the right content column
   - Right column start stays consistent across the whole card, forming a stable reading line; do not let title, attachments, buttons re-align on their own
   - Action hierarchy follows the task: directly executable suggestions get a primary CTA; suggestions needing follow-up get a prompt entry; only management-of-the-suggestion gets more
   - more (`...`) per §4.5.1: appears only when secondary management actions exist, not on every card, serving the information structure rather than replicating a sample slot
   - AI proactive copy: `{typography.aiHeadlineXxs}` + `{colors.textBtDefault}`
   - Inner event gray card: `{colors.containerSecondary}` + `{radius.comp0}`, carrying card title, summary, attachments, action buttons
   - Card title `{typography.headlineMsStrong}`; summary `{typography.bodyM}`
   - Attachment chip: `{colors.containerSecondary}` + file icon + `{typography.bodyS}`
   - Action button: `{colors.containerBpDefault}` + `{colors.textInverse}` + `{radius.comp0}`

**Transferable rules**

- Establish the "AI assistant entry" first, then capability cards, then the suggestion feed.
- Brand gold only for AI proactive copy, Agent identity, key time / state—not ordinary body text.
- Suggestion-card AI copy may use JetBrains Mono, but card body and title use Montserrat.
- Suggestion cards follow §4.5.1 Agent Rail: outer white card = AI suggestion, inner gray card = business object; structure, indent, and texture rules per §4.5.1.
- Function cards may carry a subtle graphic texture, but the primary hierarchy still comes from white cards, weak borders, light gray canvas.
- Home may allow a stronger visual rhythm but must stay restrained: few cards, ample whitespace, few colors.

**Don't replicate**

- Fixed example copy, business content, Agent names, file names.
- All function cards using the same graphic texture.
- Old token names like `radiuschat`; use `{radius.card}`.
- Pure black `#000000` for body text; use `{colors.textPrimary}`.
- SF Pro as product UI font; the status bar is a system region, not a source of Crspy font rules.
- Raw gray values like `#868686` / `#f2f2f2` / `#ebebeb`; return to `{colors.textSecondary}`, `{colors.containerSecondary}`, `{colors.backgroundDefault}`.
- Expanding decorative gradients into a general rule; only function-card interior material may use a little, and prefer assets.

**Home generation checklist**

- Is the canvas width `{layout.canvasWidth}` 402px?
- Is the page base `{colors.backgroundDefault}`?
- Is the Hero the largest text anchor, ≤2 lines?
- Is the primary input entry a white card + brand weak border + `{radius.card}`, 20px each side?
- Are first-screen quick functions 2–4, not overfilled?
- Are suggestion cards single-column white cards, `{radius.card}`, no shadow?
- Does brand gold appear only in AI-related spots, ≤3 on the first screen?
- No emoji, blue tech vibe, large gold areas, heavy shadows?

### 7.2 Standard template · Chat execution state

This template defines the default skeleton of the Crspy chat page across "asking, clarifying, executing a task, returning results." Chat does not reuse the Home Hero or the home primary input entry; its core is continuous conversation, context progression, and task execution.

The Chat template is not three separate pages but **one shared skeleton + three response modes**. When generating, first determine the user query and UX structure, then pick the right response mode.

**When to use**

- User enters chat from the home primary input entry
- User keeps following up, adding context, uploading content in chat
- AI generates text answers, structured cards, task progress, or confirm actions from context
- Schedule, flight, meeting-room, reimbursement, daily-report, knowledge-QA and other conversation-driven tasks

**Shared skeleton**

1. **Top navigation**
   - Use §6.2 back nav
   - Title defaults to `Chat`, or the current task / Agent name
   - Dropdown, more, share tool entries appear as the task needs, not required slots

2. **Conversation content area**
   - Page base `{colors.backgroundDefault}`
   - Top Nav and bottom input fixed; middle content scrolls vertically
   - User messages align right, using §6.7 user bubble: `{colors.containerSecondary}` + `{colors.borderDefault}`
   - AI content flows naturally on the left, not forced into a bubble; AI body uses `{typography.bodyM}` / `{typography.bodyL}` + `{colors.textPrimary}`, no brand gold
   - Searching, processing, creating states use low-emphasis text: `{typography.bodyS}` + `{colors.textSecondary}`, optionally with a 16–20px system/business icon

3. **Bottom full Chat Input**
   - Must use the §6.3 full chat input, not the Home primary input entry's compact state
   - Fixed above the bottom safe area, `{spacing.pageInset}` each side
   - Structure: left tool entry, center input area, right model / Instant / voice / send actions
   - The input is the chat page's L3-inline persistent component—no scrim, no floating shadow

**Response modes**

1. **Text Answer**
   - For knowledge QA, explanation, summary, ordinary answers with images / media
   - AI replies may stream directly as text, no outer white card
   - Images, files, quoted content may sit in `{colors.containerPrimary}` white cards or `{colors.containerSecondary}` gray cards
   - Do not turn every AI reply into a suggestion card; upgrade to a card only when an executable task or structured object appears

2. **Structured GUI**
   - When AI has identified an executable task and can produce a confirmable structured object
   - Typical objects: flight schedule, meeting-room booking, reimbursement form, daily-report draft, todo list
   - Use the outer white card for the AI suggestion / current task, the inner gray card for the business object
   - Structured cards follow §4.5.1 Agent Rail: left Agent icon as its own track, right column carries AI copy and business object
   - Bottom action area per §4.5.1 Bottom Action Footer: not indented into the Agent Rail right column, full-width with `{spacing.pageInset}` or equivalent card padding
   - Primary CTA `{colors.containerBpDefault}` + `{colors.textInverse}`; secondary actions use text or weak buttons

3. **Workflow · clarify / progress / result**
   - When AI needs to follow up, wait for a choice, show processing, show completion, or request final confirmation
   - Clarifying questions use AI body, no white card needed; options as chip / small card / list per volume
   - Progress states use low-emphasis rows or lightweight status cards, not heavy visual popups
   - Completion may use a result card; confirmable results use the Structured GUI outer white card + Action Footer
   - Option icons must come from §4.6 icon/system-* or icon/business-*; no emoji for option semantics

**Card & action rules**

- Cards in Chat are decided by information structure, not sample slots
- Only "AI suggestion / executable object / result summary / needs confirmation" use an outer white card
- more (`...`) per §4.5.1; plain answers, single-confirm tasks, short result cards may omit it
- Dividers per §5
- Inner gray cards may carry business semantics; graphic texture per §4.5.1

**Transferable rules**

- Chat expresses context first, then what the AI is doing, then the user's next action
- Text answers stay streaming; only task objects become cards
- AI proactive tone may use brand gold sparingly, but long body, user bubbles, plain notes do not
- The bottom input is a full action center, not a degraded home ask bar
- Structured business cards share the Agent Rail with home suggestion cards, but Chat can be tighter and more task-oriented

**Don't replicate**

- Emoji, random graphics, temp copy, or specific business content from test canvases
- Misjudging clarify / progress / result-confirm flows as ordinary long text answers
- Wrapping every AI message into a white card or bubble
- Mechanically placing top-right more on every card
- Replacing the Chat structure with Home Hero, Home quick-functions, or the Home primary input entry

**Chat generation checklist**

- Is `{colors.backgroundDefault}` the page base?
- Is there a top Chat / task nav, a bottom full Chat Input, a scrollable middle area?
- Do user messages align right, AI content flow left?
- Is Text Answer / Structured GUI / Workflow chosen by query, not copied from a sample?
- Do structured cards follow the Agent Rail, with a full-width Bottom Action Footer?
- Does more appear only when secondary management actions exist?
- Are dividers 1px `{colors.borderWeakDefault}`, not edge-to-edge or heavy dark lines?
- No emoji, blue tech vibe, heavy shadows, random gradients?

### 7.3 Standard template · Agent home / capability home

This template defines the home structure a user sees after entering an agent. The Agent home is neither the Home nor the Chat page; its goal is to let the user quickly grasp what this Agent does, how to start a task, and what it produced recently.

The Agent home should define the current Agent's work type first, then choose the primary task-entry form. Do not make every Agent home the same fixed template.

**When to use**

- A single agent / capability home
- Recording, translation, knowledge base, schedule, doc-processing and other vertical agents
- User needs to start tasks, view recent output, or manage Agent assets from the Agent home

**Shared skeleton**

1. **Top Agent identity area**
   - Use §6.2 back nav
   - Left back; right may hold more, upload, settings
   - Agent icon + Agent name is the first-screen identity anchor, usually top-left of the content area
   - A subtle graphic background may express Agent mood, but must not overpower the action entry and reading
   - Agent home needs no Home Hero; do not replace Agent identity with a long welcome

2. **Primary task-entry area**
   - Below the identity area, the most important launch entry for this Agent
   - Entry form is decided by work type: large button group, input panel, upload area, status panel, or dashboard
   - The primary entry should be visible on the first screen, not pushed off by the recent list
   - Uses `{colors.containerPrimary}` white card, weak border, `{radius.card}`; may use a larger panel height when carrying input

3. **Secondary capability area**
   - Shows 1–3 auxiliary capabilities or common modes of this Agent
   - Usually 2-column small cards or horizontal cards; Agent Rail not required
   - Capability cards express "what it can do," not AI proactive suggestions; do not reuse the home suggestion-card structure
   - Capability-card icons use §4.6 Business / System icons, text stays short

4. **Recent activity / recent output**
   - Carries recent records, past tasks, results, knowledge assets, generated content, or pending states
   - List title short, e.g. `Recent activity` / `History` / `Recent output`
   - Optional `View all` on the right, only when a full list page exists
   - List items use white cards or a flowing list per content complexity; do not card-ify everything for uniformity

**Primary task-entry variants**

1. **Action Launcher**
   - Fits clear actions like recording, upload, scan, generate
   - First screen holds ~2 primary buttons or large entry cards
   - Buttons may sit side by side or in a primary/secondary layer
   - A low-emphasis hint bar below the buttons may explain task status or a recommended action

2. **Input Surface**
   - Fits agents that start from input content: translation, rewriting, summarizing, QA
   - First screen enlarges the input panel; placeholder explains what can be entered
   - The panel may include mode select, language select, attachments, voice
   - Input agents may have no bottom Chat Input; the main input panel is the Agent's work entry

3. **Asset Dashboard**
   - Fits asset agents: knowledge base, doc library, project library
   - First screen prioritizes asset entries, pending states, key metrics, or recent activity
   - Metrics show only decision-useful info: count, status, completion rate, update time
   - Metric cards may use `{typography.headlineCustom}` / `{typography.headlineMsStrong}` to strengthen numbers, but keep color restrained

**List & card rules**

- Choose card density by content complexity: short history as a clean list, complex output as white cards
- Titles use `{typography.headlineXsStrong}` or `{typography.headlineMsStrong}`, summaries `{typography.bodyS}` / `{typography.bodyM}`
- Time, status, duration, count meta uses `{typography.bodyS}` + `{colors.textSecondary}`
- Tag / status chips use `{colors.containerBsDefault}`; brand gold only for Agent identity or key AI state
- Dividers per §5

**Transferable rules**

- Agent home establishes "which Agent this is" first, then "where to start," then "what happened recently"
- Primary task entry outranks the recent list; the recent list supports return visits and continuation
- Agent home may be more vertical and business-specific than Home, but keeps light gray base, white-card grouping, weak borders, restrained color
- Agent home has no default bottom Tab and no default Chat Input; presence depends on whether it sits in a main Tab, a push page, or a conversation container
- Capability cards, history, metric cards are not AI suggestion cards; only AI-generated suggestions / confirm objects use the Agent Rail

**Don't replicate**

- Writing specific Agent names, meeting titles, file names, history content as fixed template content
- Making the Agent home a big Home Hero welcome
- Forcing the Agent home into a Chat page; a bottom full Chat Input is not required
- Applying the Agent Rail to capability cards, history, metric cards
- Migrating an external app's media feed, cover-image ratios, like buttons into a Crspy general rule

**Agent home generation checklist**

- Is the current Agent identity clear on the first screen?
- Is Action Launcher / Input Surface / Asset Dashboard chosen by work type?
- Is the primary task entry visible on the first screen and higher priority than the recent list?
- Do capability cards express capability entries only, without misusing the AI suggestion-card structure?
- Are recent activity / output using a list or card density that fits complexity?
- Have Home Hero, Chat Input, or Agent Rail been kept out of places they don't belong?

### 7.4 Standard template · User center / system settings

This template defines Crspy's user-asset entry and system-settings pages. The user center aggregates account, subscription, storage, devices, and system entries; settings-detail pages handle low-frequency management: profile, preferences, notifications, permissions.

The user center and settings-detail are system shell pages—not Home, Chat, or Agent home. The visuals should be more restrained, focused on clear grouping, stable lists, and scannable density.

#### User Center · Me page

**When to use**

- Me / personal-center tab
- Aggregating account assets, subscription, storage, devices, settings entries
- The user's main entry into system management and personal profile

**Slot structure**

1. **Top identity area**
   - Light gray base `{colors.backgroundDefault}`
   - Avatar centered or upper-centered, username as the primary title
   - Edit-profile entry uses low-emphasis text + chevron, not a primary CTA
   - A subtle graphic background may express brand mood but must not overpower avatar and username

2. **Account status card**
   - `{colors.containerPrimary}` + `{colors.borderWeakDefault}` + `{radius.card}`
   - Carries Pro / subscription status / storage usage / space entry
   - Key numbers may use `{typography.headlineCustom}` or `{typography.headlineMsStrong}`
   - Progress bars use dark `{colors.containerBpDefault}` or a weak color, not colorful gradients
   - Primary action button `{colors.containerBpDefault}` + `{colors.textInverse}`, radius per §6.6

3. **Highlighted entry card**
   - For high-value entries: devices, sync, space, membership
   - Single-row white card, left icon + title, right status / device name / chevron
   - If only ordinary settings exist, no separate highlighted card needed

4. **Grouped settings list**
   - Settings grouped by semantics, e.g. account & preferences, data & permissions, sign out
   - Each group in a white-card container, rows separated by weak dividers
   - Row structure: left icon, title, right current value or chevron
   - Icons use §4.6 system/business, low emphasis, not the visual lead

5. **Bottom status info**
   - May show version, build, status
   - `{typography.bodyXs}` + `{colors.textSecondary}`, low emphasis

**Don't**

- Make the user center a Home Hero welcome
- Put a Chat Input or AI suggestion feed in the user center
- Make every settings entry a large standalone card; ordinary entries keep list density
- Give the account status card, device card, settings list the same visual weight

#### Settings Detail

**When to use**

- Edit profile
- Personalization / default model / AI preferences
- Notifications / permissions / privacy / language and other system settings

**Shared skeleton**

1. **Top navigation**
   - Use §6.2 back nav
   - Title centered, short and clear, e.g. `Edit profile` / `Personalization` / `Notifications`
   - Right action only when save, done, more settings are needed

2. **Settings content area**
   - Page base `{colors.backgroundDefault}`
   - Content starts below the top nav, `{spacing.pageInset}` or equivalent margins
   - Settings rows default to vertical, with ample row height and whitespace
   - No large card wrapping needed; only secondary option groups, linked options, or complex content need a gray container

**Row types**

1. **Profile-edit row**
   - Left: title + description
   - Right: current value + chevron
   - Fits name, gender, birthday, language, default model—items leading to a next-page choice

2. **Toggle row**
   - Left: title + description
   - Right: switch
   - Fits notifications, personalization, reference-memory, permission toggles
   - Switch uses a dark on-state and light off-state, not brand gold as the default switch color

3. **Grouped sub-options**
   - Use `{colors.containerSecondary}` or a weak container for multiple subordinate options
   - For notification types, permission scopes, selected channels
   - Selected state uses a system check icon or dark dot, no emoji
   - Sub-options separated by §5 weak dividers, aligned to container padding

**List & divider rules**

- Dividers per §5 (here limited to intra-group row separation)
- Row titles use `{typography.bodyM}` or `{typography.headlineXxsStrong}`, descriptions `{typography.bodyS}` + `{colors.textSecondary}`
- Right current value uses `{colors.textSecondary}`, chevron `{colors.iconSecondary}`
- Dangerous actions (sign out, delete account) get their own group, kept out of ordinary settings groups

**Transferable rules**

- User center stresses account assets and system entries; settings detail stresses editing efficiency and clarity
- Management pages prioritize scannability over strong visual impact
- White cards for grouping, weak dividers for rows; no shadows for hierarchy
- Graphic backgrounds in settings appear only in the identity / avatar area, never inside ordinary form lists

**User center / settings generation checklist**

- Does the page clearly separate the user-center home from settings-detail?
- Does the user center include identity area, account status, highlighted entries, grouped settings list?
- Does settings-detail use back nav + list / form structure, not a Home or Chat structure?
- Are rows chosen among profile-edit, toggle, grouped sub-options by content?
- Do dividers follow the §5 weak-divider rule?
- Have ordinary settings entries avoided becoming too many large cards or AI suggestion cards?

---

## 8. Do's & Don'ts

> Rules are graded by strength; use it to judge whether a rule can flex:
> - **MUST** — hard constraint; violating it means it is not Crspy, never break
> - **SHOULD** — strong recommendation; follow unless there is a clear contextual reason
> - **NEVER** — forbidden anti-pattern; **AVOID** — avoid, but has a clear exception

**MUST**

- Page canvas `{colors.backgroundDefault}`; surfaces `{colors.containerPrimary}` + `{colors.borderWeakDefault}`
- Text via `{colors.text*}`; icons per §4.6
- Brand gold by background tier (`{colors.textBtDefault}` / `{colors.textBtOnDark}`)
- UI copy in `{typography.family.ui}`; AI proactive voice in `{typography.family.aiVoice}` + brand gold
- UI icons via `icon/system-*` / `icon/business-*` (§4.6)
- Reserve `{layout.tabArea}` bottom
- Modal bottom sheets and centered dialogs use `{elevation.l2.overlay}` / `{elevation.l3.overlay}` (`{colors.containerBpDefault}` @ 30%)

**SHOULD**

- CTA as HojoButton (`{radius.comp0}` / `{radius.comp1}`); pill radius only for tab dock / sheet icon nav
- Immersive pages full `{colors.containerBpDefault}`; empty states per §4.6
- ≤4 suggestion cards on home; whitespace over overfill
- ≤2 accent colors per view — only `{colors.textErrorDefault}` + brand gold

**NEVER**

- Cool blue/gray grays
- Use `{colors.containerPrimary}` as full-page canvas
- Pill radius on CTA buttons
- Sharp corners below `{radius.comp2}`
- Shadows instead of weak borders
- AI-drawn random rectangles, gradient blocks, glassmorphism, or 3D solids as graphic textures (when no suitable asset exists, prefer no texture)
- Mono / brand gold for agent chat bubble body; brand gold in AI chat bubble body
- Mix light/dark gold tokens
- `{colors.containerBtWeakDefault}` as default or large surface; neutral chip/tag with it (use `{colors.containerBsDefault}`)
- Emoji instead of icons (incl. attachment / file indicators)
- Modal sheet / dialog without scrim, or scrim using pure black / cool gray instead of `{colors.containerBpDefault}` @ 30%

**AVOID**

- `{colors.borderWeakDefault}` border on nested weak surfaces (`{colors.containerSecondary}` / `{colors.containerBsDefault}`) inside white cards — rely on color contrast; internal dividers excepted

---

## 9. Agent Prompt Guide

This section is for AI / Agents generating Crspy designs. It is not a new visual spec; all values and rules still defer to §0–§8. It offers quick reference, prompt snippets, and iteration method to keep the Crspy style while avoiding verbatim template copying.

### 9.1 Quick reference

- Canvas: `{colors.backgroundDefault}`
- Surface: `{colors.containerPrimary}` + `{colors.borderWeakDefault}`
- Weak fill: `{colors.containerSecondary}` / `{colors.containerBsDefault}`
- Dark action: `{colors.containerBpDefault}` + `{colors.textInverse}`
- Text: `{colors.textPrimary}` / `{colors.textSecondary}`
- Brand gold: `{colors.textBtDefault}` / `{colors.textBtOnDark}`, only for AI proactive voice, Agent identity, key time / state
- Radius: cards / primary input entry `{radius.card}`; buttons `{radius.comp0}` / `{radius.comp1}`; chat input `{radius.comp1}`
- Icons: per §4.6 use `icon/system-*` / `icon/business-*` / `icon/illust-*`, no emoji
- Divider: 1px `{colors.borderWeakDefault}`, only grouping within one surface

### 9.2 Prompt snippets

| User need | Prefer |
| --- | --- |
| Open app, start a real task, see suggestion feed | §7.1 Home entry state |
| Already in dialogue; AI answers, follows up, executes, confirms | §7.2 Chat execution state |
| Enter a vertical agent, start its task or view recent output | §7.3 Agent home / capability home |
| Account, subscription, storage, device, profile, notification, permission pages | §7.4 User center / system settings |
| Structured AI suggestion / confirm object | §4.5.1 Agent Rail + §6.4 |
| Plain settings, history, records, resource lists | §6.7–6.11 / §7.4 list & grouping rules |
| No pattern matches | Pick nearest pattern, compose §2–§6, add no random style |

**General snippet**

> Understand the business goal and user action first, then pick the nearest §7 pattern. When no standard template matches, compose components per §2–§6; do not change the business information structure to fit a template.

**Structured AI card snippet**

> For an AI proactive suggestion or confirm object, use §4.5.1 Agent Rail: left Agent icon as its own track, right column carries AI copy and business object. Outer white card = AI suggestion, inner gray card = business object; the Bottom Action Footer spans full width, not indented into the content column.

**Chat page snippet**

> Chat pages use top nav, a scrollable content area, and a bottom full Chat Input. AI body is not forced into white cards; only executable objects, confirm results, or complex output become structured cards.

**Settings / list snippet**

> Management pages use white-card grouping, weak dividers, and stable list density. Plain settings, history, capability-entry cards do not use the Agent Rail.

### 9.3 Key decisions & pattern choice

**Use Agent Rail?**

- Yes: AI proactive suggestions, AI-generated structured confirm cards, cards needing to separate Agent identity from business object
- No: plain settings, history, capability-entry cards, metric cards, user profile forms

**Use full Chat Input?**

- Yes: Chat execution state needing follow-up, added context, or multi-turn input
- No: Home, Agent home, user center, plain settings pages

**Use an outer white card?**

- Yes: carrying an independent judgment unit—suggestion, confirm object, account status, complex output
- No: plain text answers, simple settings rows, low-complexity history lists

**Use more (`...`)?**

- Yes: ignore, later, pin, delete, more-settings and other secondary management actions exist
- No: single-confirm tasks, plain answers, plain list items, cards with no secondary action

### 9.4 Iteration guide

1. Judge the business information structure first, then pick the page pattern
2. Generate or fix one main block at a time; avoid changing layout, color, copy, and components at once
3. Reference token names; never hardcode color, radius, size, shadow
4. Templates only supply hierarchy, rhythm, alignment, and visual tone—do not copy business copy, file names, Agent names, or test content
5. Graphic textures must come from Crspy / Hojo graphic assets or a defined pattern; else plain `{colors.containerSecondary}`
6. After generating, check the page pattern first, then whether Agent Rail, Chat Input, more, dividers are misused
7. Finally check against §8 global Do / Don't; on conflict, base tokens, component rules, and business structure win

**Output requirements**

- Do not copy template business copy, file names, Agent names, or test content
- Do not treat standard templates as the full page-template library
- Do not sacrifice UX information structure for visual uniformity
- Do not draw random graphic textures; else plain `{colors.containerSecondary}`
- Do not add undefined colors, radii, shadows, fonts, or decorative styles

---

## 10. Pre-output Checklist

> Before generating / delivering any Crspy work, self-check top to bottom. If any item fails, fix it against the referenced section before output. The list follows the three-stage model: **are the values right → is the component structure complete → does it have the right visual feel**.

### Base · value layer (stage ①)

- [ ] Is the page base `{colors.backgroundDefault}` and white surfaces `{colors.containerPrimary}` (no white card as full-page canvas)?
- [ ] Any raw gray values (`#868686` / `#f2f2f2` / `#ebebeb` / pure black `#000000`) instead of tokens?
- [ ] Can every color map back to a §0 token, with no cool blue / gray?
- [ ] Fonts only Montserrat (UI) + JetBrains Mono (AI proactive voice only), sizes/weights hitting the §3 scale?
- [ ] Radii hit §0: cards `{radius.card}`, buttons `{radius.comp0}`/`{radius.comp1}`, chat input `{radius.comp1}`, sheet `{radius.sheet}`, no pill radius on CTAs?
- [ ] Spacing uses `{spacing.*}`, page sides `{spacing.pageInset}` 20px?

### Component · structure layer (stage ②)

- [ ] Is the right §7 page pattern chosen (Home / Chat / Agent home / User center), not the wrong skeleton?
- [ ] Do structured AI suggestion / confirm cards follow §4.5.1 Agent Rail, with a full-width Bottom Action Footer not indented into the content column?
- [ ] Do Agent Rail, full Chat Input, outer white card, more (`...`) appear only when they should?
- [ ] Does hierarchy rely only on "gray canvas vs white card + 1px `{colors.borderWeakDefault}`", no shadows replacing borders?
- [ ] Are dividers 1px `{colors.borderWeakDefault}`, grouping within a surface, not edge-to-edge, no heavy dark lines?
- [ ] Do modal bottom sheets / centered dialogs use a `{colors.containerBpDefault}` @ 30% scrim (not pure black / cool gray)?

### Feel · taste layer (stage ③)

- [ ] Is brand gold ≤3 per screen, only when AI speaks / acts / shows state (light/dark gold not mixed)?
- [ ] Are home suggestion cards ≤4, with ample whitespace (whitespace over overfill)?
- [ ] Are accent colors ≤2 per screen (only `{colors.textErrorDefault}` + brand gold), no colorful marketing look?
- [ ] Do AI chat bubble bodies use `{colors.textPrimary}` / `{colors.textInverse}`, no mono / no brand gold?
- [ ] Do all icons come from `icon/system-*` / `icon/business-*` / `icon/illust-*`, with **no emoji** (incl. attachment / file indicators)?
- [ ] Do graphic textures only reference Crspy / Hojo graphic assets, no AI-drawn random rectangles / gradients / glassmorphism / 3D solids?
- [ ] Are immersive pages full `{colors.containerBpDefault}`, with dark-surface text / waveform in `{colors.textBtOnDark}`?
