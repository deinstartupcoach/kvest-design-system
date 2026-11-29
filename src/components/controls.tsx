import type { ButtonHTMLAttributes, ReactNode } from "react";
import { BrushCleaning, ChevronLeft, ChevronRight, Dices } from "lucide-react";
import { cn } from "../utils";

export type KvestActionVariant = "turquoise" | "cta" | "ghost" | "danger" | "outline";

const ACTION_VARIANT_CLASS: Record<KvestActionVariant, string> = {
  turquoise:
    "border border-[#00D492]/35 bg-[#082A2B] text-[#E8F3F1] hover:border-[#00D492]/70 hover:bg-[#153A2F] hover:text-white [&_svg]:text-[#00D492]",
  cta: "border border-[#D66313] bg-[#D66313] text-white hover:bg-[#BB540F]",
  outline:
    "border border-[#001A1B]/18 bg-[#001A1B]/[0.04] text-[#231F1D] hover:border-[#001A1B]/32 hover:bg-[#001A1B]/[0.10]",
  ghost:
    "border border-white/15 bg-white/[0.06] text-[#E8F2F0] hover:border-[#00D492]/50 hover:bg-white/[0.14] [&_svg]:text-[#00D492]",
  danger:
    "border border-[#F87171]/35 bg-[#F87171]/10 text-[#F87171] hover:border-[#F87171] hover:bg-[#F87171]/20 hover:text-white",
};

export function KvestActionButton({
  variant = "turquoise",
  icon,
  label,
  iconOnlyOnMobile = false,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: KvestActionVariant;
  icon?: ReactNode;
  label?: string;
  iconOnlyOnMobile?: boolean;
}) {
  return (
    <button
      type="button"
      title={props.title ?? label}
      aria-label={props["aria-label"] ?? label}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[6px] text-[14px] font-semibold shadow-none transition-colors disabled:pointer-events-none disabled:opacity-45",
        iconOnlyOnMobile ? "h-10 w-10 px-0 sm:h-10 sm:w-auto sm:px-3" : "h-10 px-3",
        ACTION_VARIANT_CLASS[variant],
        className,
      )}
      {...props}
    >
      {icon ? <span className="shrink-0">{icon}</span> : null}
      {label ? <span className={cn(iconOnlyOnMobile && "hidden sm:inline")}>{label}</span> : null}
    </button>
  );
}

export type KvestSandHatchTone = "blue" | "green" | "amber" | "violet" | "rose" | "orange";

const HATCH_TONE_CLASS: Record<KvestSandHatchTone, string> = {
  blue: "sand-hatch-blue border-[#3B82F6]/26 text-[#132F54] [&>svg]:text-[#2563EB] hover:border-[#3B82F6]/44",
  green: "sand-hatch-green border-[#16A34A]/25 text-[#123D24] [&>svg]:text-[#167A3D] hover:border-[#16A34A]/42",
  amber: "sand-hatch-amber border-[#B4760C]/28 text-[#4A3004] [&>svg]:text-[#A66808] hover:border-[#B4760C]/46",
  violet: "sand-hatch-violet border-[#7C3AED]/26 text-[#321C61] [&>svg]:text-[#6D28D9] hover:border-[#7C3AED]/44",
  rose: "sand-hatch-rose border-[#E11D48]/24 text-[#6B122B] [&>svg]:text-[#BE123C] hover:border-[#E11D48]/42",
  orange: "sand-hatch-orange border-[#D66313]/25 text-[#542506] [&>svg]:text-[#B84F0D] hover:border-[#D66313]/42",
};

export function KvestSandHatchButton({
  tone,
  icon,
  children,
  iconOnly = false,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  tone: KvestSandHatchTone;
  icon?: ReactNode;
  iconOnly?: boolean;
}) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-[6px] border text-xs font-semibold transition-all duration-150 disabled:pointer-events-none disabled:opacity-50",
        iconOnly ? "h-7 w-7 p-0" : "px-3 py-1.5",
        HATCH_TONE_CLASS[tone],
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}

export type KvestSortState = "inactive" | "desc" | "asc";

export function KvestSortButton({
  state,
  icon,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  state: KvestSortState;
  icon: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={state !== "inactive"}
      data-state={state}
      className={cn(
        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border transition-all",
        state === "desc"
          ? "border-[#00D492] bg-[#00D492] text-[#001A1B] shadow-[0_0_10px_rgba(0,212,146,0.28)]"
          : state === "asc"
            ? "border-2 border-[#00D492] bg-[#062223] text-[#00D492] shadow-[0_0_12px_rgba(0,212,146,0.38)]"
            : "border-white/10 bg-[#0D3435] text-[#93A8A2] hover:border-white/25 hover:text-white",
        className,
      )}
      {...props}
    >
      {icon}
    </button>
  );
}

