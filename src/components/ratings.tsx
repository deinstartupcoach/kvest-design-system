import { Shield, Star } from "lucide-react";
import { cn } from "../utils";

export function KvestExtRating({
  filled,
  potential = 0,
  size = 14,
  className,
}: {
  filled: number;
  potential?: number;
  size?: number;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-label={`Ext. Rating ${filled}/5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const isFilled = i < filled;
        const isPotential = !isFilled && i < filled + potential;
        return (
          <Star
            key={i}
            width={size}
            height={size}
            className={cn(
              isFilled
                ? "fill-[#FBBF24] text-[#FBBF24]"
                : isPotential
                  ? "fill-transparent text-[#FBBF24]"
                  : "fill-transparent text-white/16",
            )}
          />
        );
      })}
    </span>
  );
}

export function KvestIntRating({
  value,
  size = 14,
  onChange,
  className,
}: {
  value: number;
  size?: number;
  onChange?: (next: number) => void;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-label={`Int. Rating ${value}/5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const active = i < value;
        const icon = (
          <Star
            width={size}
            height={size}
            className={active ? "fill-[#00D492] text-[#00D492]" : "fill-transparent text-white/16"}
          />
        );
        return onChange ? (
          <button
            key={i}
            type="button"
            onClick={() => onChange(i + 1 === value ? 0 : i + 1)}
            className="cursor-pointer p-0.5"
          >
            {icon}
          </button>
        ) : (
          <span key={i}>{icon}</span>
        );
      })}
    </span>
  );
}

export function KvestDifficulty({
  value,
  size = 14,
  onChange,
  className,
}: {
  value: number;
  size?: number;
  onChange?: (next: number) => void;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-label={`Difficulty ${value}/5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const active = i < value;
        const icon = (
          <Shield
            width={size}
            height={size}
            className={active ? "fill-[#A78BFA] text-[#A78BFA]" : "fill-transparent text-white/16"}
          />
        );
        return onChange ? (
          <button
            key={i}
            type="button"
            onClick={() => onChange(i + 1 === value ? 0 : i + 1)}
            className="cursor-pointer p-0.5"
          >
            {icon}
          </button>
        ) : (
          <span key={i}>{icon}</span>
        );
      })}
    </span>
  );
}
