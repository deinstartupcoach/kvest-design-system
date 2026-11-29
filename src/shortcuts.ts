export type KvestShortcutScope = "global" | "navigation" | "grid-2d" | "contextual";

export interface KvestShortcutSpec {
  readonly keys: string;
  readonly scope: KvestShortcutScope;
  readonly action: string;
}

export const KVEST_SHORTCUTS: readonly KvestShortcutSpec[] = [
  { keys: "Tab", scope: "navigation", action: "Submenü zyklisch wechseln" },
  { keys: "Alt / AltGr + Tab", scope: "navigation", action: "Hauptmenü zyklisch wechseln" },
  { keys: "Alt / AltGr + ← / →", scope: "grid-2d", action: "Horizontal bewegen (Investor-Cards, Kalender-Tage, Pipeline-Stages, Grid-Spalten)" },
  { keys: "Alt / AltGr + ↑ / ↓", scope: "grid-2d", action: "Vertikal bewegen (Kontakte, Aktivitäten-Listen, Pipeline-Cards, Grid-Zeilen)" },
  { keys: "Alt / AltGr + Enter", scope: "contextual", action: "Primäre Klick-Aktion auf selektiertem Element (Popup öffnen / schließen)" },
  { keys: "Alt / AltGr + M", scope: "global", action: "Neue Nachricht (Message) — global von überall" },
  { keys: "Alt / AltGr + T", scope: "global", action: "Neue Aufgabe (Task-Popup) — global von überall" },
  { keys: "Alt / AltGr + C", scope: "global", action: "Neuer Termin (Calendar-Popup) — global von überall" },
  { keys: "Alt / AltGr + F", scope: "global", action: "Suchfeld fokussieren (Finder)" },
  { keys: "Alt / AltGr + E", scope: "contextual", action: "Bearbeiten (Edit)" },
  { keys: "Alt / AltGr + S", scope: "contextual", action: "Speichern (Save)" },
  { keys: "Alt / AltGr + N", scope: "contextual", action: "Neues Element passend zum aktuellen Kontext (New)" },
  { keys: "Esc", scope: "global", action: "Immer Abbrechen / Schließen" },
] as const;

export function isKvestAltModifier(e: KeyboardEvent): boolean {
  return e.altKey || (typeof e.getModifierState === "function" && e.getModifierState("AltGraph"));
}
