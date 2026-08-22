// Single source of truth for severity/status/personnel-status color mapping.
// Previously duplicated between data/incidentData.ts and utils/securityHelpers.ts.
//
// Palette matches the CROWS-4D design tokens in App.css (--wine, --high,
// --coral, --moderate, --safe, --cyan) — kept as literal hex here rather
// than var() since these values feed inline styles, not CSS.

export interface ToneStyle {
  bg: string;
  border: string;
  text: string;
  dot: string;
  label: string;
}

const WINE = "#932347"; // critical
const PINK = "#d6336c"; // high
const CORAL = "#dd6b4f"; // warning / medium / active
const LAVENDER = "#9163d6"; // moderate / monitoring / info
const TEAL = "#2e9d8f"; // safe / low / resolved
const CYAN = "#2fb6c4"; // dispatch

export const SEVERITY_STYLE = (severity: string): ToneStyle => {
  switch (severity) {
    case "critical":
      return { bg: "rgba(147,35,71,0.1)", border: "rgba(147,35,71,0.28)", text: WINE, dot: WINE, label: "CRITICAL" };
    case "high":
      return { bg: "rgba(214,51,108,0.1)", border: "rgba(214,51,108,0.26)", text: PINK, dot: PINK, label: "HIGH" };
    case "medium":
      return { bg: "rgba(221,107,79,0.1)", border: "rgba(221,107,79,0.26)", text: CORAL, dot: CORAL, label: "MEDIUM" };
    default:
      return { bg: "rgba(46,157,143,0.1)", border: "rgba(46,157,143,0.24)", text: TEAL, dot: TEAL, label: "LOW" };
  }
};

export const INCIDENT_STATUS_STYLE = (status: string): { color: string; bg: string; label: string } => {
  switch (status) {
    case "active":
      return { color: CORAL, bg: "rgba(221,107,79,0.1)", label: "ACTIVE" };
    case "monitoring":
      return { color: LAVENDER, bg: "rgba(145,99,214,0.1)", label: "MONITORING" };
    default:
      return { color: TEAL, bg: "rgba(46,157,143,0.1)", label: "RESOLVED" };
  }
};

export const NOTE_KIND_STYLE = (kind: string): { color: string; bg: string; label: string } => {
  switch (kind) {
    case "auto":
      return { color: LAVENDER, bg: "rgba(145,99,214,0.12)", label: "AUTO" };
    case "status":
      return { color: TEAL, bg: "rgba(46,157,143,0.1)", label: "STATUS" };
    case "dispatch":
      return { color: CYAN, bg: "rgba(47,182,196,0.12)", label: "DISPATCH" };
    default:
      return { color: CORAL, bg: "rgba(221,107,79,0.1)", label: "NOTE" };
  }
};

export const PERSONNEL_STATUS_COLOR = (status: string): string => {
  switch (status) {
    case "on-duty":
      return TEAL;
    case "responding":
      return CORAL;
    case "break":
      return "#8a8296";
    case "inactive":
      return WINE;
    default:
      return "#b6afc0"; // off-duty
  }
};

export const ZONE_DENSITY_COLOR = (pct: number): string => {
  if (pct >= 85) return WINE;
  if (pct >= 65) return CORAL;
  return TEAL;
};
