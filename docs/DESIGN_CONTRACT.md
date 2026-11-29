# Kvest Design System — Contract v4.0 (Desktop & Mobile)

## 1. Brand & Identity

| Token | Value | Usage |
|---|---|---|
| `chevronBrown` | `#7B451E` | Emblem Chevron 1 |
| `chevronOrange` | `#FD8805` | Emblem Chevron 2–3 |
| `wordmarkWhite` | `#FFFFFF` | Dark Surfaces |
| `wordmarkTeal` | `#0D3435` | Sand Surfaces |
| `signatureOlive` | `#364230` | Light / Mail Signatures |

- **Wordmarks:** `white`, `teal`, `olive` (`sm: 20px`, `md: 24px`, `lg: 34px`)
- **Emblems (`512×512`, `rounded-[22%]`):** `shell`, `teal`, `moss`, `olive`, `sand`, `white`, `tr-white`, `tr-teal`, `tr-olive`

---

## 2. Surfaces, Hatching & Colors

### 2.1 Surfaces
| Token | Value | Usage |
|---|---|---|
| `--surface-canvas` | `#041D1E` | Deep Viewport Canvas |
| `--surface-shell` | `#062223` | `52px` Top Header (`AppShell`), Inverted Sort Fill |
| `--surface-page` | `#0D3435` | Main App Background, Inactive Controls |
| `--surface-card` | `#103C3E` | Cards, Investor Cards, Dialogs, Deal-Context-Rail Cards |
| `--surface-elevated` | `#15403F` | Inputs, Selects, Popovers, Hover Surfaces |
| `--surface-moss` | `#153A2F` | Container Headers, Table `thead`, Active Sub-Tabs, Docked Notes Bar |
| `--sand-list` | `#EBE8DC` | Sand Left Queue Column |
| `--sand-canvas` | `#EDE8E1` | Sand Shell Base |
| `--sand-tile` | `#F7F4EA` | Sand Detail Reader, Calendar Day Tiles |
| `--sand-header` | `#F1EEE4` | Sand Sub-Strips, Composer Bar |
| `--sand-ink` / `--sand-ink-muted` | `#231F1D` / `#5A514C` | Text & Meta on Sand |
| `--chat-outbound-bg` / `--chat-outbound-border` | `#E8F2F0` / `#169488` (`1.5px`) | Outbound Mail Bubbles |
| `--border-subtle` / `--border-moss` | `rgba(255,255,255,0.11)` / `#1E5450` | Borders |

### 2.2 Hatching Recipes (`-45deg`)
| Class / Token | CSS Recipe | Scope |
|---|---|---|
| `--sand-hatch` | `repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(21,58,47,0.032) 10px, rgba(21,58,47,0.032) 11.5px)` | Stream, Mail Chat/Full, Task Detail, Weekend Calendar Tiles |
| `.sand-hatch-blue` | `repeating-linear-gradient(-45deg, rgba(59,130,246,0.06) 0 1px, transparent 1px 7px), rgba(96,165,250,0.09)` *(hover `0.10` / `0.20`)* | Center Column Only — Mail Actions |
| `.sand-hatch-green` | `repeating-linear-gradient(-45deg, rgba(22,163,74,0.06) 0 1px, transparent 1px 7px), rgba(74,222,128,0.08)` *(hover `0.10` / `0.19`)* | Center Column Only — `+ Termin` / Done |
| `.sand-hatch-amber` | `repeating-linear-gradient(-45deg, rgba(180,118,12,0.06) 0 1px, transparent 1px 7px), rgba(251,191,36,0.10)` *(hover `0.10` / `0.22`)* | Center Column Only — `+ Aufgabe` / Snooze |
| `.sand-hatch-violet` | `repeating-linear-gradient(-45deg, rgba(124,58,237,0.06) 0 1px, transparent 1px 7px), rgba(167,139,250,0.08)` *(hover `0.10` / `0.20`)* | Center Column Only — Notes |
| `.sand-hatch-rose` | `repeating-linear-gradient(-45deg, rgba(225,29,72,0.055) 0 1px, transparent 1px 7px), rgba(244,114,182,0.09)` *(hover `0.095` / `0.20`)* | Center Column Only — Task Delete (`Trash2`) |
| `.sand-hatch-orange` | `repeating-linear-gradient(-45deg, rgba(214,99,19,0.06) 0 1px, transparent 1px 7px), rgba(251,146,60,0.08)` *(hover `0.10` / `0.19`)* | Center Column Only — Secondary Warm Action |

