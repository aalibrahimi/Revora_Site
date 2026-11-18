/**
 * The script of the recorded walkthrough. Every visual in the demo is a pure
 * function of `t` (seconds), so the player can play, pause and scrub without
 * any state inside the scenes. Positions are in frame pixels (1200 × 720).
 */

export const FRAME_W = 1200;
export const FRAME_H = 720;
export const SIDEBAR_W = 220;
export const DURATION = 52;

/** Frame time for each event, in seconds. Named so the scenes read clearly. */
export const T = {
  // Scene 1: dashboard, email arrives
  workingAppears: 4.5,
  step: [5.0, 5.6, 6.3, 7.0, 7.6, 8.1] as const, // received, parsed, checked, drafted, sent, calendar
  countBumps: 8.2,
  clickInquiries: 8.7,
  // Scene 2: inquiries, read
  inquiriesPage: 9.0,
  rowAppears: 9.4,
  rowSelected: 10.8,
  detailAppears: 11.2,
  highlight: [13.0, 13.9, 14.8, 15.7] as const, // date, guests, room, catering
  // Scene 3: checked
  checkStart: 17.0,
  checkDone: 20.5,
  recommend: 21.3,
  clickPrepare: 22.8,
  prepared: 23.6,
  // Scene 4: prepared
  calendarStrip: 24.4,
  ackSent: 28.0,
  replyDrafted: 29.2,
  // Scene 5: calendar, confirm
  clickCalendar: 31.2,
  calendarPage: 31.5,
  clickCard: 33.6,
  dialog: 33.9,
  clickConfirm: 36.2,
  confirmed: 36.6,
  toast: 36.9,
  // Scene 6: conflict
  clickInquiries2: 39.6,
  inquiriesPage2: 39.9,
  working2: 40.2,
  step2: [40.5, 40.9, 41.3, 41.7, 42.0, 42.3] as const,
  row2: 42.4,
  detail2: 43.0,
  conflictShown: 43.6,
  suggestion: 44.3,
  clickOffer: 45.6,
  offerSent: 46.1,
  // Scene 7: dashboard, on the record
  clickDashboard: 47.4,
  dashboard2: 47.7,
  countUp: 48.2,
  endCard: 51.2,
};

/** Which page the mini app shows at a moment. */
export type Page = "dashboard" | "inquiries" | "calendar";

/**
 * The page on screen at time t.
 *
 * @param t  Seconds into the recording.
 */
export function pageAt(t: number): Page {
  if (t < T.inquiriesPage) return "dashboard";
  if (t < T.calendarPage) return "inquiries";
  if (t < T.inquiriesPage2) return "calendar";
  if (t < T.dashboard2) return "inquiries";
  return "dashboard";
}

/**
 * 0 → 1 progress between two moments, clamped.
 *
 * @param t     Now.
 * @param from  When it starts.
 * @param to    When it is complete.
 */
export function prog(t: number, from: number, to: number): number {
  if (to <= from) return t >= from ? 1 : 0;
  return Math.min(1, Math.max(0, (t - from) / (to - from)));
}

/**
 * An ease-out curve for progress values.
 *
 * @param p  0 → 1.
 */
export function easeOut(p: number): number {
  return 1 - Math.pow(1 - p, 3);
}

/**
 * An ease-in-out curve for cursor travel.
 *
 * @param p  0 → 1.
 */
export function easeInOut(p: number): number {
  return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
}

/**
 * The characters of a string typed between two moments.
 *
 * @param t     Now.
 * @param from  When typing starts.
 * @param to    When the last character lands.
 * @param s     The full string.
 */
export function typed(t: number, from: number, to: number, s: string): string {
  const n = Math.round(easeOut(prog(t, from, to)) * s.length);
  return s.slice(0, n);
}

/** A cursor keyframe: where the pointer is at a moment. */
interface CursorKey {
  t: number;
  x: number;
  y: number;
}

/** Where the pointer goes. Positions match the absolute layout in Screen.tsx. */
export const cursorPath: CursorKey[] = [
  { t: 0, x: 760, y: 430 },
  { t: 4, x: 790, y: 445 },
  { t: 7.6, x: 120, y: 148 }, // sidebar: Inquiries
  { t: 9.6, x: 120, y: 148 },
  { t: 10.7, x: 370, y: 132 }, // the new row
  { t: 12.4, x: 700, y: 300 },
  { t: 17, x: 690, y: 330 },
  { t: 20.4, x: 640, y: 470 },
  { t: 22.7, x: 622, y: 505 }, // Prepare booking
  { t: 24.2, x: 622, y: 505 },
  { t: 26.5, x: 980, y: 600 }, // calendar strip
  { t: 29.5, x: 700, y: 620 },
  { t: 31.1, x: 120, y: 178 }, // sidebar: Calendar
  { t: 32.2, x: 120, y: 178 },
  { t: 33.5, x: 780, y: 160 }, // the prepared card
  { t: 34.6, x: 780, y: 160 },
  { t: 36.1, x: 805, y: 445 }, // Confirm
  { t: 37.2, x: 805, y: 445 },
  { t: 38.6, x: 900, y: 420 },
  { t: 39.5, x: 120, y: 148 }, // sidebar: Inquiries
  { t: 40.4, x: 120, y: 148 },
  { t: 42.9, x: 370, y: 132 }, // the conflict row
  { t: 44.2, x: 760, y: 470 },
  { t: 45.5, x: 1083, y: 521 }, // Offer Marble Room
  { t: 46.6, x: 1083, y: 521 },
  { t: 47.3, x: 120, y: 118 }, // sidebar: Dashboard
  { t: 48.3, x: 120, y: 118 },
  { t: 50, x: 940, y: 280 },
  { t: 52, x: 950, y: 290 },
];

/** Moments the pointer clicks, for the ripple. */
export const clicks = [T.clickInquiries, T.rowSelected, T.clickPrepare, T.clickCalendar, T.clickCard, T.clickConfirm, T.clickInquiries2, 42.9, T.clickOffer, T.clickDashboard];

/**
 * The pointer's position at time t, eased between keyframes.
 *
 * @param t  Seconds into the recording.
 */
export function cursorAt(t: number): { x: number; y: number } {
  const path = cursorPath;
  if (t <= path[0].t) return path[0];
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1];
    const b = path[i];
    if (t <= b.t) {
      const p = easeInOut(prog(t, a.t, b.t));
      return { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p };
    }
  }
  return path[path.length - 1];
}

/**
 * Format seconds as m:ss.
 *
 * @param s  Seconds.
 */
export function clock(s: number): string {
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${m}:${r.toString().padStart(2, "0")}`;
}
