import type { ReactNode } from "react";
import { KVEST_ACTIVITY_COLORS } from "../tokens";
import { cn } from "../utils";

export type KvestActivityType = "mail" | "event" | "task" | "note";

export function KvestFlowConnector({
  fromType,
  toType,
  label,
  className,
}: {
  fromType: KvestActivityType;
  toType: KvestActivityType;
  label?: string;
  className?: string;
}) {
  const fromColor = KVEST_ACTIVITY_COLORS[fromType];
  const toColor = KVEST_ACTIVITY_COLORS[toType];
  return (
    <div className={cn("relative flex items-center py-2 pl-6", className)}>
      <div className="relative flex items-center gap-2">
        <span
          className="h-[10px] w-[10px] rounded-full border-2 border-white shadow-sm"
          style={{ backgroundColor: fromColor }}
        />
        <span
          className="h-[2.5px] w-10 rounded-full"
          style={{ backgroundColor: KVEST_ACTIVITY_COLORS.flowConnectorLine }}
        />
        <span
          className="h-[10px] w-[10px] rounded-full border-2 border-white shadow-sm"
          style={{ backgroundColor: toColor }}
        />
        {label ? <span className="ml-1 text-[11px] font-semibold text-[#5A514C]">{label}</span> : null}
      </div>
    </div>
  );
}

export function KvestStreamCard({
  type,
  title,
  meta,
  actions,
  children,
  className,
}: {
  type: KvestActivityType;
  title: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <article
      style={{ borderLeftColor: KVEST_ACTIVITY_COLORS[type] }}
      className={cn(
        "rounded-[6px] border border-[#001A1B]/12 border-l-4 bg-white p-3.5 text-[#231F1D]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="text-[14px] font-semibold text-[#001A1B]">{title}</div>
          {meta ? <div className="mt-1 text-xs text-[#5A514C]">{meta}</div> : null}
        </div>
        {actions ? <div className="flex shrink-0 items-center gap-1.5">{actions}</div> : null}
      </div>
      {children ? <div className="mt-2.5 text-[14px] leading-relaxed text-[#231F1D]">{children}</div> : null}
    </article>
  );
}
