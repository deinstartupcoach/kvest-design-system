import type { ReactNode } from "react";
import { Menu } from "lucide-react";
import { cn } from "../utils";

export function KvestMobileHeader({
  logo,
  context,
  onOpenMenu,
  className,
}: {
  logo: ReactNode;
  context?: ReactNode;
  onOpenMenu: () => void;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "flex h-[52px] items-center justify-between gap-2 border-b border-white/10 bg-[#062223] px-3 text-white",
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        {logo}
        {context ? <span className="truncate text-xs font-semibold text-[#00D492]">{context}</span> : null}
      </div>
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Menü öffnen"
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border border-[#00D492] bg-[#00D492] text-[#062223]"
      >
        <Menu className="h-5 w-5" />
      </button>
    </header>
  );
}

export function KvestMobileNavGrid({
  items,
  activeValue,
  onSelect,
  className,
}: {
  items: ReadonlyArray<{ value: string; label: string }>;
  activeValue: string;
  onSelect: (value: string) => void;
  className?: string;
}) {
  return (
    <nav
      className={cn(
        "grid grid-cols-3 gap-1 rounded-[6px] border border-white/10 bg-[#082B2C] p-1",
        className,
      )}
    >
      {items.map((item) => {
        const active = item.value === activeValue;
        return (
          <button
            key={item.value}
            type="button"
            onClick={() => onSelect(item.value)}
            className={cn(
              "h-10 rounded-[6px] text-xs font-semibold transition-colors",
              active
                ? "border border-[#00D492]/40 bg-[#153A2F] text-white"
                : "text-[#93A8A2] hover:text-white",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

export function KvestMobileCardShell({
  accentColor,
  selected = false,
  onClick,
  children,
  className,
}: {
  accentColor: string;
  selected?: boolean;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      onClick={onClick}
      style={{ borderLeftColor: accentColor }}
      className={cn(
        "cursor-pointer rounded-[12px] border border-l-[4px] p-3.5 transition-colors",
        selected ? "border-[#D66313]/60 bg-[#15403F]" : "border-white/10 bg-[#103C3E] hover:bg-[#15403F]",
        className,
      )}
    >
      {children}
    </div>
  );
}
