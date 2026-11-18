"use client";

/**
 * The miniature Revora that the walkthrough "records". Everything is laid
 * out in absolute frame pixels (1200 × 720) so the cursor path in
 * timeline.ts lands on the right controls, and every element is derived
 * from `t`, so scrubbing backwards is just as correct as playing forwards.
 */
import { AnimatePresence, motion } from "motion/react";
import { FRAME_H, FRAME_W, SIDEBAR_W, T, pageAt, prog, easeOut, typed } from "./timeline";

const ease = [0.16, 1, 0.3, 1] as const;

/** A positioned block. */
function At({ x, y, w, h, className = "", children, style }: { x: number; y: number; w?: number; h?: number; className?: string; children?: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div className={`absolute ${className}`} style={{ left: x, top: y, width: w, height: h, ...style }}>
      {children}
    </div>
  );
}

/** A block that fades and rises in when `show` turns true. */
function Appear({ show, children, className = "", x, y, w, h, delay = 0, from = 8 }: { show: boolean; children: React.ReactNode; className?: string; x: number; y: number; w?: number; h?: number; delay?: number; from?: number }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className={`absolute ${className}`}
          style={{ left: x, top: y, width: w, height: h }}
          initial={{ opacity: 0, y: from }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          transition={{ duration: 0.45, ease, delay }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Tracked uppercase label, as in the app's section headers. */
function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`text-[9px] font-semibold tracking-[0.18em] text-muted uppercase ${className}`}>{children}</div>;
}

/** A status dot in one of the app's status colours. */
function Dot({ kind }: { kind: "new" | "good" | "bad" | "action" | "muted" | "warn" }) {
  const c = { new: "bg-royal-bright", good: "bg-good", bad: "bg-bad", action: "bg-action", muted: "bg-faint", warn: "bg-warn" }[kind];
  return <span className={`inline-block h-1.5 w-1.5 rounded-full ${c}`} />;
}

/** The tick next to a completed pipeline step. */
function Tick() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <circle cx="6" cy="6" r="5.5" className="fill-good" />
      <path d="M3.5 6.2l1.7 1.6L8.6 4.5" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */

/**
 * The whole frame at time t.
 *
 * @param props.t  Seconds into the recording.
 */
export function Screen({ t }: { t: number }) {
  const page = pageAt(t);
  return (
    <div dir="ltr" className="relative select-none overflow-hidden bg-canvas text-ink" style={{ width: FRAME_W, height: FRAME_H, fontSize: 12, lineHeight: 1.4 }}>
      <Sidebar t={t} />
      <div className="absolute inset-y-0" style={{ left: SIDEBAR_W, width: FRAME_W - SIDEBAR_W }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={page + (page === "dashboard" && t >= T.dashboard2 ? "2" : page === "inquiries" && t >= T.inquiriesPage2 ? "2" : "")} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
            {page === "dashboard" && <Dashboard t={t} />}
            {page === "inquiries" && <Inquiries t={t} />}
            {page === "calendar" && <Calendar t={t} />}
          </motion.div>
        </AnimatePresence>
        <WorkingCard t={t} start={T.workingAppears} steps={T.step} until={T.inquiriesPage} company="Halcyon Capital" title="Annual dinner" />
        <WorkingCard t={t} start={T.working2} steps={T.step2} until={T.row2 + 0.6} company="Aster Foundation" title="Gala" />
        <Toast t={t} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Sidebar({ t }: { t: number }) {
  const page = pageAt(t);
  const count = t >= T.countBumps ? (t >= T.row2 ? 6 : 5) : 4;
  const groups: { label: string; y: number; items: { name: string; y: number; key?: string; badge?: number }[] }[] = [
    { label: "Today", y: 90, items: [{ name: "Dashboard", y: 118, key: "dashboard" }, { name: "Inquiries", y: 148, key: "inquiries", badge: count }, { name: "Calendar", y: 178, key: "calendar" }, { name: "Sales", y: 208 }] },
    { label: "Records", y: 256, items: [{ name: "Bookings", y: 268 + 14 }, { name: "Customers", y: 298 + 14 }, { name: "Venues", y: 328 + 14 }] },
    { label: "Revora", y: 386, items: [{ name: "Activity", y: 398 + 14 }, { name: "Sent", y: 428 + 14 }, { name: "Updates", y: 458 + 14 }, { name: "Settings", y: 488 + 14 }] },
  ];
  return (
    <div className="royal absolute inset-y-0 left-0" style={{ width: SIDEBAR_W }}>
      <At x={24} y={26}>
        <span className="font-semibold tracking-[0.42em] text-on-royal" style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontSize: 14 }}>
          REVORA
        </span>
      </At>
      {groups.map((g) => (
        <div key={g.label}>
          <At x={24} y={g.y}>
            <div className="text-[8px] font-semibold tracking-[0.2em] text-on-royal-muted/80 uppercase">{g.label}</div>
          </At>
          {g.items.map((it) => {
            const active = it.key === page;
            return (
              <At key={it.name} x={12} y={it.y - 14} w={SIDEBAR_W - 24} h={28}>
                <motion.div
                  className="flex h-full items-center justify-between rounded-md px-3"
                  animate={{ backgroundColor: active ? "rgba(241,235,221,0.12)" : "rgba(241,235,221,0)" }}
                  transition={{ duration: 0.3 }}
                >
                  <span className={active ? "text-on-royal" : "text-on-royal-muted"}>{it.name}</span>
                  {it.badge !== undefined && (
                    <motion.span key={it.badge} initial={{ scale: 1.4, color: "#f0d08a" }} animate={{ scale: 1, color: "#a5b0d2" }} transition={{ duration: 0.6 }} className="tabular text-[10px]">
                      {it.badge}
                    </motion.span>
                  )}
                </motion.div>
              </At>
            );
          })}
        </div>
      ))}
      <At x={16} y={FRAME_H - 56} w={SIDEBAR_W - 32} h={40}>
        <div className="flex h-full items-center gap-2.5 border-t border-white/10 pt-2">
          <div className="grid h-6 w-6 place-items-center rounded-full bg-gold text-[9px] font-semibold text-[#1a1304]">SO</div>
          <div>
            <div className="text-[11px] text-on-royal">Sam Okoro</div>
            <div className="text-[9px] text-on-royal-muted">Associate · The Grand Meridian</div>
          </div>
        </div>
      </At>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Tile({ x, y, w, label, value, sub, kind, t, bump }: { x: number; y: number; w: number; label: string; value: number | string; sub: string; kind: Parameters<typeof Dot>[0]["kind"]; t: number; bump?: number }) {
  const bumped = bump !== undefined && t >= bump && t < bump + 1.2;
  return (
    <At x={x} y={y} w={w} h={74} className="lit rounded-lg px-3.5 py-3">
      <div className="flex items-center gap-1.5 text-[10px] text-muted">
        <Dot kind={kind} />
        {label}
      </div>
      <motion.div key={String(value)} initial={bumped ? { scale: 1.15, color: "var(--gold-text)" } : false} animate={{ scale: 1, color: "var(--ink)" }} transition={{ duration: 0.6 }} className="tabular mt-1 origin-left text-[22px] font-medium" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>
        {value}
      </motion.div>
      <div className="truncate text-[9.5px] text-muted">{sub}</div>
    </At>
  );
}

function Dashboard({ t }: { t: number }) {
  const second = t >= T.dashboard2;
  const inq = t >= T.countBumps ? 5 : 4;
  const handled = second ? Math.round(easeOut(prog(t, T.countUp, T.countUp + 1.6)) * 5) : 3;
  const secs = second ? Math.round(easeOut(prog(t, T.countUp, T.countUp + 1.6)) * 21) : 13;
  const handledList = ["Aster Foundation · Gala", "Halcyon Capital · Annual dinner", "Vale Weddings · Engagement party", "Crestline Pharma · Three-day training", "Lumen Health · Product launch"];
  return (
    <>
      <At x={28} y={30}>
        <div className="text-[26px] leading-none font-medium" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>
          Good morning, Sam
        </div>
        <div className="mt-1.5 text-[11px] text-muted">Tuesday, December 1 · The Grand Meridian</div>
      </At>
      <At x={28} y={84}>
        <div className="text-[11px]">
          <span className="font-medium">{second ? "Two" : "One"} thing{second ? "s" : ""} need{second ? "" : "s"} you today.</span> <span className="text-muted">{second ? "Start with the conflict at Aster Foundation." : "Start with the hold that expires at 5 pm."}</span>
        </div>
      </At>
      <Tile x={28} y={110} w={176} t={t} label="To assign" value={second ? 2 : 1} sub="Vale Weddings waited longest" kind="action" />
      <Tile x={216} y={110} w={176} t={t} label="Conflicts" value={second ? 1 : 0} sub={second ? "Aster Foundation, Dec 3" : "Nothing colliding"} kind="bad" />
      <Tile x={404} y={110} w={176} t={t} label="New inquiries" value={inq} sub={inq === 5 ? "Halcyon Capital waited least" : "Oldest from Sunday"} kind="new" bump={T.countBumps} />
      <Tile x={592} y={110} w={176} t={t} label="Ready for approval" value={2} sub="$18,600 waiting on you" kind="warn" />
      <Tile x={780} y={110} w={172} t={t} label="Holds expiring" value={1} sub="Lumen Health, today 5 pm" kind="muted" />

      <At x={28} y={204} w={560} h={262} className="lit rounded-lg p-4">
        <Label>Up next</Label>
        <div className="mt-2 flex items-baseline justify-between">
          <div className="text-[17px] font-medium" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>
            {second ? "Aster Foundation · Gala" : "Lumen Health · Product launch"}
          </div>
          <div className="tabular text-[13px]">{second ? "$51,000" : "$14,600"}</div>
        </div>
        <div className="mt-1 flex items-center gap-1.5 text-[10.5px] text-muted">
          <Dot kind={second ? "bad" : "warn"} />
          {second ? "Conflict detected · Grand Ballroom, Dec 3 · 300 guests" : "Hold expires today, 5 pm · Marble Room, Dec 9 · 120 guests"}
        </div>
        <p className="mt-3 max-w-[420px] text-[11px] leading-relaxed text-muted">{second ? "Another booking wants this slot. Decide which one keeps it; nothing goes out until you do." : "Ana has not replied to the hold reminder. Extend the hold, release the room, or call."}</p>
        <div className="mt-4 flex gap-2">
          <span className="rounded-md bg-royal px-3 py-1.5 text-[10.5px] font-medium text-on-royal">{second ? "Resolve conflict" : "Extend hold"}</span>
          <span className="rounded-md border border-line-strong px-3 py-1.5 text-[10.5px]">{second ? "Open inquiry" : "Release room"}</span>
        </div>
        <div className="mt-5 border-t border-line pt-3">
          <Label>After that</Label>
          <div className="mt-2 space-y-1.5 text-[10.5px]">
            <div className="flex justify-between text-muted"><span><span className="text-ink">Ferro &amp; Sons</span> · Retirement reception · Dec 15</span><span>Unassigned</span></div>
            <div className="flex justify-between text-muted"><span><span className="text-ink">Vale Weddings</span> · Engagement party · Dec 1</span><span>Unassigned</span></div>
            <div className="flex justify-between text-muted"><span><span className="text-ink">Crestline Pharma</span> · Three-day training · Dec 27</span><span>Needs review</span></div>
          </div>
        </div>
      </At>

      <At x={604} y={204} w={348} h={120} className="lit rounded-lg p-4">
        <div className="flex items-center justify-between">
          <Label>Revora today</Label>
          <span className="text-[9.5px] text-muted">Activity →</span>
        </div>
        <div className="mt-1.5 flex items-baseline gap-2">
          <motion.span className="tabular text-[30px] leading-none font-medium" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>
            {handled}
          </motion.span>
          <span className="text-[11px] text-muted">inquiries handled</span>
        </div>
        <div className="mt-1 text-[10.5px] text-muted">
          <span className="tabular text-ink">{secs}s</span> of working time · every step on the record
        </div>
      </At>
      <At x={604} y={336} w={348} h={130} className="lit rounded-lg p-4">
        <Label>The Grand Meridian in December</Label>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="tabular text-[26px] leading-none font-medium" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>
            {t >= T.confirmed ? "$114,700" : "$66,500"}
          </span>
          <span className="text-[11px] text-muted">confirmed revenue</span>
        </div>
        <div className="mt-1 text-[10.5px] text-muted">{t >= T.confirmed ? "5 bookings" : "4 bookings"} confirmed so far this month</div>
      </At>

      <At x={28} y={482} w={924} h={120} className="lit rounded-lg p-4">
        <div className="flex items-center justify-between">
          <Label>{second ? "Handled this morning" : "This week on the calendar"}</Label>
          <span className="text-[9.5px] text-muted">{second ? "Each one timed" : "Open the week →"}</span>
        </div>
        {second ? (
          <div className="mt-2 grid grid-cols-5 gap-3">
            {handledList.map((h, i) => (
              <motion.div key={h} initial={false} animate={{ opacity: t >= T.countUp + i * 0.32 ? 1 : 0, y: t >= T.countUp + i * 0.32 ? 0 : 6 }} transition={{ duration: 0.4, ease }} className="flex items-start gap-1.5 text-[10px]">
                <span className="mt-0.5"><Tick /></span>
                <div>
                  <div className="text-ink">{h.split(" · ")[0]}</div>
                  <div className="text-muted">{h.split(" · ")[1]} · {[4.3, 4.2, 4.1, 4.4, 4.0][i]}s</div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="mt-2 grid grid-cols-7 gap-2 text-[9.5px]">
            {["Mon 30", "Tue 1", "Wed 2", "Thu 3", "Fri 4", "Sat 5", "Sun 6"].map((d, i) => (
              <div key={d} className="rounded-md border border-line p-2">
                <div className={i === 1 ? "font-medium text-ink" : "text-muted"}>{d}</div>
                <div className="mt-1 space-y-1 text-muted">
                  {i === 1 && <div className="truncate"><span className="text-ink">9 am</span> Orion Legal</div>}
                  {i === 1 && <div className="truncate"><span className="text-ink">6 pm</span> Vale Weddings</div>}
                  {i === 2 && <div className="truncate"><span className="text-ink">9 am</span> Northwind</div>}
                  {i === 3 && <div className="truncate"><span className="text-ink">6 pm</span> Halcyon Capital</div>}
                  {i !== 1 && i !== 2 && i !== 3 && <div>Free</div>}
                </div>
              </div>
            ))}
          </div>
        )}
      </At>
    </>
  );
}

/* ------------------------------------------------------------------ */

function WorkingCard({ t, start, steps, until, company, title }: { t: number; start: number; steps: readonly number[]; until: number; company: string; title: string }) {
  const names = ["Email received", "Request extracted", "Calendar checked", "Reply drafted", "Acknowledgment sent", "Placed on the calendar"];
  const ms = ["0.1s", "0.8s", "0.4s", "1.9s", "0.7s", "0.3s"];
  const show = t >= start && t < until;
  const done = steps.filter((s) => t >= s).length;
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="lit absolute rounded-lg p-3.5"
          style={{ right: 28, bottom: 24, width: 300 }}
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, transition: { duration: 0.25 } }}
          transition={{ duration: 0.45, ease }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className={`absolute inline-flex h-full w-full rounded-full bg-gold opacity-75 ${done < 6 ? "animate-ping" : ""}`} />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              <span className="text-[11px] font-medium">{done < 6 ? "Revora is working" : "Done"}</span>
            </div>
            <span className="tabular text-[9.5px] text-muted">{done < 6 ? "9:30 am" : "4.2s"}</span>
          </div>
          <div className="mt-1 text-[10.5px] text-muted">
            New email from <span className="text-ink">{company}</span> · {title}
          </div>
          <ol className="mt-2.5 space-y-1.5">
            {names.map((n, i) => {
              const isDone = i < done;
              const isNow = i === done;
              return (
                <li key={n} className="flex items-center justify-between text-[10.5px]">
                  <span className="flex items-center gap-2">
                    <span className="grid h-3 w-3 place-items-center">{isDone ? <Tick /> : <span className={`h-1.5 w-1.5 rounded-full ${isNow ? "bg-gold" : "bg-line-strong"}`} />}</span>
                    <span className={isDone ? "text-ink" : isNow ? "text-ink" : "text-muted"}>{n}</span>
                  </span>
                  <AnimatePresence>{isDone && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="tabular text-muted">{ms[i]}</motion.span>}</AnimatePresence>
                </li>
              );
            })}
          </ol>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Toast({ t }: { t: number }) {
  const show = t >= T.toast && t < T.inquiriesPage2;
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="lit absolute flex items-center gap-2.5 rounded-lg px-3.5 py-2.5" style={{ right: 28, bottom: 24 }} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.4, ease }}>
          <Tick />
          <div className="text-[11px]">
            <span className="font-medium">Confirmed.</span> <span className="text-muted">Brief sent to Dana Whitfield with your name on it.</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */

function Inquiries({ t }: { t: number }) {
  const second = t >= T.inquiriesPage2;
  const rowIn = t >= T.rowAppears;
  const selected = t >= T.rowSelected;
  const conflictRowIn = second && t >= T.row2;
  const conflictSelected = second && t >= 42.95;
  const rows = [
    { id: "aster", company: "Aster Foundation", sub: "Gala · Grand Ballroom · Dec 3 · 300 guests", status: "Conflict", kind: "bad" as const, show: conflictRowIn, selected: conflictSelected, age: "now" },
    { id: "halcyon", company: "Halcyon Capital", sub: "Annual dinner · Grand Ballroom · Dec 3 · 320 guests", status: t >= T.prepared ? "Prepared" : "New", kind: (t >= T.prepared ? "action" : "new") as "action" | "new", show: rowIn, selected: selected && !conflictSelected, age: second ? "22m" : "now" },
    { id: "vale", company: "Vale Weddings", sub: "Engagement party · The Terrace · Dec 1 · 80 guests", status: "New", kind: "new" as const, show: true, selected: false, age: "2h" },
    { id: "lumen", company: "Lumen Health", sub: "Product launch · Marble Room · Dec 9 · guests missing", status: "Needs review", kind: "warn" as const, show: true, selected: false, age: "1d" },
    { id: "crest", company: "Crestline Pharma", sub: "Three-day training · Library · Dec 27", status: "Needs review", kind: "warn" as const, show: true, selected: false, age: "1d" },
    { id: "ferro", company: "Ferro & Sons", sub: "Retirement reception · The Terrace · Dec 15 · 90 guests", status: "New", kind: "new" as const, show: true, selected: false, age: "2d" },
  ];
  const visible = rows.filter((r) => r.show);
  return (
    <>
      {/* list */}
      <At x={0} y={0} w={300} h={FRAME_H} className="border-r border-line bg-canvas-deep/40">
        <At x={24} y={30}>
          <div className="text-[22px] leading-none font-medium" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>
            Inquiries
          </div>
        </At>
        <At x={24} y={64} w={252}>
          <div className="flex items-center gap-3 border-b border-line pb-2 text-[10.5px]">
            <span className="font-medium">All <span className="tabular text-muted">{visible.length}</span></span>
            <span className="text-muted">New <span className="tabular">{visible.filter((r) => r.status === "New").length}</span></span>
            <span className="text-muted">Needs review <span className="tabular">2</span></span>
            {second && <span className="text-bad">Conflicts <span className="tabular">1</span></span>}
          </div>
        </At>
        <div className="absolute left-0 right-0" style={{ top: 100 }}>
          <AnimatePresence initial={false}>
            {visible.map((r) => (
              <motion.div
                key={r.id}
                layout
                initial={{ opacity: 0, x: -14, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 64, backgroundColor: r.selected ? "var(--paper)" : "rgba(0,0,0,0)" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.45, ease }}
                className="relative overflow-hidden border-b border-line px-6"
              >
                {r.selected && <motion.span layoutId="rowbar" className="absolute inset-y-0 left-0 w-0.5 bg-gold" />}
                <div className="flex h-16 flex-col justify-center">
                  <div className="flex items-center justify-between">
                    <span className="text-[11.5px] font-medium">{r.company}</span>
                    <span className="tabular text-[9.5px] text-muted">{r.age}</span>
                  </div>
                  <div className="mt-0.5 truncate text-[9.5px] text-muted">{r.sub}</div>
                  <div className="mt-1 flex items-center gap-1.5 text-[9.5px] text-muted">
                    <Dot kind={r.kind} />
                    {r.status}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </At>

      {/* detail */}
      {!second && <HalcyonDetail t={t} />}
      {second && <AsterDetail t={t} />}
    </>
  );
}

const emailLines = [
  ["Hello Sam,"],
  ["We would like to hold our ", { k: 1, s: "annual dinner" }, " in the ", { k: 2, s: "Grand Ballroom" }, " again this year, on ", { k: 0, s: "Thursday 3 December" }, ", from 6 to 11 pm."],
  ["We expect ", { k: 1, s: "around 320 guests" }, ". We would like a ", { k: 3, s: "seated dinner with an open bar" }, ", a projector and two microphones for the speeches."],
  ["Could you confirm availability and send the package?"],
  ["Best, Dana Whitfield · Halcyon Capital"],
];

/** Yellow sweep behind a phrase, drawn when its field is lifted out. */
function Hl({ t, at, children }: { t: number; at: number; children: React.ReactNode }) {
  const p = easeOut(prog(t, at, at + 0.5));
  return (
    <span className="relative">
      <span className="absolute inset-y-[-1px] left-0 rounded-sm bg-gold-faint" style={{ width: `${p * 100}%` }} aria-hidden />
      <span className="relative">{children}</span>
    </span>
  );
}

function Field({ label, value, t, from, to, highlightAt }: { label: string; value: string; t: number; from: number; to: number; highlightAt?: number }) {
  const text = from === 0 ? value : typed(t, from, to, value);
  const typing = text.length > 0 && text.length < value.length;
  const lifted = highlightAt !== undefined && t >= highlightAt && t < highlightAt + 0.7;
  return (
    <div className="flex items-baseline justify-between border-b border-line py-[5px] text-[10.5px]">
      <span className="text-muted">{label}</span>
      <motion.span animate={{ color: lifted ? "var(--gold-text)" : "var(--ink)" }} className="tabular text-right">
        {text}
        {typing && <span className="ms-px inline-block h-3 w-px translate-y-0.5 bg-ink" />}
        {text.length === 0 && <span className="text-faint">—</span>}
      </motion.span>
    </div>
  );
}

function HalcyonDetail({ t }: { t: number }) {
  const show = t >= T.detailAppears;
  const h = T.highlight;
  const checking = t >= T.checkStart && t < T.checkDone;
  const available = t >= T.checkDone;
  const prepared = t >= T.prepared;
  return (
    <Appear show={show} x={300} y={0} w={FRAME_W - SIDEBAR_W - 300} h={FRAME_H} from={0}>
      <div className="absolute inset-0">
        <At x={28} y={28}>
          <div className="flex items-center gap-2 text-[10px] text-muted">
            <span>Inquiries</span><span>›</span><span className="text-ink">Halcyon Capital</span>
          </div>
          <div className="mt-1.5 flex items-center gap-2 text-[10px] text-muted">
            <Dot kind={prepared ? "action" : "new"} />
            <span>{prepared ? "Prepared · waiting on you" : "New"}</span>
            <span>·</span><span>Received 9:30 am</span>
            <span>·</span><span>Owner: Sam Okoro (account)</span>
          </div>
        </At>
        <At x={28} y={76}>
          <div className="text-[28px] leading-none font-medium" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>
            Annual dinner
          </div>
          <div className="mt-1.5 text-[11px] text-muted">Halcyon Capital · Dana Whitfield · dana@halcyon.com</div>
        </At>

        {/* recommendation line */}
        <At x={28} y={136} w={624}>
          <AnimatePresence mode="wait">
            <motion.div key={t >= T.recommend ? "rec" : checking ? "chk" : "read"} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="text-[11.5px]">
              {t >= T.recommend ? (
                <span><span className="font-medium">Prepare the booking and send the brief.</span> <span className="text-muted">The room is free, the account is Sam's, and the request is complete.</span></span>
              ) : checking ? (
                <span className="text-muted">Checking the Grand Ballroom for Thursday 3 December…</span>
              ) : (
                <span className="text-muted">Reading the request…</span>
              )}
            </motion.div>
          </AnimatePresence>
        </At>

        {/* original message */}
        <At x={28} y={176} w={300}>
          <Label>Original message</Label>
          <div className="mt-2 space-y-2 text-[10.5px] leading-[1.55] text-ink-soft">
            {emailLines.map((line, li) => (
              <p key={li}>
                {line.map((part, pi) => (typeof part === "string" ? <span key={pi}>{part}</span> : <Hl key={pi} t={t} at={h[part.k]}>{part.s}</Hl>))}
              </p>
            ))}
          </div>
        </At>

        {/* booking request */}
        <At x={352} y={176} w={300}>
          <div className="flex items-center justify-between">
            <Label>Booking request</Label>
            <span className="text-[9.5px] text-muted">Edit</span>
          </div>
          <div className="mt-1">
            <Field label="Customer" value="Dana Whitfield" t={t} from={0} to={0} />
            <Field label="Company" value="Halcyon Capital" t={t} from={0} to={0} />
            <Field label="Date" value="Thu 3 Dec 2026" t={t} from={h[0]} to={h[0] + 0.7} highlightAt={h[0]} />
            <Field label="Time" value="6 – 11 pm" t={t} from={h[0] + 0.3} to={h[0] + 0.8} highlightAt={h[0]} />
            <Field label="Guests" value="320" t={t} from={h[1]} to={h[1] + 0.4} highlightAt={h[1]} />
            <Field label="Venue" value="Grand Ballroom" t={t} from={h[2]} to={h[2] + 0.6} highlightAt={h[2]} />
            <Field label="Catering" value="Seated dinner, open bar" t={t} from={h[3]} to={h[3] + 0.8} highlightAt={h[3]} />
            <Field label="AV" value="Projector, two mics" t={t} from={h[3] + 0.5} to={h[3] + 1.1} highlightAt={h[3]} />
          </div>
        </At>

        {/* availability */}
        <At x={28} y={420} w={624} h={46}>
          <AnimatePresence mode="wait">
            {checking && (
              <motion.div key="checking" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-full items-center gap-3 rounded-md border border-line px-3.5 text-[11px]">
                <span className="h-3 w-3 animate-spin rounded-full border-[1.5px] border-line-strong border-t-royal-bright" />
                <span className="text-muted">Checking Grand Ballroom · Thu 3 Dec · 6 – 11 pm against the calendar</span>
                <span className="ms-auto tabular text-[9.5px] text-muted">{(prog(t, T.checkStart, T.checkDone) * 0.4).toFixed(2)}s</span>
              </motion.div>
            )}
            {available && (
              <motion.div key="ok" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35, ease }} className="flex h-full items-center gap-3 rounded-md border border-good/40 bg-good-soft px-3.5 text-[11px]">
                <Tick />
                <span><span className="font-medium text-good">Available.</span> <span className="text-ink-soft">Grand Ballroom is free on Thu 3 Dec. Nearest booking: Lumen Health, Dec 9.</span></span>
                <span className="ms-auto tabular text-[9.5px] text-muted">0.4s</span>
              </motion.div>
            )}
          </AnimatePresence>
        </At>

        {/* actions */}
        <Appear show={t >= T.recommend} x={28} y={490} w={624}>
          <div className="flex items-center gap-2">
            <motion.span animate={prepared ? { backgroundColor: "var(--good-soft)", color: "var(--good)" } : { backgroundColor: "var(--royal)", color: "var(--on-royal)" }} className="inline-flex h-[30px] w-[148px] items-center justify-center rounded-md text-[11px] font-medium" style={{ marginLeft: 0 }}>
              {prepared ? "Booking prepared" : "Prepare booking"}
            </motion.span>
            <span className="inline-flex h-[30px] items-center rounded-md border border-line-strong px-3 text-[11px]">Assign</span>
            <span className="inline-flex h-[30px] items-center rounded-md border border-line-strong px-3 text-[11px]">Decline</span>
            <span className="ms-auto text-[10px] text-muted">Sends nothing until you say so</span>
          </div>
        </Appear>

        {/* thread + calendar strip */}
        <At x={28} y={548} w={300}>
          <Label>Email thread</Label>
          <div className="mt-2 space-y-2 text-[10.5px]">
            <div className="flex items-start gap-2"><Dot kind="muted" /><div><div><span className="text-ink">Dana Whitfield</span> <span className="text-muted">· 9:30 am</span></div><div className="text-muted">Annual dinner, 3 December</div></div></div>
            <AnimatePresence>
              {t >= T.ackSent && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-2"><Dot kind="good" /><div><div><span className="text-ink">Revora, for Sam</span> <span className="text-muted">· 9:31 am · Acknowledgment · delivered</span></div><div className="text-muted">Thank you for your inquiry. Sam Okoro will be in touch shortly.</div></div></motion.div>
              )}
              {t >= T.replyDrafted && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-2"><Dot kind="action" /><div><div><span className="text-ink">Draft for Sam</span> <span className="text-muted">· waiting to send</span></div><div className="text-muted">Dana, the Ballroom is free on the 3rd. Package attached, held for you until Friday.</div></div></motion.div>
              )}
            </AnimatePresence>
          </div>
        </At>
        <At x={352} y={548} w={300}>
          <Label>On the calendar</Label>
          <div className="mt-2 grid grid-cols-7 gap-1 text-[9px]">
            {["M 30", "T 1", "W 2", "T 3", "F 4", "S 5", "S 6"].map((d, i) => (
              <div key={d} className="rounded-sm border border-line p-1" style={{ height: 54 }}>
                <div className="text-muted">{d}</div>
                {i === 3 && (
                  <AnimatePresence>
                    {t >= T.calendarStrip && (
                      <motion.div initial={{ opacity: 0, scaleY: 0.6 }} animate={{ opacity: 1, scaleY: 1 }} transition={{ duration: 0.4, ease }} className="mt-1 origin-top rounded-sm border border-dashed border-action bg-action-soft px-1 py-0.5 text-[8px] leading-tight text-action">
                        Halcyon · 6 – 11 pm<br />prepared
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
                {i === 1 && <div className="mt-1 rounded-sm bg-royal px-1 py-0.5 text-[8px] leading-tight text-on-royal">Orion 9 – 12</div>}
              </div>
            ))}
          </div>
          <div className="mt-1.5 text-[9.5px] text-muted">Grand Ballroom · prepared slots are dashed until confirmed</div>
        </At>
      </div>
    </Appear>
  );
}

function AsterDetail({ t }: { t: number }) {
  const show = t >= T.detail2;
  const conflict = t >= T.conflictShown;
  const sug = t >= T.suggestion;
  const sent = t >= T.offerSent;
  return (
    <Appear show={show} x={300} y={0} w={FRAME_W - SIDEBAR_W - 300} h={FRAME_H} from={0}>
      <div className="absolute inset-0">
        <At x={28} y={28}>
          <div className="flex items-center gap-2 text-[10px] text-muted"><span>Inquiries</span><span>›</span><span className="text-ink">Aster Foundation</span></div>
          <div className="mt-1.5 flex items-center gap-2 text-[10px] text-muted"><Dot kind="bad" /><span className="text-bad">Conflict</span><span>·</span><span>Received 9:48 am</span><span>·</span><span>Unassigned</span></div>
        </At>
        <At x={28} y={76}>
          <div className="text-[28px] leading-none font-medium" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>Gala</div>
          <div className="mt-1.5 text-[11px] text-muted">Aster Foundation · Priya Nair · priya@aster.org</div>
        </At>
        <At x={28} y={136} w={624}>
          <div className="text-[11.5px]">
            {conflict ? (
              <span><span className="font-medium">Two requests want the Grand Ballroom on Dec 3.</span> <span className="text-muted">Halcyon Capital was confirmed at 9:46. Offer Aster the Marble Room, or ask Priya about another date.</span></span>
            ) : (
              <span className="text-muted">Checking the Grand Ballroom for Thursday 3 December…</span>
            )}
          </div>
        </At>
        <At x={28} y={176} w={300}>
          <Label>Original message</Label>
          <div className="mt-2 space-y-2 text-[10.5px] leading-[1.55] text-ink-soft">
            <p>Dear events team,</p>
            <p>Our foundation would like to host its winter gala in the Grand Ballroom on 3 December, 5 to 10 pm, for about 300 guests, with a plated dinner and a stage for the auction.</p>
            <p>Is the room available? We can be flexible on the room if needed.</p>
            <p>Kind regards, Priya Nair</p>
          </div>
        </At>
        <At x={352} y={176} w={300}>
          <Label>Booking request</Label>
          <div className="mt-1">
            <Field label="Customer" value="Priya Nair" t={t} from={0} to={0} />
            <Field label="Company" value="Aster Foundation" t={t} from={0} to={0} />
            <Field label="Date" value="Thu 3 Dec 2026" t={t} from={0} to={0} />
            <Field label="Time" value="5 – 10 pm" t={t} from={0} to={0} />
            <Field label="Guests" value="300" t={t} from={0} to={0} />
            <Field label="Venue" value="Grand Ballroom" t={t} from={0} to={0} />
            <Field label="Catering" value="Plated dinner" t={t} from={0} to={0} />
            <Field label="AV" value="Stage, auction" t={t} from={0} to={0} />
          </div>
        </At>
        <At x={28} y={420} w={624} h={46}>
          <AnimatePresence mode="wait">
            {!conflict && (
              <motion.div key="chk" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-full items-center gap-3 rounded-md border border-line px-3.5 text-[11px]">
                <span className="h-3 w-3 animate-spin rounded-full border-[1.5px] border-line-strong border-t-royal-bright" />
                <span className="text-muted">Checking Grand Ballroom · Thu 3 Dec · 5 – 10 pm against the calendar</span>
              </motion.div>
            )}
            {conflict && (
              <motion.div key="bad" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35, ease }} className="flex h-full items-center gap-3 rounded-md border border-bad/40 bg-bad-soft px-3.5 text-[11px]">
                <Dot kind="bad" />
                <span><span className="font-medium text-bad">Conflict.</span> <span className="text-ink-soft">Grand Ballroom is taken that evening: Halcyon Capital, annual dinner, 6 – 11 pm, confirmed.</span></span>
              </motion.div>
            )}
          </AnimatePresence>
        </At>
        <Appear show={sug} x={28} y={482} w={624}>
          <div className="lit flex items-center gap-4 rounded-lg p-3.5">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-gold-faint text-gold-text">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6" /></svg>
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[11.5px] font-medium">Marble Room is free on Dec 3</div>
              <div className="text-[10px] text-muted">Seats 160 · divisible · 300 guests would need the Ballroom or a second date. Priya said the room is flexible.</div>
            </div>
            <motion.span animate={sent ? { backgroundColor: "var(--good-soft)", color: "var(--good)" } : { backgroundColor: "var(--royal)", color: "var(--on-royal)" }} className="inline-flex h-[30px] w-[150px] shrink-0 items-center justify-center rounded-md text-[11px] font-medium" style={{ position: "absolute", right: 14, top: 24 }}>
              {sent ? "Offer sent · 9:52" : "Offer Marble Room"}
            </motion.span>
          </div>
        </Appear>
        <Appear show={sent} x={28} y={566} w={624}>
          <div className="flex items-start gap-2 text-[10.5px]"><Dot kind="good" /><div><div><span className="text-ink">Revora, for Sam</span> <span className="text-muted">· 9:52 am · Offer · delivered</span></div><div className="text-muted">Priya, the Ballroom is taken on the 3rd. The Marble Room is free that evening, or the Ballroom on the 4th or 10th. Which would you like?</div></div></div>
        </Appear>
      </div>
    </Appear>
  );
}

/* ------------------------------------------------------------------ */

function Calendar({ t }: { t: number }) {
  const rooms = ["Grand Ballroom", "Marble Room", "Boardroom", "Library", "The Terrace", "Chef's Table"];
  const days = ["Mon 30", "Tue 1", "Wed 2", "Thu 3", "Fri 4", "Sat 5", "Sun 6"];
  const confirmed = t >= T.confirmed;
  const dialog = t >= T.dialog && t < T.confirmed;
  const colX = (i: number) => 140 + i * 120;
  return (
    <>
      <At x={28} y={30}>
        <div className="text-[22px] leading-none font-medium" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>November 30 – December 6</div>
        <div className="mt-1.5 flex items-center gap-3 text-[10px] text-muted"><span>Week</span><span>·</span><span>All rooms</span><span>·</span><span className="flex items-center gap-1"><span className="inline-block h-2 w-2 rounded-sm bg-royal" /> Confirmed</span><span className="flex items-center gap-1"><span className="inline-block h-2 w-2 rounded-sm border border-dashed border-action" /> Prepared by Revora</span></div>
      </At>
      <At x={700} y={34}>
        <span className="rounded-md border border-line-strong px-3 py-1.5 text-[10.5px]">Approve all · 1</span>
      </At>
      {days.map((d, i) => (
        <At key={d} x={colX(i)} y={92} w={120}>
          <div className={`text-[10px] ${i === 1 ? "text-ink" : "text-muted"}`}>{d}</div>
        </At>
      ))}
      {rooms.map((r, ri) => (
        <div key={r}>
          <At x={28} y={120 + ri * 80} w={110} h={80} className="border-t border-line">
            <div className="pt-2 text-[10.5px]">{r}</div>
            <div className="text-[9px] text-muted">{["Capacity 420", "Capacity 160", "Capacity 18", "Capacity 40", "Capacity 120", "Capacity 14"][ri]}</div>
          </At>
          {days.map((d, i) => (
            <At key={d} x={colX(i)} y={120 + ri * 80} w={120} h={80} className="border-t border-l border-line" />
          ))}
        </div>
      ))}
      {/* existing bookings */}
      <At x={colX(1) + 6} y={120 + 80 + 8} w={108} h={30} className="rounded-sm bg-royal px-1.5 py-1 text-[9px] leading-tight text-on-royal">Orion Legal<br />Partners' briefing · 9 – 12</At>
      <At x={colX(2) + 6} y={120 + 160 + 8} w={108} h={30} className="rounded-sm bg-royal px-1.5 py-1 text-[9px] leading-tight text-on-royal">Northwind<br />Board meeting · 9 – 5</At>
      <At x={colX(1) + 6} y={120 + 320 + 8} w={108} h={30} className="rounded-sm bg-royal px-1.5 py-1 text-[9px] leading-tight text-on-royal">Vale Weddings<br />Engagement · 6 – 9 pm</At>
      {/* the prepared card */}
      <At x={colX(3) + 6} y={128} w={108} h={64}>
        <motion.div
          animate={confirmed ? { backgroundColor: "var(--royal)", color: "var(--on-royal)", borderColor: "var(--royal)", borderStyle: "solid" } : { backgroundColor: "var(--action-soft)", color: "var(--action)", borderColor: "var(--action)", borderStyle: "dashed" }}
          transition={{ duration: 0.5 }}
          className="h-full rounded-sm border px-1.5 py-1 text-[9px] leading-tight"
        >
          <div className="font-medium">Halcyon Capital</div>
          <div>Annual dinner · 6 – 11 pm</div>
          <div className="mt-1 opacity-80">{confirmed ? "Confirmed · $48,200" : "Prepared by Revora"}</div>
        </motion.div>
      </At>
      {/* dialog */}
      <AnimatePresence>
        {dialog && (
          <>
            <motion.div key="scrim" className="absolute inset-0 bg-ink/20" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} />
            <motion.div key="dlg" className="lit absolute rounded-lg p-5" style={{ left: 330, top: 230, width: 320, height: 250 }} initial={{ opacity: 0, scale: 0.96, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.2 } }} transition={{ duration: 0.35, ease }}>
              <Label>Confirm booking</Label>
              <div className="mt-1.5 text-[18px] leading-tight font-medium" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>Halcyon Capital · Annual dinner</div>
              <div className="mt-2 space-y-1 text-[10.5px]">
                <div className="flex justify-between"><span className="text-muted">Room</span><span>Grand Ballroom</span></div>
                <div className="flex justify-between"><span className="text-muted">When</span><span>Thu 3 Dec · 6 – 11 pm</span></div>
                <div className="flex justify-between"><span className="text-muted">Guests</span><span className="tabular">320</span></div>
                <div className="flex justify-between"><span className="text-muted">Value</span><span className="tabular">$48,200</span></div>
              </div>
              <p className="mt-2.5 text-[10px] leading-relaxed text-muted">Sends the brief to Dana Whitfield with your name on it and marks the room as booked.</p>
              <div className="absolute flex gap-2" style={{ right: 20, bottom: 20 }}>
                <span className="inline-flex h-[30px] items-center rounded-md border border-line-strong px-3 text-[11px]">Not yet</span>
                <span className="inline-flex h-[30px] w-[90px] items-center justify-center rounded-md bg-royal text-[11px] font-medium text-on-royal">Confirm</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