- **Strict Rule:** Top headers/tabs & bottom bars/composers remain 100% solid (no hatching).

### 2.3 Accents & 4-Color Activity Logic
| Token | Hex | Usage |
|---|---|---|
| `--accent-mint` | `#00D492` *(hover `#19E3A4`)* | Active States, Sort 1st Click, Random Active, Today Tile (`#FFFFFF` text), Int. Rating |
| `--accent-orange` | `#D66313` *(hover `#BB540F`)* | Primary CTA, Active Clear Filters, Workout Done Overlay |
| `--accent-terracotta` | `#E67E5A` | Investor Contact CTAs |
| `--activity-mail` | `#2563EB` | Mail Accent & Flow Node |
| `--activity-event` | `#169488` | Event Accent & Flow Node |
| `--activity-task` | `#D97706` | Task Accent & Flow Node |
| `--activity-note` | `#7C3AED` | Internal Note Accent & Flow Node |
| `--activity-delete` | `#E11D48` | Delete Rose Accent |
| `--flow-connector-line` | `rgba(21, 58, 47, 0.45)` | Stream Connector Line (`2.5px`) |

### 2.4 Tagging Palette (`KVEST_TAGGING_COLORS` — 28 Colors, `7×4` Grid)
`#F87171` `#FB7185` `#FDA4AF` `#F472B6` `#E879F9` `#C084FC` `#A78BFA`
`#818CF8` `#60A5FA` `#38BDF8` `#22D3EE` `#2DD4BF` `#34D399` `#4ADE80`
`#A3E635` `#FACC15` `#FBBF24` `#FB923C` `#F97316` `#EA580C` `#D97706`
`#CA8A04` `#E67E5A` `#C48B6B` `#A88463` `#D4C2A3` `#94A3B8` `#64748B`

---

## 3. Typography, Radii & Layout Constants

### 3.1 Typography
| Role | Font | Weight | Size | Line-Height / Tracking |
|---|---|---|---|---|
| H1 | `Inter` | `700` | `29px` | `1.15` / `tracking-tight` |
| Auth Display H1 | `Uxum Bold` | `700` | `32px+` | `normal` (`font-synthesis: none`) |
| Moss Header / `thead` | `Inter` | `600` | `15px` | `0.01em` |
| Longform (Background / Evaluation / Notes Reader) | `Inter` | `400` | `15.5px` | `26px` |
| Body | `Inter` | `400` | `15px` | `1.5` |
| Buttons | `Inter` | `600` | `14px` *(sm `12px`)* | `1` |
| Labels / Eyebrows | `Geist` | `600` | `12px–14px` | `0.01em` / `0.12em` |
| Meta / Badges | `Inter` | `500–600` | `12px–13px` | `tabular-nums` |

### 3.2 Border Radii (4 Canonical Values)
| Token | Value | Scope |
|---|---|---|
| `--r-control` | `6px` | Buttons, Inputs, Selects, Tabs, Pills, Badges, Sand Cockpits |
| `--r-tile` | `8px` | Calendar Day Tiles, Popovers, Dropdowns, Compact Rows |
| `--r-card` | `12px` | Cards, Investor Cards, Modals/Dialogs |
| `--r-full` | `9999px` | Country Flags, Avatars, Flow Nodes, Status Dots, Switches |

### 3.3 Layout Constants
| Constant | Value |
|---|---|
| Top Header (`AppShell`) | `52px` (`sticky top-0`) |
| Control Height (Desktop) | `40px` (`h-10`) |
| Role / Stage Pill Height | `26px` (`h-[26px]`) |
| Color-Tagging Left Border | `4px` (`border-l-4`) |
| Stream Flow-Connector Line | `2.5px` (`rgba(21,58,47,0.45)`) |
| Stream Flow-Connector Node | `10px` (`rounded-full`, `2px` white ring) |
| Aktivitäten Bottom Margin | `100px` (`mb-[100px]`) |
| Aktivitäten Cockpit Height | `calc(100vh - 348px)` (`min-h-[420px]`) |
| Workout Cockpit Height | `calc(100vh - 298px)` (`min-h-[440px]`) |
| Deal-Context-Rail Width | `336px` |
| Inbox Folder Nav Width | `212px` |
| Mobile Breakpoint / Touch Target | `< 768px` / `44×44px` (`min-h-[44px]`) |

---

## 4. Icons & 3 Global 1–5 Scales

- **Icon Set:** 100% Lucide Line (`stroke-width: 2.2`, `linecap: round`, `linejoin: round`, 0 Unicode Emojis)
- **Reserved Icons:** `Sparkles` (AI only), `Star` (Ratings only)

