export const KVEST_SURFACES = {
  canvas: "#041D1E",
  shell: "#062223",
  page: "#0D3435",
  card: "#103C3E",
  elevated: "#15403F",
  moss: "#153A2F",
  sandList: "#EBE8DC",
  sandCanvas: "#EDE8E1",
  sandTile: "#F7F4EA",
  sandHeader: "#F1EEE4",
  sandInk: "#231F1D",
  sandInkMuted: "#5A514C",
  chatOutboundBg: "#E8F2F0",
  chatOutboundBorder: "#169488",
  borderSubtle: "rgba(255, 255, 255, 0.11)",
  borderMoss: "#1E5450",
  borderSandCalendar: "rgba(21, 58, 47, 0.55)",
} as const;

export const KVEST_HATCHING = {
  backgroundSand:
    "repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(21, 58, 47, 0.032) 10px, rgba(21, 58, 47, 0.032) 11.5px)",
  buttonBlue:
    "repeating-linear-gradient(-45deg, rgba(59, 130, 246, 0.06) 0 1px, transparent 1px 7px), rgba(96, 165, 250, 0.09)",
  buttonBlueHover:
    "repeating-linear-gradient(-45deg, rgba(59, 130, 246, 0.10) 0 1px, transparent 1px 7px), rgba(96, 165, 250, 0.20)",
  buttonGreen:
    "repeating-linear-gradient(-45deg, rgba(22, 163, 74, 0.06) 0 1px, transparent 1px 7px), rgba(74, 222, 128, 0.08)",
  buttonGreenHover:
    "repeating-linear-gradient(-45deg, rgba(22, 163, 74, 0.10) 0 1px, transparent 1px 7px), rgba(74, 222, 128, 0.19)",
  buttonAmber:
    "repeating-linear-gradient(-45deg, rgba(180, 118, 12, 0.06) 0 1px, transparent 1px 7px), rgba(251, 191, 36, 0.10)",
  buttonAmberHover:
    "repeating-linear-gradient(-45deg, rgba(180, 118, 12, 0.10) 0 1px, transparent 1px 7px), rgba(251, 191, 36, 0.22)",
  buttonViolet:
    "repeating-linear-gradient(-45deg, rgba(124, 58, 237, 0.06) 0 1px, transparent 1px 7px), rgba(167, 139, 250, 0.08)",
  buttonVioletHover:
    "repeating-linear-gradient(-45deg, rgba(124, 58, 237, 0.10) 0 1px, transparent 1px 7px), rgba(167, 139, 250, 0.20)",
  buttonRose:
    "repeating-linear-gradient(-45deg, rgba(225, 29, 72, 0.055) 0 1px, transparent 1px 7px), rgba(244, 114, 182, 0.09)",
  buttonRoseHover:
    "repeating-linear-gradient(-45deg, rgba(225, 29, 72, 0.095) 0 1px, transparent 1px 7px), rgba(244, 114, 182, 0.20)",
  buttonOrange:
    "repeating-linear-gradient(-45deg, rgba(214, 99, 19, 0.06) 0 1px, transparent 1px 7px), rgba(251, 146, 60, 0.08)",
  buttonOrangeHover:
    "repeating-linear-gradient(-45deg, rgba(214, 99, 19, 0.10) 0 1px, transparent 1px 7px), rgba(251, 146, 60, 0.19)",
} as const;

export const KVEST_ACCENTS = {
  mint: "#00D492",
  mintHover: "#19E3A4",
  mintGlow: "0 0 10px rgba(0, 212, 146, 0.28)",
  mintGlowInvert: "0 0 12px rgba(0, 212, 146, 0.38)",
  mintTextOnSolid: "#FFFFFF",
  mintTextOnDark: "#001A1B",
  orange: "#D66313",
  orangeHover: "#BB540F",
  terracotta: "#E67E5A",
  amber: "#FBBF24",
  violet: "#A78BFA",
  danger: "#F87171",
  rose: "#E11D48",
  textPrimary: "#F8F8F8",
  textMuted: "#93A8A2",
  labelQuiet: "#00BA83",
} as const;

export const KVEST_ACTIVITY_COLORS = {
  mail: "#2563EB",
  event: "#169488",
  task: "#D97706",
  note: "#7C3AED",
  delete: "#E11D48",
  flowConnectorLine: "rgba(21, 58, 47, 0.45)",
} as const;

export const KVEST_BRAND_COLORS = {
  chevronBrown: "#7B451E",
  chevronOrange: "#FD8805",
  wordmarkWhite: "#FFFFFF",
  wordmarkTeal: "#0D3435",
  signatureOlive: "#364230",
} as const;

export const KVEST_TAGGING_COLORS = [
  "#F87171", "#FB7185", "#FDA4AF", "#F472B6", "#E879F9", "#C084FC", "#A78BFA",
  "#818CF8", "#60A5FA", "#38BDF8", "#22D3EE", "#2DD4BF", "#34D399", "#4ADE80",
  "#A3E635", "#FACC15", "#FBBF24", "#FB923C", "#F97316", "#EA580C", "#D97706",
  "#CA8A04", "#E67E5A", "#C48B6B", "#A88463", "#D4C2A3", "#94A3B8", "#64748B",
] as const;

export const KVEST_RADII = {
  control: "6px",
  tile: "8px",
  card: "12px",
  full: "9999px",
} as const;

export const KVEST_TYPOGRAPHY = {
  fonts: {
    header: '"Inter", system-ui, sans-serif',
    mossHeader: '"Inter", system-ui, sans-serif',
    label: '"Geist", "Inter", system-ui, sans-serif',
    body: '"Inter", system-ui, sans-serif',
    display: '"Uxum Bold", sans-serif',
    mono: "ui-monospace, SFMono-Regular, Menlo, monospace",
  },
  scalePx: {
    h1: 24,
    title: 16,
    longform: 14,
    body: 14,
    mossHeader: 14,
    button: 14,
    label: 14,
    meta: 12,
    buttonSm: 12,
    micro: 11,
  },
  iconStrokeWidth: 2.2,
} as const;

export const KVEST_LAYOUT = {
  headerHeightPx: 52,
  mossHeaderHeightPx: 48,
  mossHeaderTextColor: "#FFFFFF",
  controlHeightPx: 36,
  controlFontSizePx: 14,
  pillHeightPx: 26,
  colorTagBorderPx: 4,
  flowConnectorPx: 2.5,
  flowNodeSizePx: 10,
  activitiesBottomMarginPx: 100,
  cockpitHeightCss: "calc(100vh - 348px)",
  cockpitMinHeightPx: 420,
  workoutHeightCss: "calc(100vh - 298px)",
  workoutMinHeightPx: 440,
  dealContextRailWidthPx: 336,
  inboxFolderWidthPx: 196,
  maxContentWidthPx: 1920,
  mobileBreakpointPx: 768,
  mobileTouchTargetPx: 44,
  mobileSandPaddingPx: 10,
} as const;
