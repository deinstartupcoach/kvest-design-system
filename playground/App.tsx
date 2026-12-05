import { useState } from "react";
import { Calendar, CheckSquare, Mail, Plus, Send, StickyNote, Trash2 } from "lucide-react";
import {
  KVEST_ACCENTS,
  KVEST_SURFACES,
  KvestActionButton,
  KvestClearFiltersButton,
  KvestDifficulty,
  KvestExtRating,
  KvestIntRating,
  KvestMossHeader,
  KvestPageHeading,
  KvestRandomButton,
  KvestRoleBadge,
  KvestSandHatchButton,
  KvestSandShell,
  KvestSortButton,
  KvestStageStepper,
  KvestStatusPill,
  KvestToolbar,
  type KvestSortState,
} from "@kvest/design-system";

const STAGES = [
  { label: "In Pipeline", count: 5 },
  { label: "Deck Sent", count: 6 },
  { label: "1st Call", count: 5 },
  { label: "FP Sent", count: 4 },
];

export function App() {
  const [sortState, setSortState] = useState<KvestSortState>("desc");
  const [randomActive, setRandomActive] = useState(false);
  const [intRating, setIntRating] = useState(4);
  const [difficulty, setDifficulty] = useState(2);
  const [stageIdx, setStageIdx] = useState(0);

  const cycleSort = () =>
    setSortState((prev) => (prev === "inactive" ? "desc" : prev === "desc" ? "asc" : "inactive"));

  return (
    <div className="mx-auto max-w-[1360px] space-y-6 px-6 py-6">
      <KvestPageHeading
        eyebrow="Kvest Design System v4.1"
        title="Live Playground"
        summary="Shift+D öffnet designmode · Token-Scan & Responsive Frame aktiv"
        badge={<KvestStatusPill tone="mint">dev-only</KvestStatusPill>}
      />

      {/* Toolbar & Controls */}
      <section className="rounded-[12px] border border-white/10 bg-[#0D3435] p-4">
        <KvestToolbar
          left={
            <>
              <KvestActionButton variant="cta" icon={<Plus className="h-4 w-4" />} label="Neu" />
              <KvestActionButton variant="turquoise" icon={<Send className="h-4 w-4" />} label="Senden" />
              <KvestActionButton variant="ghost" label="Sekundär" />
              <KvestActionButton variant="danger" icon={<Trash2 className="h-4 w-4" />} label="Löschen" />
            </>
          }
          right={
            <>
              <KvestSortButton state={sortState} onClick={cycleSort} icon={<Mail className="h-4 w-4" />} />
              <KvestRandomButton active={randomActive} onClick={() => setRandomActive((v) => !v)} />
              <KvestClearFiltersButton active={randomActive || sortState !== "inactive"} onClick={() => { setRandomActive(false); setSortState("inactive"); }} />
            </>
          }
        />

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <KvestRoleBadge label="Business Angel" color="#EAB308" />
          <KvestRoleBadge label="Venture Capital" color="#38BDF8" />
          <KvestRoleBadge label="Family Office" color="#34D399" />
          <KvestRoleBadge label="Investment Organization" color="#818CF8" />
          <KvestStatusPill tone="amber">QA</KvestStatusPill>
          <KvestStatusPill tone="orange">Follow-up</KvestStatusPill>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-6 text-xs text-[#93A8A2]">
          <div className="flex items-center gap-2">
            <span>Ext. Rating:</span>
            <KvestExtRating filled={3} potential={1} size={15} />
          </div>
          <div className="flex items-center gap-2">
            <span>Int. Rating:</span>
            <KvestIntRating value={intRating} onChange={setIntRating} size={15} />
          </div>
          <div className="flex items-center gap-2">
            <span>Difficulty:</span>
            <KvestDifficulty value={difficulty} onChange={setDifficulty} size={15} />
          </div>
        </div>
      </section>

      {/* Pipeline Card (260px compact spec) & Stage Stepper */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-[12px] border border-white/10 bg-[#0D3435] p-4 space-y-3">
          <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[#00D492]">
            Pipeline Card (260px · 138px hoch · 2 Role Tags)
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { name: "Johanna Wiesner", sub: "Business Angel, Ex-Procurement Director", tags: [{ l: "Business Angel", c: "#EAB308" }], country: "Österreich", stars: 3 },
              { name: "Aylin Demir", sub: "Peak Ventures", tags: [{ l: "Business Angel", c: "#EAB308" }, { l: "Org Manager", c: "#A78BFA" }], country: "Deutschland", stars: 4 },
            ].map((card) => (
              <div
                key={card.name}
                className="relative flex h-[138px] w-[240px] flex-col justify-between overflow-hidden rounded-[12px] border border-white/12 bg-[#0D3435] p-3 pl-4"
              >
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1" style={{ backgroundColor: card.tags[0].c }} />
                <div className="min-w-0 leading-tight">
                  <div className="truncate text-[15px] font-semibold leading-[19px] text-white">{card.name}</div>
                  <div className="mt-0.5 h-[16px] truncate text-[12px] leading-[16px] text-[#93A8A2]">{card.sub}</div>
                  <div className="mt-2 flex h-[48px] flex-wrap content-start items-start gap-1 overflow-hidden">
                    {card.tags.map((t) => (
                      <span
                        key={t.l}
                        className="inline-flex h-[22px] items-center rounded-[6px] border px-2 text-[11px] font-semibold leading-none"
                        style={{ borderColor: t.c, color: t.c }}
                      >
                        {t.l}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-2 text-[12px] leading-none text-[#93A8A2]">
                  <span className="truncate">{card.country}</span>
                  <KvestExtRating filled={card.stars} size={13} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <KvestSandShell
          hatched
          header={<KvestMossHeader title="Sand Shell & Hatch Actions" count={4} />}
        >
          <div className="flex flex-wrap gap-2">
            <KvestSandHatchButton tone="blue" icon={<Mail className="h-3.5 w-3.5" />}>E-Mail</KvestSandHatchButton>
            <KvestSandHatchButton tone="green" icon={<Calendar className="h-3.5 w-3.5" />}>Termin</KvestSandHatchButton>
            <KvestSandHatchButton tone="amber" icon={<CheckSquare className="h-3.5 w-3.5" />}>Aufgabe</KvestSandHatchButton>
            <KvestSandHatchButton tone="violet" icon={<StickyNote className="h-3.5 w-3.5" />}>Notiz</KvestSandHatchButton>
          </div>
          <div className="mt-4">
            <KvestStageStepper
              label={STAGES[stageIdx].label}
              count={STAGES[stageIdx].count}
              index={stageIdx}
              total={STAGES.length}
              onPrev={() => setStageIdx((i) => (i - 1 + STAGES.length) % STAGES.length)}
              onNext={() => setStageIdx((i) => (i + 1) % STAGES.length)}
              onSelect={setStageIdx}
            />
          </div>
        </KvestSandShell>
      </section>

      {/* Surface & Accent Swatches */}
      <section className="rounded-[12px] border border-white/10 bg-[#0D3435] p-4">
        <div className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#00D492]">
          Tokens (Surfaces &amp; Accents)
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
          {Object.entries({ ...KVEST_SURFACES, ...KVEST_ACCENTS }).map(([name, hex]) => (
            <div key={name} className="rounded-[8px] border border-white/10 bg-[#041D1E] p-2">
              <div className="h-8 w-full rounded-[5px] border border-white/10" style={{ backgroundColor: hex }} />
              <div className="mt-1.5 truncate text-xs font-semibold text-white">{name}</div>
              <div className="font-mono text-[11px] text-[#93A8A2]">{hex}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