| Scale | Icon | Color | States |
|---|---|---|---|
| `Ext. Rating` | `Star` (`2.2px`) | `#FBBF24` | Filled = confirmed · Outline = potential · `white/16` = empty |
| `Int. Rating` | `Star` (`2.2px`) | `#00D492` | Filled / `white/16` — direct click without edit mode |
| `Difficulty` | `Shield` (`2.2px`) | `#A78BFA` | Filled / `white/16` — direct click without edit mode |

---

## 5. Controls, Inverted Buttons & Toolbar Order

### 5.1 Inverted Sort & Toggle Buttons (`40×40px`, `rounded-[6px]`)
| State | Border | Background | Icon Color | Glow |
|---|---|---|---|---|
| Inactive | `1px solid rgba(255,255,255,0.10)` | `#0D3435` | `#93A8A2` | `none` |
| 1st Click (`desc`) / Active (`Dices`) | `1px solid #00D492` | `#00D492` | `#001A1B` | `0 0 10px rgba(0,212,146,0.28)` |
| 2nd Click (`asc` — Variant C Invert) | `2px solid #00D492` | `#062223` | `#00D492` | `0 0 12px rgba(0,212,146,0.38)` |

### 5.2 Toolbar Order Contract (Global)
`[Primary CTA] → [Search] → [Filters…] → [Sort Buttons / Random Dices] → [Filter löschen (BrushCleaning)]`

- **Clear Filters (`BrushCleaning`):** Always rightmost of all filter & sort controls.
  - Inactive: `border-[#00BA83]/28 bg-[#0F3530] text-[#5E9487]`
  - Active: `border-[#D66313] bg-[#D66313] text-white`

### 5.3 Flat Action Buttons (`rounded-[6px]`, `shadow-none`)
`cta` (`#D66313`) · `turquoise` (`#082A2B` + `#00D492/35`) · `outline` (`#001A1B/04`) · `secondary` (`#15403F`) · `ghost` (`white/06`) · `danger` (`#F87171/10`) · `magic` (`orange-400/80` + `Sparkles`)

---

## 6. Unique Elements Inventory — Desktop

