import { useState } from "react";
import * as LucideIcons from "lucide-react";
import {
  AlarmClock,
  ArrowDownAZ,
  ArrowUpDown,
  Building2,
  Calendar,
  Check,
  CheckSquare,
  Clock,
  ExternalLink,
  Eye,
  FolderPlus,
  Globe,
  Hourglass,
  LayoutGrid,
  Linkedin,
  List,
  Mail,
  Mic,
  Pencil,
  Phone,
  Plus,
  Search,
  Send,
  Sparkles,
  StickyNote,
  Trash2,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  KVEST_ACCENTS,
  KVEST_ACTIVITY_COLORS,
  KVEST_APP_ICON_COUNT,
  KVEST_BRAND_COLORS,
  KVEST_LAYOUT,
  KVEST_PICKER_ICONS,
  KVEST_RADII,
  KVEST_RESERVED_ICONS,
  KVEST_SHORTCUTS,
  KVEST_SURFACES,
  KVEST_SYSTEM_ICONS,
  KVEST_TAGGING_COLORS,
  KVEST_TYPOGRAPHY,
  KvestActionButton,
  KvestClearFiltersButton,
  KvestDifficulty,
  KvestEmblem,
  KvestExtRating,
  KvestFlowConnector,
  KvestIntRating,
  KvestLogo,
  KvestMobileCardShell,
  KvestMobileHeader,
  KvestMobileNavGrid,
  KvestMossHeader,
  KvestPageHeading,
  KvestRandomButton,
  KvestRoleBadge,
  KvestSandHatchButton,
  KvestSandShell,
  KvestSortButton,
  KvestStageStepper,
  KvestStatusPill,
  KvestStreamCard,
  KvestToolbar,
  type KvestEmblemVariant,
  type KvestLogoVariant,
  type KvestSortState,
} from "@kvest/design-system";

