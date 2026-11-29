import { cn } from "../utils";

export type KvestLogoVariant = "white" | "teal" | "olive";
export type KvestEmblemVariant =
  | "shell"
  | "teal"
  | "moss"
  | "olive"
  | "sand"
  | "white"
  | "tr-white"
  | "tr-teal"
  | "tr-olive";

const LOGO_SRC: Record<KvestLogoVariant, string> = {
  white: "/brand/kvest-logo-white.png",
  teal: "/brand/kvest-logo-teal.png",
  olive: "/brand/kvest-logo-olive.png",
};

const EMBLEM_SRC: Record<KvestEmblemVariant, string> = {
  shell: "/brand/kvest-emblem-shell-512.png",
  teal: "/brand/kvest-emblem-teal-512.png",
  moss: "/brand/kvest-emblem-moss-512.png",
  olive: "/brand/kvest-emblem-olive-512.png",
  sand: "/brand/kvest-emblem-sand-tile-512.png",
  white: "/brand/kvest-emblem-white-512.png",
  "tr-white": "/brand/kvest-emblem-tr-white.png",
  "tr-teal": "/brand/kvest-emblem-tr-teal.png",
  "tr-olive": "/brand/kvest-emblem-tr-olive.png",
};

const LOGO_HEIGHT: Record<"sm" | "md" | "lg", string> = {
  sm: "h-[20px]",
  md: "h-[24px]",
  lg: "h-[34px]",
};

export function KvestLogo({
  variant = "white",
  size = "md",
  basePath = "",
  alt = "Kvest",
  className,
}: {
  variant?: KvestLogoVariant;
  size?: "sm" | "md" | "lg";
  basePath?: string;
  alt?: string;
  className?: string;
}) {
  return (
    <img
      src={`${basePath}${LOGO_SRC[variant]}`}
      alt={alt}
      className={cn("w-auto select-none", LOGO_HEIGHT[size], className)}
    />
  );
}

export function KvestEmblem({
  variant = "shell",
  size = 48,
  basePath = "",
  alt = "Kvest Emblem",
  className,
}: {
  variant?: KvestEmblemVariant;
  size?: number;
  basePath?: string;
  alt?: string;
  className?: string;
}) {
  const isTransparent = variant.startsWith("tr-");
  return (
    <img
      src={`${basePath}${EMBLEM_SRC[variant]}`}
      alt={alt}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={cn("shrink-0 select-none object-contain", !isTransparent && "rounded-[22%]", className)}
    />
  );
}
