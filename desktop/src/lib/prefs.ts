import { DEFAULT_MONTHLY_TEMPLATE, DEFAULT_WEEKLY_TEMPLATE } from "./periodic";
import { DEFAULT_DAILY_TEMPLATE } from "./templates";
import { ACCENTS, LINE_SPACINGS, type AccentId, type LineSpacing } from "./appearance";
import { MOTION_PREFERENCES, type MotionPreference } from "./motion";

export type ViewMode = "edit" | "split" | "preview";
export type RightTab = "outline" | "links" | "graph" | "files" | "info";

/** Idle minutes before unlocked encrypted vaults lock themselves (#545); 0 = never. */
export const AUTO_LOCK_CHOICES = [0, 5, 15, 60] as const;
export type AutoLockMinutes = (typeof AUTO_LOCK_CHOICES)[number];

export interface WorkspacePrefs {
  fontSize: number;
  /** Accent colour of the whole app (#618). */
  accent: AccentId;
  /** Line spacing of the editor and the preview (#617). */
  lineSpacing: LineSpacing;
  /** Reduced motion: follow the OS, always reduce, or keep full motion (lib/motion.ts). */
  motion: MotionPreference;
  showStatusBar: boolean;
  /** Underline misspelled words in the source pane (#572); off by default, Markdown trips it. */
  spellCheck: boolean;
  viewMode: ViewMode;
  leftOpen: boolean;
  rightOpen: boolean;
  leftWidth: number;
  rightWidth: number;
  splitPct: number;
  rightTab: RightTab;
  /** Markdown used for new daily notes; supports {{date}}, {{time}}, {{title}}. */
  dailyTemplate: string;
  /** Templates for weekly and monthly notes (#240). */
  weeklyTemplate: string;
  monthlyTemplate: string;
  /** Graph view link style: soft curves instead of straight lines, and arrowheads. */
  graphCurved: boolean;
  graphArrows: boolean;
  /** Lock unlocked encrypted vaults after this many idle minutes; 0 = off (the default). */
  autoLockMinutes: AutoLockMinutes;
}

export const PREFS_STORAGE_KEY = "nexus_workspace_prefs";

export const DEFAULT_PREFS: WorkspacePrefs = {
  fontSize: 14,
  accent: "mauve",
  lineSpacing: "normal",
  motion: "system",
  showStatusBar: true,
  spellCheck: false,
  viewMode: "split",
  leftOpen: true,
  rightOpen: true,
  leftWidth: 252,
  rightWidth: 288,
  splitPct: 52,
  rightTab: "outline",
  dailyTemplate: DEFAULT_DAILY_TEMPLATE,
  weeklyTemplate: DEFAULT_WEEKLY_TEMPLATE,
  monthlyTemplate: DEFAULT_MONTHLY_TEMPLATE,
  graphCurved: false,
  graphArrows: false,
  autoLockMinutes: 0,
};

export const PREF_LIMITS = {
  fontSize: [12, 20],
  leftWidth: [200, 380],
  rightWidth: [220, 400],
  splitPct: [25, 75],
} as const;

const VIEW_MODES: ViewMode[] = ["edit", "split", "preview"];
const RIGHT_TABS: RightTab[] = ["outline", "links", "graph", "files", "info"];

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function sanitize(raw: Partial<WorkspacePrefs> & { reduceMotion?: unknown }): WorkspacePrefs {
  const prefs = { ...DEFAULT_PREFS };
  for (const key of ["fontSize", "leftWidth", "rightWidth", "splitPct"] as const) {
    const v = raw[key];
    if (typeof v === "number" && Number.isFinite(v)) {
      const [min, max] = PREF_LIMITS[key];
      prefs[key] = clamp(v, min, max);
    }
  }
  for (const key of ["showStatusBar", "spellCheck", "leftOpen", "rightOpen", "graphCurved", "graphArrows"] as const) {
    const v = raw[key];
    if (typeof v === "boolean") prefs[key] = v;
  }
  if (MOTION_PREFERENCES.includes(raw.motion as MotionPreference)) {
    prefs.motion = raw.motion as MotionPreference;
  } else if (raw.reduceMotion === true) {
    // Legacy boolean toggle from before the OS preference was honoured.
    prefs.motion = "reduce";
  }
  if (AUTO_LOCK_CHOICES.includes(raw.autoLockMinutes as AutoLockMinutes)) {
    prefs.autoLockMinutes = raw.autoLockMinutes as AutoLockMinutes;
  }
  if (ACCENTS.some((a) => a.id === raw.accent)) prefs.accent = raw.accent as AccentId;
  if (LINE_SPACINGS.includes(raw.lineSpacing as LineSpacing)) prefs.lineSpacing = raw.lineSpacing as LineSpacing;
  if (VIEW_MODES.includes(raw.viewMode as ViewMode)) prefs.viewMode = raw.viewMode as ViewMode;
  if (RIGHT_TABS.includes(raw.rightTab as RightTab)) prefs.rightTab = raw.rightTab as RightTab;
  for (const key of ["dailyTemplate", "weeklyTemplate", "monthlyTemplate"] as const) {
    const value = raw[key];
    if (typeof value === "string" && value.trim()) prefs[key] = value;
  }
  return prefs;
}

export function loadPrefs(): WorkspacePrefs {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    return sanitize(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export function savePrefs(partial: Partial<WorkspacePrefs>): WorkspacePrefs {
  const next = sanitize({ ...loadPrefs(), ...partial });
  localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(next));
  return next;
}