function kebabToPascal(id: string): string {
  return id
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function DynamicLucide({ id, className = "h-4 w-4" }: { id: string; className?: string }) {
  const iconName = kebabToPascal(id);
  const Icon = (LucideIcons as unknown as Record<string, LucideIcon | undefined>)[iconName];
  if (!Icon) return <span className="text-[10px] opacity-50">?</span>;
  return <Icon className={className} />;
}

const SECTIONS = [
  { id: "brand", label: "§1 Brand & Logos" },
  { id: "tokens", label: "§2 Surfaces, Hatch & 28 Farben" },
  { id: "typography", label: "§3 Typo, Radii & Layout" },
  { id: "icons", label: "§4 Icons & 1–5 Skalen" },
  { id: "controls", label: "§5 Controls & Toolbar" },
  { id: "desktop", label: "§6 Desktop Specimens" },
  { id: "mobile", label: "§7 Mobile (390px)" },
  { id: "shortcuts", label: "§9 Shortcuts (Alt/AltGr)" },
] as const;

const EMBLEM_VARIANTS: KvestEmblemVariant[] = [
  "shell",
  "teal",
  "moss",
  "olive",
  "sand",
  "white",
  "tr-white",
  "tr-teal",
  "tr-olive",
];

const LOGO_VARIANTS: { variant: KvestLogoVariant; bg: string; label: string }[] = [
  { variant: "white", bg: "#062223", label: "white (Dark Surfaces)" },
  { variant: "teal", bg: "#EDE8E1", label: "teal (Sand Surfaces)" },
  { variant: "olive", bg: "#F7F4EA", label: "olive (Light / Signatures)" },
];

const STAGES = [
  { label: "In Pipeline", count: 5 },
  { label: "Deck Sent", count: 6 },
  { label: "1st Call", count: 5 },
  { label: "FP Sent", count: 4 },
];

function SectionHeader({ id, code, title, subtitle }: { id: string; code: string; title: string; subtitle: string }) {
  return (
    <div id={id} className="scroll-mt-20 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2.5">
      <div className="flex items-baseline gap-2.5">
        <span className="rounded-[6px] border border-[#00D492]/40 bg-[#00D492]/12 px-2 py-0.5 font-mono text-xs font-bold text-[#00D492]">
          {code}
        </span>
        <h2 className="text-[20px] font-bold tracking-tight text-white">{title}</h2>
      </div>
      <span className="text-xs text-[#93A8A2]">{subtitle}</span>
    </div>
  );
}

export function App() {
  const [sortMail, setSortMail] = useState<KvestSortState>("desc");
  const [sortTime, setSortTime] = useState<KvestSortState>("asc");
  const [sortZap, setSortZap] = useState<KvestSortState>("inactive");
  const [randomActive, setRandomActive] = useState(false);
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");
  const [intRating, setIntRating] = useState(4);
  const [difficulty, setDifficulty] = useState(2);
  const [stageIdx, setStageIdx] = useState(0);
  const [mobileNav, setMobileNav] = useState("contacts");
  const [composerMode, setComposerMode] = useState<"mail" | "note">("mail");

  const cycle = (s: KvestSortState): KvestSortState =>
    s === "inactive" ? "desc" : s === "desc" ? "asc" : "inactive";

  return (
    <div className="min-h-screen bg-[#041D1E] text-[#F8F8F8]">
      {/* Sticky Top Anchor Bar */}
      <header className="sticky top-0 z-30 border-b border-[#1E5450] bg-[#062223]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[52px] max-w-[1480px] items-center justify-between gap-4 px-5">
          <div className="flex items-center gap-4">
            <KvestLogo variant="white" size="sm" />
            <span className="hidden text-xs font-semibold uppercase tracking-[0.1em] text-[#00D492] md:inline">
              Design System Contract v4.1
            </span>
          </div>
          <nav className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none]">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="whitespace-nowrap rounded-[6px] px-2.5 py-1 text-xs font-medium text-[#93A8A2] transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </nav>
          <KvestStatusPill tone="mint" className="hidden shrink-0 lg:inline-flex">
            Shift+D · designmode
          </KvestStatusPill>
        </div>
      </header>

      <main className="mx-auto max-w-[1480px] space-y-12 px-5 py-7">
        {/* Hero Heading */}
        <KvestPageHeading
          eyebrow="@kvest/design-system · Canonical v4.1 Library"
          title="Kompletter Kvest Design System Katalog"
          summary="Alle Tokens, Surfaces, Hatching-Rezepte, Icons, Desktop- & Mobile-Specimens — direkt live editierbar mit Shift+D"
          badge={<KvestStatusPill tone="amber">{KVEST_APP_ICON_COUNT} Lucide Icons</KvestStatusPill>}
        />

        {/* ==================== §1 BRAND & IDENTITY ==================== */}
        <section className="space-y-4">
          <SectionHeader
            id="brand"
            code="§1"
            title="Brand & Identity"
            subtitle="3 Wordmarks · 9 Emblems (512×512, rounded-[22%]) · Brand-Palette"
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {LOGO_VARIANTS.map((item) => (
              <div
                key={item.variant}
                className="flex flex-col justify-between gap-4 rounded-[12px] border border-white/10 p-5"
                style={{ backgroundColor: item.bg }}
              >
                <div className="flex flex-wrap items-center gap-4">
                  <KvestLogo variant={item.variant} size="lg" />
                  <KvestLogo variant={item.variant} size="md" />
                  <KvestLogo variant={item.variant} size="sm" />
                </div>
                <span
                  className="text-xs font-semibold"
                  style={{ color: item.variant === "white" ? "#93A8A2" : "#5A514C" }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
            {EMBLEM_VARIANTS.map((variant) => (
              <div
                key={variant}
                className="flex flex-col items-center gap-2 rounded-[10px] border border-white/10 bg-[#0D3435] p-3"
              >
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-[10px]"
                  style={{
                    backgroundColor:
                      variant === "tr-teal" || variant === "tr-olive" ? "#EDE8E1" : "#041D1E",
                  }}
                >
                  <KvestEmblem variant={variant} size={48} />
                </div>
                <span className="font-mono text-[11px] text-[#93A8A2]">{variant}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {Object.entries(KVEST_BRAND_COLORS).map(([name, hex]) => (
              <div key={name} className="flex items-center gap-2.5 rounded-[8px] border border-white/10 bg-[#0D3435] p-2.5">
                <span className="h-8 w-8 shrink-0 rounded-[6px] border border-white/15" style={{ backgroundColor: hex }} />
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-white">{name}</div>
                  <div className="font-mono text-[11px] text-[#93A8A2]">{hex}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== §2 SURFACES, HATCHING & COLORS ==================== */}
        <section className="space-y-5">
          <SectionHeader
            id="tokens"
            code="§2"
            title="Surfaces, Hatching & Farbsystem"
            subtitle="Dark & Sand Surfaces · -45° Micro-Hatching · 4-Farb-Aktivität · 28 Tagging-Farben (7×4)"
          />

          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#00D492]">2.1 Surfaces &amp; Accents</h3>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
              {Object.entries({ ...KVEST_SURFACES, ...KVEST_ACCENTS }).map(([name, hex]) => (
                <div key={name} className="rounded-[8px] border border-white/10 bg-[#0D3435] p-2">
                  <div className="h-9 w-full rounded-[5px] border border-white/15" style={{ backgroundColor: hex }} />
                  <div className="mt-1.5 truncate text-xs font-semibold text-white">{name}</div>
                  <div className="font-mono text-[11px] text-[#93A8A2]">{hex}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <KvestSandShell
              hatched
              header={<KvestMossHeader title="2.2 Hatching Recipes (-45° Center Column Only)" count={6} />}
            >
              <p className="mb-3 text-xs text-[#5A514C]">
                Top-Header &amp; Composer-Leisten bleiben immer 100 % solid — Hatching nur für Center-Column-Buttons &amp; Sand-Hintergrund.
              </p>
              <div className="flex flex-wrap gap-2">
                <KvestSandHatchButton tone="blue" icon={<Mail className="h-3.5 w-3.5" />}>Mail (blue)</KvestSandHatchButton>
                <KvestSandHatchButton tone="green" icon={<Calendar className="h-3.5 w-3.5" />}>+ Termin (green)</KvestSandHatchButton>
                <KvestSandHatchButton tone="amber" icon={<CheckSquare className="h-3.5 w-3.5" />}>+ Aufgabe (amber)</KvestSandHatchButton>
                <KvestSandHatchButton tone="violet" icon={<StickyNote className="h-3.5 w-3.5" />}>Notiz (violet)</KvestSandHatchButton>
                <KvestSandHatchButton tone="rose" icon={<Trash2 className="h-3.5 w-3.5" />}>Löschen (rose)</KvestSandHatchButton>
                <KvestSandHatchButton tone="orange" icon={<AlarmClock className="h-3.5 w-3.5" />}>Snooze (orange)</KvestSandHatchButton>
              </div>
            </KvestSandShell>

            <div className="rounded-[12px] border border-white/10 bg-[#0D3435] p-4 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#00D492]">
                2.3 4-Color Activity Logic
              </h3>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {Object.entries(KVEST_ACTIVITY_COLORS).map(([k, val]) => (
                  <div key={k} className="flex items-center gap-2 rounded-[8px] border border-white/10 bg-[#062223] p-2.5">
                    <span className="h-5 w-5 shrink-0 rounded-full border border-white/30" style={{ backgroundColor: val }} />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-white">{k}</div>
                      <div className="truncate font-mono text-[10px] text-[#93A8A2]">{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[12px] border border-white/10 bg-[#0D3435] p-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#00D492]">
              2.4 Tagging Palette (28 Farben · 7×4 Grid)
            </h3>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
              {KVEST_TAGGING_COLORS.map((hex, idx) => (
                <div key={hex} className="flex items-center gap-2 rounded-[6px] border border-white/10 bg-[#041D1E] p-1.5">
                  <span className="h-6 w-6 shrink-0 rounded-[4px] border border-white/15" style={{ backgroundColor: hex }} />
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-semibold text-white">#{idx + 1}</div>
                    <div className="font-mono text-[10px] text-[#93A8A2]">{hex}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== §3 TYPOGRAPHY, RADII & LAYOUT ==================== */}
        <section className="space-y-4">
          <SectionHeader
            id="typography"
            code="§3"
            title="Typografie, Radii & Layout-Konstanten"
            subtitle="Inter + Geist · 4 kanonische Radii · feste Cockpit- & Header-Maße"
          />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="rounded-[12px] border border-white/10 bg-[#0D3435] p-4 space-y-3 lg:col-span-2">
              <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[#00D492]">3.1 Typography Scale</div>
              <div className="space-y-2.5 divide-y divide-white/10">
                <div className="flex items-baseline justify-between gap-4 pt-1">
                  <span className="text-[29px] font-bold leading-[1.15] tracking-tight text-white">H1 Page Title</span>
                  <span className="font-mono text-xs text-[#93A8A2]">Inter 700 · {KVEST_TYPOGRAPHY.scalePx.h1}px</span>
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-2.5">
                  <span className="text-[15px] font-semibold tracking-[0.01em] text-white">Moss Header / Table thead</span>
                  <span className="font-mono text-xs text-[#93A8A2]">Inter 600 · {KVEST_TYPOGRAPHY.scalePx.mossHeader}px</span>
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-2.5">
                  <span className="text-[15.5px] leading-[26px] text-[#EDE8E1]">Longform Reader (Background, Evaluation, Notes)</span>
                  <span className="font-mono text-xs text-[#93A8A2]">Inter 400 · {KVEST_TYPOGRAPHY.scalePx.longform}px / 26px</span>
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-2.5">
                  <span className="text-[15px] text-[#B8C0C6]">Body / Organisation / Standard Copy</span>
                  <span className="font-mono text-xs text-[#93A8A2]">Inter 400 · {KVEST_TYPOGRAPHY.scalePx.body}px</span>
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-2.5">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#00D492]">EYEBROW &amp; SECTION LABEL</span>
                  <span className="font-mono text-xs text-[#93A8A2]">Geist 600 · 12px–{KVEST_TYPOGRAPHY.scalePx.label}px</span>
                </div>
              </div>
            </div>

            <div className="rounded-[12px] border border-white/10 bg-[#0D3435] p-4 space-y-4">
              <div>
                <div className="mb-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#00D492]">3.2 4 Canonical Radii</div>
                <div className="grid grid-cols-2 gap-2.5">
                  {Object.entries(KVEST_RADII).map(([key, px]) => (
                    <div key={key} className="flex items-center gap-2.5 rounded-[8px] border border-white/10 bg-[#041D1E] p-2.5">
                      <span
                        className="h-8 w-8 shrink-0 border-2 border-[#00D492] bg-[#00D492]/15"
                        style={{ borderRadius: px }}
                      />
                      <div>
                        <div className="text-xs font-semibold text-white">{key}</div>
                        <div className="font-mono text-[11px] text-[#93A8A2]">{px}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#00D492]">3.3 Layout Constants</div>
                <div className="grid grid-cols-2 gap-1.5 text-xs">
                  {Object.entries(KVEST_LAYOUT).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between rounded bg-[#062223] px-2 py-1">
                      <span className="truncate text-[#93A8A2]">{k}</span>
                      <span className="font-mono font-semibold text-white">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== §4 ICONS & 3 GLOBAL 1-5 SCALES ==================== */}
        <section className="space-y-4">
          <SectionHeader
            id="icons"
            code="§4 & §8"
            title="Icons (Lucide Line · 2.2px) & 3 Globale 1–5 Skalen"
            subtitle="0 Unicode-Emojis · 47 Customer-Picker-Icons · 72 System-Icons · 2 Reservierte Icons"
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-[12px] border border-white/10 bg-[#0D3435] p-4 space-y-2">
              <div className="text-xs font-semibold text-[#FBBF24]">Ext. Rating (Amber Stars + Potential)</div>
              <div className="flex items-center gap-3">
                <KvestExtRating filled={3} potential={1} size={18} />
                <span className="font-mono text-xs text-[#93A8A2]">3 bestätigt + 1 Potenzial</span>
              </div>
            </div>
            <div className="rounded-[12px] border border-white/10 bg-[#0D3435] p-4 space-y-2">
              <div className="text-xs font-semibold text-[#00D492]">Int. Rating (Mint Stars · direkt klickbar)</div>
              <div className="flex items-center gap-3">
                <KvestIntRating value={intRating} onChange={setIntRating} size={18} />
                <span className="font-mono text-xs text-[#93A8A2]">{intRating}/5</span>
              </div>
            </div>
            <div className="rounded-[12px] border border-white/10 bg-[#0D3435] p-4 space-y-2">
              <div className="text-xs font-semibold text-[#A78BFA]">Difficulty (Violet Shields · direkt klickbar)</div>
              <div className="flex items-center gap-3">
                <KvestDifficulty value={difficulty} onChange={setDifficulty} size={18} />
                <span className="font-mono text-xs text-[#93A8A2]">{difficulty}/5</span>
              </div>
            </div>
          </div>

          <div className="rounded-[12px] border border-white/10 bg-[#0D3435] p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#00D492]">
                Customer Icon Picker ({KVEST_PICKER_ICONS.length} Icons · Lucide Line 2.2px)
              </h3>
              <div className="flex items-center gap-2 text-xs text-[#93A8A2]">
                <span>Reserviert:</span>
                {Object.entries(KVEST_RESERVED_ICONS).map(([id, desc]) => (
                  <span key={id} className="inline-flex items-center gap-1 rounded border border-[#FBBF24]/40 bg-[#FBBF24]/10 px-2 py-0.5 text-[#FDE68A]">
                    <DynamicLucide id={id} className="h-3.5 w-3.5" /> {id} ({desc})
                  </span>
                ))}
              </div>
            </div>
            {(["pipeline", "deals", "energy", "contacts"] as const).map((cat) => (
              <div key={cat} className="space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#93A8A2]">{cat}</div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
                  {KVEST_PICKER_ICONS.filter((ic) => ic.category === cat).map((ic) => (
                    <div key={ic.id} className="flex items-center gap-2 rounded-[6px] border border-white/10 bg-[#062223] px-2.5 py-2">
                      <DynamicLucide id={ic.id} className="h-4 w-4 shrink-0 text-[#00D492]" />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-medium text-white">{ic.label}</div>
                        <div className="truncate font-mono text-[10px] text-[#93A8A2]">{ic.id}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[12px] border border-white/10 bg-[#0D3435] p-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#00D492]">
              System Icon Matrix (72 Core Icons)
            </h3>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {Object.entries(KVEST_SYSTEM_ICONS).map(([group, list]) => (
                <div key={group} className="rounded-[8px] border border-white/10 bg-[#062223] p-3">
                  <div className="mb-2 text-xs font-semibold text-white">{group}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {list.map((iconId) => (
                      <span
                        key={iconId}
                        title={iconId}
                        className="inline-flex items-center gap-1 rounded border border-white/10 bg-[#0D3435] px-2 py-1 text-[11px] text-[#D5E1DD]"
                      >
                        <DynamicLucide id={iconId} className="h-3.5 w-3.5 text-[#00D492]" />
                        <span>{iconId}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== §5 CONTROLS & TOOLBAR ORDER ==================== */}
        <section className="space-y-4">
          <SectionHeader
            id="controls"
            code="§5"
            title="Controls, 3-State Inverted Sort Buttons & Toolbar Order"
            subtitle="[Primary CTA] → [Search] → [Filters…] → [Sort / Random] → [Filter löschen rechtsaußen]"
          />

          <div className="rounded-[12px] border border-white/10 bg-[#0D3435] p-4 space-y-4">
            <KvestToolbar
              left={
                <>
                  <KvestActionButton variant="cta" icon={<Plus className="h-4 w-4" />} label="Neu" />
                  <KvestActionButton variant="turquoise" icon={<Send className="h-4 w-4" />} label="Turquoise" />
                  <KvestActionButton variant="ghost" label="Ghost" />
                  <KvestActionButton variant="danger" icon={<Trash2 className="h-4 w-4" />} label="Danger" />
                  <button
                    type="button"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] bg-orange-400/80 text-white hover:bg-orange-500/90"
                    title="Magic (AI)"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                  </button>
                </>
              }
              right={
                <>
                  <div className="inline-flex h-9 items-center rounded-[6px] border border-white/10 p-0.5">
                    <button
                      type="button"
                      onClick={() => setViewMode("table")}
                      className={`inline-flex h-[30px] w-[30px] items-center justify-center rounded-[5px] ${viewMode === "table" ? "bg-[#00D492] text-[#001A1B]" : "text-[#93A8A2]"}`}
                    >
                      <List className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("cards")}
                      className={`inline-flex h-[30px] w-[30px] items-center justify-center rounded-[5px] ${viewMode === "cards" ? "bg-[#00D492] text-[#001A1B]" : "text-[#93A8A2]"}`}
                    >
                      <LayoutGrid className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <KvestSortButton state={sortMail} onClick={() => setSortMail(cycle)} icon={<Mail className="h-4 w-4" />} title="Sort 1st Click (desc Mint)" />
                  <KvestSortButton state={sortTime} onClick={() => setSortTime(cycle)} icon={<Clock className="h-4 w-4" />} title="Sort 2nd Click (asc Invert)" />
                  <KvestSortButton state={sortZap} onClick={() => setSortZap(cycle)} icon={<Zap className="h-4 w-4" />} title="Sort Inactive" />
                  <KvestRandomButton active={randomActive} onClick={() => setRandomActive((v) => !v)} />
                  <KvestClearFiltersButton
                    active={randomActive || sortMail !== "inactive" || sortTime !== "inactive"}
                    onClick={() => {
                      setRandomActive(false);
                      setSortMail("inactive");
                      setSortTime("inactive");
                      setSortZap("inactive");
                    }}
                  />
                </>
              }
            />

            <div className="flex flex-wrap items-center gap-2">
              <KvestRoleBadge label="Business Angel" color="#EAB308" />
              <KvestRoleBadge label="Venture Capital" color="#38BDF8" />
              <KvestRoleBadge label="Family Office" color="#34D399" />
              <KvestRoleBadge label="Investment Organization" color="#818CF8" />
              <KvestRoleBadge label="Org Manager" color="#A78BFA" />
              <KvestStatusPill tone="mint">Aktiv</KvestStatusPill>
              <KvestStatusPill tone="amber">QA</KvestStatusPill>
              <KvestStatusPill tone="orange">Follow-up</KvestStatusPill>
              <KvestStatusPill tone="danger">Überfällig</KvestStatusPill>
              <KvestStatusPill tone="neutral">Not in Pipeline</KvestStatusPill>
            </div>
          </div>
        </section>

        {/* ==================== §6 DESKTOP SPECIMENS ==================== */}
        <section className="space-y-6">
          <SectionHeader
            id="desktop"
            code="§6"
            title="Desktop Specimens (Kontakte, Pipeline, Stream & Admin)"
            subtitle="Aktuelle Produkt-Specimens inkl. 260px Pipeline-Cards, 13&quot;-Kontakte-Leiste, Stream-Cockpit & Admin"
          />

          {/* D19 + D20 Contacts Table & Profile Card */}
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_290px]">
            <div className="rounded-[12px] border border-white/10 bg-[#042425] p-4 space-y-3 overflow-x-auto">
              <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[#00D492]">
                D20 · Kontakte Tabelle (Kompakte Stage · Kein Leerraum Typ → Land · Lucide Icons)
              </div>
              <table className="w-full min-w-[780px] border-separate border-spacing-y-2 text-sm">
                <thead>
                  <tr className="bg-[#153A2F] text-left text-[13px] font-semibold text-white">
                    <th className="w-8 py-2.5 pl-3 pr-2"><Check className="h-3.5 w-3.5 text-[#D66313]" /></th>
                    <th className="w-[164px] px-2 py-2.5">Stage <ArrowUpDown className="inline h-3 w-3 opacity-60" /></th>
                    <th className="w-8 px-1.5 py-2.5 text-center text-[#D66313]"><ExternalLink className="inline h-3.5 w-3.5" /></th>
                    <th className="px-3 py-2.5">Name</th>
                    <th className="px-3 py-2.5">Organisation</th>
                    <th className="w-[138px] px-2.5 py-2.5">Typ</th>
                    <th className="w-[132px] px-2.5 py-2.5">Land</th>
                    <th className="w-[116px] px-2 py-2.5">Ext. Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "Abdullah Orkun Kaya", org: "BlueCap Strategic Sol...", type: "Business Angel", col: "#EAB308", country: "Deutschland", stars: 3 },
                    { name: "Abhinav Sinha", org: "FIL Capital Advisors", type: "Venture Capital", col: "#38BDF8", country: "Großbritannien", stars: 4 },
                  ].map((r) => (
                    <tr key={r.name}>
                      <td className="rounded-l-[8px] border-y border-l border-white/10 bg-[#0D3435] py-3 pl-3 pr-2" style={{ boxShadow: `inset 4px 0 0 ${r.col}` }}>
                        <span className="inline-block h-4 w-4 rounded border border-white/30" />
                      </td>
                      <td className="border-y border-white/10 bg-[#0D3435] px-2 py-3">
                        <span className="inline-flex h-8 w-[154px] items-center gap-1.5 rounded-[6px] border border-[#93A8A2]/60 px-2 text-[13px] font-semibold text-[#C8D5D1]">
                          <Hourglass className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                          <span className="truncate">Not in Pipeline</span>
                        </span>
                      </td>
                      <td className="border-y border-white/10 bg-[#0D3435] px-1.5 py-3 text-center text-[#D66313]">
                        <ExternalLink className="inline h-4 w-4" />
                      </td>
                      <td className="border-y border-white/10 bg-[#0D3435] px-3 py-3 text-[15px] font-semibold text-white">{r.name}</td>
                      <td className="border-y border-white/10 bg-[#0D3435] px-3 py-3 text-[15px] text-[#B8C0C6]">{r.org}</td>
                      <td className="border-y border-white/10 bg-[#0D3435] px-2.5 py-3">
                        <span className="inline-flex h-[24px] items-center rounded-[6px] border px-2 text-xs font-semibold" style={{ borderColor: r.col, color: r.col }}>
                          {r.type}
                        </span>
                      </td>
                      <td className="border-y border-white/10 bg-[#0D3435] px-2.5 py-3 text-[15px] text-[#B8C0C6]">{r.country}</td>
                      <td className="rounded-r-[8px] border-y border-r border-white/10 bg-[#0D3435] px-2 py-3">
                        <KvestExtRating filled={r.stars} size={13} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* D19 Desktop InvestorCard */}
            <div className="flex h-full flex-col justify-between rounded-[12px] border border-white/10 border-l-4 bg-[#0D3435] p-4" style={{ borderLeftColor: "#EAB308" }}>
              <div>
                <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#00D492]">D19 · InvestorCard</div>
                <h3 className="truncate text-base font-semibold text-white">Anna Schneider</h3>
                <p className="mt-0.5 truncate text-sm text-[#B8C0C6]">Angel GmbH</p>
                <p className="mt-2 text-sm text-[#B8CBC6]">Deutschland, DACH</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <KvestRoleBadge label="Business Angel" color="#EAB308" />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <KvestExtRating filled={4} size={14} />
                <div className="flex items-center gap-1.5 text-[#E67E5A]">
                  <Mail className="h-4 w-4" />
                  <Phone className="h-4 w-4" />
                  <Linkedin className="h-4 w-4" />
                  <Globe className="h-4 w-4" />
                </div>
              </div>
            </div>
          </div>

          {/* D21 Pipeline 260px Compact Cards */}
          <div className="rounded-[12px] border border-white/10 bg-[#042425] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#00D492]">
                D21 · PipelineBoard (260px Spalten · 138px einheitliche Cards · Position in Zeile 2 · 2 Role Tags)
              </span>
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#FBBF24]/50 bg-[#FBBF24]/15 text-[#FBBF24]"><Eye className="h-3.5 w-3.5" /></span>
                <span className="inline-flex h-8 w-[170px] items-center gap-1.5 rounded-[6px] border border-white/10 bg-[#0F3B3B] px-2.5 text-xs text-white">
                  <ArrowDownAZ className="h-3.5 w-3.5 shrink-0" /> Name A–Z
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3.5">
              {[
                { name: "Johanna Wiesner", sub: "Business Angel, Ex-Procurement Director", tags: [{ l: "Business Angel", c: "#EAB308" }], country: "Österreich", stars: 3, qa: false },
                { name: "Lichtung Capital", sub: "", tags: [{ l: "Venture Capital", c: "#38BDF8" }], country: "Deutschland", stars: 2, qa: true },
                { name: "Aylin Demir", sub: "Peak Ventures", tags: [{ l: "Business Angel", c: "#EAB308" }, { l: "Org Manager", c: "#A78BFA" }], country: "Deutschland", stars: 4, qa: false },
                { name: "Brückenwerk Beteiligungen", sub: "", tags: [{ l: "Investment Organization", c: "#818CF8" }, { l: "Venture Capital", c: "#38BDF8" }], country: "Deutschland", stars: 3, qa: false },
              ].map((card) => (
                <div
                  key={card.name}
                  className="relative flex h-[138px] w-[240px] flex-col justify-between overflow-hidden rounded-[12px] border border-white/12 bg-[#0D3435] p-3 pl-4"
                >
                  <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1" style={{ backgroundColor: card.tags[0].c }} />
                  <div className="min-w-0 leading-tight">
                    <div className="truncate text-[15px] font-semibold leading-[19px] text-white">{card.name}</div>
                    <div className="mt-0.5 h-[16px] truncate text-[12px] leading-[16px] text-[#93A8A2]">{card.sub || "\u00A0"}</div>
                    <div className="mt-2 flex h-[48px] flex-wrap content-start items-start gap-1 overflow-hidden">
                      {card.tags.map((t) => (
                        <span
                          key={t.l}
                          className="inline-flex h-[22px] max-w-full items-center truncate rounded-[6px] border px-2 text-[11px] font-semibold leading-none"
                          style={{ borderColor: t.c, color: t.c }}
                        >
                          {t.l}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-1.5 border-t border-white/10 pt-2 text-[12px] leading-none text-[#93A8A2]">
                    <span className="truncate">{card.country}</span>
                    <span className="flex shrink-0 items-center gap-1">
                      <KvestExtRating filled={card.stars} size={13} />
                      {card.qa ? <KvestStatusPill tone="amber" className="px-1 py-0 text-[10px]">QA</KvestStatusPill> : null}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* D09-D12 Stream Cockpit + D18 DealContextRail */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_336px]">
            <KvestSandShell
              hatched
              header={
                <KvestMossHeader
                  title="D09–D12 · Aktivitäten Stream Cockpit"
                  count={3}
                  right={
                    <div className="flex items-center gap-1.5">
                      <KvestSandHatchButton tone="green" icon={<Calendar className="h-3.5 w-3.5" />}>+ Termin</KvestSandHatchButton>
                      <KvestSandHatchButton tone="amber" icon={<CheckSquare className="h-3.5 w-3.5" />}>+ Aufgabe</KvestSandHatchButton>
                    </div>
                  }
                />
              }
              bodyClassName="space-y-0"
            >
              <KvestStreamCard
                type="mail"
                title="Re: Term Sheet Veltrix Ops – Redlines"
                meta="Jonas Weidner · Lindenhain Capital · vor 2 Std."
                actions={<KvestSandHatchButton tone="blue" icon={<Send className="h-3 w-3" />}>Antworten</KvestSandHatchButton>}
              >
                Wir haben die Bewertung und ESOP-Punkte geprüft und freuen uns auf den Call am Donnerstag.
              </KvestStreamCard>
              <KvestFlowConnector fromType="mail" toType="task" label="Follow-up Aufgabe" />
              <KvestStreamCard
                type="task"
                title="Redlines mit Kanzlei abstimmen"
                meta="Fällig Morgen · 10:00 Uhr"
                actions={
                  <>
                    <KvestSandHatchButton tone="green" iconOnly icon={<Check className="h-3.5 w-3.5" />} title="Erledigt" />
                    <KvestSandHatchButton tone="amber" iconOnly icon={<Pencil className="h-3.5 w-3.5" />} title="Bearbeiten" />
                    <KvestSandHatchButton tone="rose" iconOnly icon={<Trash2 className="h-3.5 w-3.5" />} title="Löschen" />
                  </>
                }
              />
              <KvestFlowConnector fromType="task" toType="note" label="Interne Notiz" />
              <KvestStreamCard type="note" title="IC-Meeting Montag 10:00 bestätigt" meta="Intern · Lukas">
                Lead-Ticket €1,0 Mio. @ €10,5 Mio. Pre-Money.
              </KvestStreamCard>

              {/* Solid #F1EEE4 Direct Composer Bar */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[6px] border border-[#001A1B]/12 bg-[#F1EEE4] p-2.5">
                <div className="inline-flex rounded-[6px] border border-[#001A1B]/15 bg-white/70 p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setComposerMode("mail")}
                    className={`rounded-[5px] px-2.5 py-1 ${composerMode === "mail" ? "bg-[#153A2F] text-white" : "text-[#5A514C]"}`}
                  >
                    Nachricht
                  </button>
                  <button
                    type="button"
                    onClick={() => setComposerMode("note")}
                    className={`rounded-[5px] px-2.5 py-1 ${composerMode === "note" ? "bg-[#7C3AED] text-white" : "text-[#5A514C]"}`}
                  >
                    Notiz (intern)
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#001A1B]/15 bg-white text-[#231F1D]">
                    <Mic className="h-4 w-4" />
                  </button>
                  <KvestActionButton variant="cta" className="h-9" icon={<Send className="h-3.5 w-3.5" />} label={composerMode === "mail" ? "Senden" : "Notieren"} />
                </div>
              </div>
            </KvestSandShell>

            {/* D18 DealContextRail */}
            <aside className="flex flex-col justify-between rounded-[12px] border border-white/10 bg-[#103C3E] p-4 space-y-4">
              <div className="space-y-3">
                <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#00D492]">D18 · DealContextRail (336px)</div>
                <div className="rounded-[10px] border border-white/10 bg-[#0D3435] p-3">
                  <div className="font-semibold text-white">Lindenhain Capital</div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[#93A8A2]">
                    <Building2 className="h-3.5 w-3.5" /> Term Sheet · €1,0 Mio. Lead
                  </div>
                  <div className="mt-2.5 flex items-center gap-2">
                    <KvestRoleBadge label="Venture Capital" color="#38BDF8" />
                    <KvestExtRating filled={5} size={13} />
                  </div>
                </div>
                <div className="space-y-2 text-xs text-[#D5E1DD]">
                  <div className="font-semibold text-[#93A8A2]">Chronik</div>
                  <div className="rounded-[8px] border border-white/10 bg-[#062223] p-2.5">
                    Term Sheet erhalten · vor 2 Tagen
                  </div>
                  <div className="rounded-[8px] border border-white/10 bg-[#062223] p-2.5">
                    1st Call abgeschlossen · vor 9 Tagen
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <KvestActionButton variant="turquoise" className="flex-1 h-9 text-xs" icon={<Calendar className="h-3.5 w-3.5" />} label="+ Termin" />
                <KvestActionButton variant="turquoise" className="flex-1 h-9 text-xs" icon={<CheckSquare className="h-3.5 w-3.5" />} label="+ Aufgabe" />
              </div>
            </aside>
          </div>

          {/* D28 Admin Compact Top Row (without Stats Block) */}
          <div className="rounded-[12px] border border-white/10 bg-[#042425] p-4 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[#00D492]">
              D28 · Admin Projektverwaltung (ohne Stats-Block · Suche + Neu in Tab-Zeile)
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex flex-wrap items-center gap-1 rounded-[8px] border border-[#1E5450] bg-[#0D3435] p-1 text-sm">
                <span className="rounded-[6px] bg-[#00D492] px-3 py-1.5 font-semibold text-[#001A1B]">Kunden</span>
                <span className="px-3 py-1.5 text-[#93A8A2]">Pilot</span>
                <span className="px-3 py-1.5 text-[#93A8A2]">Interne Tests</span>
                <span className="px-3 py-1.5 text-[#93A8A2]">Beta-Tester</span>
                <span className="px-3 py-1.5 text-[#93A8A2]">Admins</span>
              </div>
              <div className="flex flex-1 items-center justify-end gap-2 min-w-[260px] max-w-lg">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#93A8A2]" />
                  <input
                    type="text"
                    readOnly
                    value=""
                    placeholder="Projekt, Beschreibung oder Account-E-Mail suchen…"
                    className="h-10 w-full rounded-[6px] border border-[#1E5450] bg-[#0D3435] pl-9 pr-3 text-sm text-white placeholder:text-[#93A8A2]/65"
                  />
                </div>
                <KvestActionButton variant="cta" icon={<FolderPlus className="h-4 w-4" />} label="Projekt hinzufügen" />
              </div>
            </div>
          </div>
        </section>

        {/* ==================== §7 MOBILE SPECIMENS (390px) ==================== */}
        <section className="space-y-4">
          <SectionHeader
            id="mobile"
            code="§7"
            title="Mobile Specimens (< 768px · 390px Frame)"
            subtitle="M01 KvestMobileHeader · M02 3-Col Nav · M04 MobileInvestorCard · M05 KvestStageStepper"
          />

          <div className="mx-auto w-full max-w-[390px] overflow-hidden rounded-[16px] border border-[#1E5450] bg-[#041D1E] shadow-xl">
            <KvestMobileHeader
              logo={<KvestLogo variant="white" size="sm" />}
              context="Axibra"
              onOpenMenu={() => undefined}
            />
            <div className="space-y-3 p-3">
              <KvestMobileNavGrid
                items={[
                  { value: "contacts", label: "Kontakte" },
                  { value: "pipeline", label: "Pipeline" },
                  { value: "activities", label: "Aktivitäten" },
                ]}
                activeValue={mobileNav}
                onSelect={setMobileNav}
              />
              <KvestStageStepper
                label={STAGES[stageIdx].label}
                count={STAGES[stageIdx].count}
                index={stageIdx}
                total={STAGES.length}
                onPrev={() => setStageIdx((i) => (i - 1 + STAGES.length) % STAGES.length)}
                onNext={() => setStageIdx((i) => (i + 1) % STAGES.length)}
                onSelect={setStageIdx}
              />
              <KvestMobileCardShell accentColor="#EAB308">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate text-base font-semibold text-white">Johanna Wiesner</div>
                    <div className="truncate text-xs text-[#93A8A2]">Business Angel, Ex-Procurement Director</div>
                    <div className="mt-2 flex items-center gap-2">
                      <KvestExtRating filled={3} size={14} />
                      <KvestRoleBadge label="Business Angel" color="#EAB308" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#E67E5A]/40 bg-[#E67E5A]/15 text-[#E67E5A]">
                      <Mail className="h-5 w-5" />
                    </span>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#00D492]/40 bg-[#00D492]/15 text-[#00D492]">
                      <Phone className="h-5 w-5" />
                    </span>
                  </div>
                </div>
              </KvestMobileCardShell>
            </div>
          </div>
        </section>

        {/* ==================== §9 KEYBOARD SHORTCUTS ==================== */}
        <section className="space-y-4 pb-12">
          <SectionHeader
            id="shortcuts"
            code="§9"
            title="Keyboard & Shortcut Contract (2D Alt / AltGr)"
            subtitle="Kanonische Tastatur-Navigation aus src/shortcuts.ts"
          />

          <div className="overflow-x-auto rounded-[12px] border border-white/10 bg-[#0D3435]">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#153A2F] text-xs font-semibold uppercase tracking-[0.08em] text-white">
                  <th className="px-4 py-2.5">Shortcut</th>
                  <th className="px-4 py-2.5">Scope</th>
                  <th className="px-4 py-2.5">Aktion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {KVEST_SHORTCUTS.map((sc) => (
                  <tr key={`${sc.keys}-${sc.action}`}>
                    <td className="px-4 py-2.5">
                      <kbd className="rounded-[5px] border border-white/15 bg-[#062223] px-2 py-0.5 font-mono text-xs font-semibold text-[#00D492]">
                        {sc.keys}
                      </kbd>
                    </td>
                    <td className="px-4 py-2.5 text-xs font-semibold uppercase text-[#93A8A2]">{sc.scope}</td>
                    <td className="px-4 py-2.5 text-sm text-[#EDE8E1]">{sc.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
