import type { ReactNode } from "react";
import { cn } from "../utils";
import { KVEST_HATCHING } from "../tokens";

export function KvestPageHeading({
  eyebrow,
  title,
  summary,
  badge,
  right,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  summary?: ReactNode;
  badge?: ReactNode;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mt-0 mb-5 flex flex-wrap items-end justify-between gap-3", className)}>
      <div>
        {eyebrow ? (
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.12em] text-[#00D492]">{eyebrow}</p>
        ) : null}
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-['Inter',sans-serif] text-[29px] font-bold leading-[1.15] tracking-tight text-white">
            {title}
          </h1>
          {summary ? <span className="text-xs font-medium text-[#93A8A2]">{summary}</span> : null}
          {badge}
        </div>
      </div>
      {right ? <div className="flex items-center gap-2">{right}</div> : null}
    </div>
  );
}

export function KvestMossHeader({
  title,
  count,
  left,
  right,
  className,
}: {
  title?: ReactNode;
  count?: number | string;
  left?: ReactNode;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex min-h-[46px] flex-wrap items-center justify-between gap-2 border-b border-[#1E5450] bg-[#153A2F] px-3.5 py-2 font-['Inter',sans-serif] text-[15px] font-semibold tracking-[0.01em] text-white",
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        {left}
        {title ? <span className="truncate">{title}</span> : null}
        {count !== undefined ? (
          <span className="rounded-full bg-[#00D492]/15 px-2 py-0.5 text-xs font-semibold tabular-nums text-[#00D492]">
            {count}
          </span>
        ) : null}
      </div>
      {right ? <div className="flex items-center gap-1.5">{right}</div> : null}
    </div>
  );
}

export function KvestSandShell({
  header,
  hatched = false,
  children,
  className,
  bodyClassName,
}: {
  header?: ReactNode;
  hatched?: boolean;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-[6px] border border-[#1E5450] bg-[#EDE8E1] text-[#231F1D]",
        className,
      )}
    >
      {header}
      <div
        className={cn("p-2.5 sm:p-4", bodyClassName)}
        style={hatched ? { backgroundImage: KVEST_HATCHING.backgroundSand } : undefined}
      >
        {children}
      </div>
    </section>
  );
}

export function KvestToolbar({
  left,
  right,
  className,
}: {
  left?: ReactNode;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-3 flex flex-wrap items-center justify-between gap-2", className)}>
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">{left}</div>
      {right ? <div className="flex shrink-0 items-center gap-2">{right}</div> : null}
    </div>
  );
}

export function KvestCockpitGrid({
  variant = "standard",
  children,
  className,
}: {
  variant?: "standard" | "inbox" | "workout";
  children: ReactNode;
  className?: string;
}) {
  const layoutClass =
    variant === "workout"
      ? "mb-[100px] grid h-[calc(100vh-298px)] min-h-[440px] grid-rows-[minmax(0,1fr)] items-stretch gap-3 xl:grid-cols-[minmax(0,1fr)_336px]"
      : variant === "inbox"
        ? "mb-[100px] grid h-[calc(100vh-348px)] min-h-[420px] grid-rows-[minmax(0,1fr)] items-stretch gap-3 lg:grid-cols-[212px_minmax(0,1fr)] xl:grid-cols-[212px_minmax(0,1fr)_336px]"
        : "mb-[100px] grid h-[calc(100vh-348px)] min-h-[420px] grid-rows-[minmax(0,1fr)] items-stretch gap-3 xl:grid-cols-[minmax(0,1fr)_336px]";
  return <div className={cn(layoutClass, className)}>{children}</div>;
}