| # | Category | Element | Key Spec |
|---|---|---|---|
| D01 | Shell | `AppShell` Top Header | `52px`, `#062223`, Logo · Nav (`Kontakte · Pipeline · Aktivitäten · Admin · Settings`) · Superadmin · User · Logout |
| D02 | Shell | `KvestPageHeading` | Eyebrow `#00D492` + `29px` Inter Bold H1 + Counter + Action Slot |
| D03 | Shell | `SubTabBar` / `TabsList` | `#082B2C` Bar + `#153A2F` Active Pill + `#00D492/40` Ring |
| D04 | Toolbar | `MultiSelect` Filter | `h-10`, `#0D3435`, Counter Pill, Checkbox Popover |
| D05 | Toolbar | `KvestSortButton` Group | `40×40px`, 3 States (Inactive / Mint / Variant C Invert + Glow) |
| D06 | Toolbar | `KvestRandomButton` (`Dices`) | `40×40px`, Inactive `#0D3435` → Active `#00D492` + Glow |
| D07 | Toolbar | `KvestClearFiltersButton` (`BrushCleaning`) | `40×40px`, Rightmost position, Inactive Moss → Active `#D66313` |
| D08 | Toolbar | `ViewToggle` (`List` / `LayoutGrid`) | Segmented `h-10` Toggle |
| D09 | Stream | `KvestFlowConnector` (`•───•`) | `2.5px` Moss Line (`rgba(21,58,47,0.45)`) + `10px` Type-Colored Docking Nodes |
| D10 | Stream | Harmonized Top Strip | Left: Filter Pills (`Alle · Mails · Aufgaben · Termine`) · Right: Hatched `+ Termin`, `+ Aufgabe`, `Snooze` |
| D11 | Stream | Stream Action Card | `border-l-4` (`#2563EB` / `#D97706` / `#169488` / `#7C3AED`), Hatched Rose Delete on Tasks |
| D12 | Stream | Direct-Composer Bar | Solid `#F1EEE4`, `Nachricht` \| `Notiz (intern)` + `Mic` + Solid Orange `Senden`/`Notieren` |
| D13 | Workout | Workout Stage & Queue | Compact 3-Col, `#D66313` Top-Right Checkmark Overlay on Done, `Skip` (`RedoDot`), Timer, `E`/`S`/`→`, Confetti |
| D14 | Mail | Folder Rail (`212px`) | `#0D3435`, Orange `Neue Nachricht`, Folder Counters, Stage Folders |
| D15 | Mail | Chat & Full Mode Bubbles | `--sand-hatch` BG, Outbound `#E8F2F0` (`1.5px #169488`), Inbound Investor Role Border (`1.5px`), Ghosting-Radar Banner |
| D16 | Tasks | Task Row & Detail Reader | `border-l-4` Urgency Accent, `Check` / `Pencil` / `SnoozePopover` / Hatched Rose `Trash2`, File Attachments |
| D17 | Events | Month / Week / Agenda Calendar | Sand Tiles (`8px`), Weekend Hatch, Today `#00D492` + `#FFFFFF` Text, `1.75fr/0.75fr` Week + Internal Deadlines |
| D18 | Rail | `DealContextRail` (`336px`) | Mini Investor Card + Mint Cycle Arrows, Chronik (`+ Termin` / `+ Aufgabe` → Popup), Stacked Notes Rolodex + Voice-Memo |
| D19 | Contacts | `InvestorCard` (Desktop 1:1) | `rounded-[12px]`, `border-l-4` Role Stripe, Round Flag + Location above Role, `h-[26px]` Pills, `Ext. Rating`, Orange Contact-CTAs |
| D20 | Contacts | `InvestorTable` | Moss `thead`, Zebra Rows, Sortable Columns, Inline Stage/Rating, Pagination + `QaLowStarToggle` |
| D21 | Pipeline | `PipelineBoard` Kanban | Horizontal Columns, Moss Column Header + Count, `border-l-4` Cards, Drag & Drop |
| D22 | Modals | `CreateTaskEventDialog` | Global Popup (`Neue Aufgabe` / `Neuer Termin`), `4px` Left Accent, Titel · Datum (`Heute/+3T/+7T/+14T` or Time+Duration) · Inhalt · Personen (`Team · Investoren · + Andere`) |
| D23 | Modals | `InvestorDetailDialog` | Instant `Int. Rating` & `Difficulty`, `grid-cols-3` Focus/Tags, `15.5px/26px` Background/Eval, 2-Col Notes |
| D24 | Modals | `EventDetailDialog` / `MagicDialog` / `AlertDialog` | View/Edit/Delete Event, AI Magic Search, Danger Confirmation |
| D25 | Overlays | `SnoozePopover` & `CheckbackToast` | `Morgen · +3T · +7T · +14T` + Custom Days; Zero-Drop-Off `+3T · +7T · +14T` Toast |
| D26 | Inputs | `InvestorPicker` | 1-Line `Name · Typ · Land · Stage · Rating` + `Active Investors only` Checkbox |
| D27 | Auth | Login / Signup Card | `Uxum Bold` H1, Swamp Cards BG, Dark Inputs, Orange Submit |
| D28 | Admin | Admin / Settings / Import / Supervision | Role Badges, User List Item, Import Mapping Matrix, PDF Dropzone, Supervision MossBar, ReadOnlyHint |

---

## 7. Unique Elements Inventory — Mobile (`< 768px`)

| # | Category | Element | Key Spec |
|---|---|---|---|
| M01 | Shell | `KvestMobileHeader` | `52px` + `env(safe-area-inset-top)`, `overflow-x-hidden`, Logo + Context + `40×40px` `#00D492` Hamburger |
| M02 | Nav | `KvestMobileNavGrid` | `grid-cols-3` (`Kontakte · Pipeline · Aktivitäten`), `h-10` Tiles (Admin/Settings Desktop-Only) |
| M03 | Contacts | Mobile Contacts Toolbar | `h-11` Search (`16px` font) + `44×44px` `KvestRandomButton` (Mint Logic) + Filter Button w/ Counter + Filter Sheet |
| M04 | Contacts | `MobileInvestorCard` | `rounded-[12px]`, `border-l-4` Role Stripe, `KvestExtRating`, `QaLowStarBadge`, `h-7` Role/Stage Pills, `44×44px` Touch Contact-CTAs |
| M05 | Pipeline | `KvestStageStepper` | `36×36px` Solid `#00D492` `< >` Arrows + Stage Label/Count + Dot Indicators + `snap-x snap-mandatory` (`w-[calc(100vw-2rem)]`) |
| M06 | Mail | Mobile 1-Row Icon Toolbar | `36×36px` Icon-Only Actions (`Archive`, `Trash2`, `Snooze`), `p-2.5` Edge-to-Edge Sand, Chat Composer w/ `+` Sheet & Mic |
| M07 | Modals | Mobile Full-Height Dialogs | `w-[calc(100vw-1rem)]`, `100dvh`, `touch-pan-y`, Stacked `Focus/Tags` & Notes, Quick-Action `Termin` |