export function KvestRandomButton({
  active,
  size = "desktop",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  active: boolean;
  size?: "desktop" | "mobile";
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      title={active ? "Zufallsreihenfolge deaktivieren" : "Zufällige Anordnung"}
      aria-label="Zufällige Anordnung"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-[6px] border transition-all focus-visible:outline-none",
        size === "mobile" ? "h-11 w-11 min-h-[44px] min-w-[44px]" : "h-10 w-10",
        active
          ? "border-[#00D492] bg-[#00D492] text-[#001A1B] shadow-[0_0_12px_rgba(0,212,146,0.35)]"
          : "border-white/10 bg-[#0D3435] text-[#93A8A2] hover:border-white/25 hover:text-white",
        className,
      )}
      {...props}
    >
      <Dices className={size === "mobile" ? "h-5 w-5" : "h-[18px] w-[18px]"} />
    </button>
  );
}

export function KvestClearFiltersButton({
  active,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  active: boolean;
}) {
  return (
    <button
      type="button"
      disabled={!active}
      title="Alle Filter löschen"
      aria-label="Alle Filter löschen"
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border transition-all focus-visible:outline-none disabled:pointer-events-none",
        active
          ? "border-[#D66313] bg-[#D66313] text-white hover:bg-[#BB540F]"
          : "border-[#00BA83]/28 bg-[#0F3530] text-[#5E9487]",
        className,
      )}
      {...props}
    >
      <BrushCleaning className="h-4 w-4" />
    </button>
  );
}

export function KvestStageStepper({
  label,
  count,
  icon,
  index,
  total,
  onPrev,
  onNext,
  onSelect,
  className,
}: {
  label: string;
  count?: number;
  icon?: ReactNode;
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onSelect?: (idx: number) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 rounded-[8px] border border-white/10 bg-[#082B2C] p-2",
        className,
      )}
    >
      <button
        type="button"
        onClick={onPrev}
        aria-label="Zurück"
        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-[#00D492] bg-[#00D492] text-[#062223] transition-colors hover:bg-[#19E3A4]"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <div className="min-w-0 flex-1 text-center">
        <div className="inline-flex max-w-full items-center justify-center gap-1.5 text-sm font-bold text-white">
          {icon}
          <span className="truncate">{label}</span>
          {count !== undefined ? (
            <span className="rounded-[6px] bg-white/10 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-[#D5E1DD]">
              {count}
            </span>
          ) : null}
        </div>
        {total > 1 ? (
          <div className="mt-1.5 flex items-center justify-center gap-1.5">
            {Array.from({ length: total }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Position ${idx + 1}`}
                onClick={() => onSelect?.(idx)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  idx === index ? "w-4 bg-[#00D492]" : "w-1.5 bg-white/25",
                )}
              />
            ))}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        onClick={onNext}
        aria-label="Weiter"
        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-[#00D492] bg-[#00D492] text-[#062223] transition-colors hover:bg-[#19E3A4]"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}

export function KvestRoleBadge({
  label,
  icon,
  color = "#00D492",
  className,
}: {
  label: string;
  icon?: ReactNode;
  color?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-[26px] items-center justify-center gap-1.5 whitespace-nowrap rounded-[6px] border px-2.5 text-xs font-semibold leading-none",
        className,
      )}
      style={{
        borderColor: `${color}70`,
        backgroundColor: `${color}1A`,
        color,
      }}
    >
      {icon}
      <span>{label}</span>
    </span>
  );
}

const PILL_TONES = {
  mint: "border-[#00D492]/50 bg-[#00D492]/15 text-[#00D492]",
  amber: "border-[#FBBF24]/45 bg-[#FBBF24]/12 text-[#FDE68A]",
  orange: "border-[#D66313]/50 bg-[#D66313]/15 text-[#FDBA74]",
  danger: "border-[#F87171]/45 bg-[#F87171]/12 text-[#FCA5A5]",
  neutral: "border-white/15 bg-white/[0.06] text-[#D5E1DD]",
} as const;

export function KvestStatusPill({
  children,
  tone = "mint",
  className,
}: {
  children: ReactNode;
  tone?: keyof typeof PILL_TONES;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-0.5 text-xs font-semibold tabular-nums",
        PILL_TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