---

## 8. Complete Icon System (`Lucide Line · 2.2px`)

- **Total Unique Lucide Icons in App:** `173`
- **Reserved Icons (Locked in Customer Picker):** `sparkles` (AI/Magic only), `star` (Ext./Int. Ratings only)

### 8.1 System Icon Matrix (72 Core Icons)

| Group | Icons (`lucide:<id>`) |
|---|---|
| Navigation | `users` · `square-kanban` · `inbox` · `workflow` · `mail` · `check-square` · `calendar` · `activity` · `settings` · `shield-check` · `menu` · `log-out` |
| Toolbar & Sort | `search` · `filter` · `clock` · `zap` · `layers` · `calendar-clock` · `dices` · `brush-cleaning` · `list` · `layout-grid` · `refresh-cw` · `plus` |
| Actions & Stream | `send` · `reply` · `reply-all` · `forward` · `archive` · `trash-2` · `pencil` · `save` · `check` · `x` · `alarm-clock` · `redo-dot` |
| Contacts & CTAs | `building-2` · `map-pin` · `phone` · `linkedin` · `globe` · `external-link` · `sticky-note` · `user-plus` · `tag` · `tags` · `arrow-left` · `arrow-right` |
| Editor, Voice & Files | `mic` · `mic-off` · `play` · `pause` · `square` · `paperclip` · `upload` · `download` · `file-text` · `bold` · `italic` · `link-2` |
| Status, Admin & Auth | `loader-2` · `circle-check` · `triangle-alert` · `circle-alert` · `info` · `lock` · `unlock` · `eye` · `eye-off` · `log-in` · `sliders-horizontal` · `chevron-down` |

### 8.2 Customer Icon Picker (`OPENMOJI_CATALOG` — 47 Icons)

| Category | Count | Icons (`lucide:<id>`) |
|---|---|---|
| `pipeline` | 8 | `hourglass` · `dices` · `target` · `send` · `rocket` · `flag` · `check-circle-2` · `x-circle` |
| `deals` | 10 | `phone` · `calendar` · `mail` · `message-square` · `bar-chart-3` · `file-text` · `scroll-text` · `search` · `pen-line` · `coins` |
| `energy` | 10 | `flame` · `biceps-flexed` · `sprout` · `thumbs-down` · `ice-cream-cone` · `bike` · `dumbbell` · `zap` · `lightbulb` · `star` |
| `contacts` | 19 | `handshake` · `feather` · `user` · `users` · `briefcase` · `building-2` · `landmark` · `home` · `award` · `crown` · `tag` · `heart` · `shield-check` · `globe` · `compass` · `graduation-cap` · `bot` · `palette` · `ticket` |

---

## 9. Keyboard & Shortcut Contract (`Alt / AltGr`)

| Shortcut | Scope | Action |
|---|---|---|
| `Tab` | Navigation | Submenü zyklisch wechseln |
| `Alt / AltGr + Tab` | Navigation | Hauptmenü zyklisch wechseln |
| `Alt / AltGr + ← / →` | 2D-Grid / Horizontal | Investor-Cards (Aktivitäten), Kalender-Tage, Pipeline-Stages, Grid-Spalten |
| `Alt / AltGr + ↑ / ↓` | 2D-Grid / Vertikal | Kontakte, Aktivitäten-Listen (Mails, Aufgaben, Termine, Stream), Pipeline-Cards |
| `Alt / AltGr + Enter` | Kontext | Primäre Klick-Aktion auf selektiertem Element (Popup öffnen / schließen) |
| `Alt / AltGr + M` | Global | Neue Nachricht (`Message`) — von überall |
| `Alt / AltGr + T` | Global | Neue Aufgabe (`Task`-Popup) — von überall |
| `Alt / AltGr + C` | Global | Neuer Termin (`Calendar`-Popup) — von überall |
| `Alt / AltGr + F` | Global | Suchfeld fokussieren (`Finder`) |
| `Alt / AltGr + E` | Kontext | Bearbeiten (`Edit`) |
| `Alt / AltGr + S` | Kontext | Speichern (`Save`) |
| `Alt / AltGr + N` | Kontext | Neues Element passend zum aktuellen Kontext (`New`) |
| `Esc` | Global | Immer Abbrechen / Schließen |
