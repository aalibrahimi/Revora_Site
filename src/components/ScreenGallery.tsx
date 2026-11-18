"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/** The abstract shape of each screen, as rows of blocks (width fractions). */
const shapes: Record<string, number[][]> = {
  Dashboard: [[0.2, 0.2, 0.2, 0.2, 0.2], [0.6, 0.4], [0.6, 0.4], [1]],
  Inquiries: [[0.3, 0.7], [0.3, 0.35, 0.35], [0.3, 0.35, 0.35], [0.3, 0.7]],
  Calendar: [[1], [0.14, 0.12, 0.12, 0.12, 0.12, 0.12, 0.12, 0.12], [0.14, 0.86], [0.14, 0.86], [0.14, 0.86]],
  Sales: [[0.25, 0.25, 0.25, 0.25], [0.65, 0.35], [1], [1]],
  Bookings: [[0.25, 0.25, 0.25, 0.25], [1], [1], [1], [1]],
  Customers: [[0.25, 0.25, 0.25, 0.25], [1], [1], [1], [1]],
  Venues: [[0.25, 0.25, 0.25, 0.25], [0.33, 0.33, 0.34], [0.33, 0.33, 0.34]],
  Sent: [[0.25, 0.25, 0.25, 0.25], [1], [1], [1]],
  Activity: [[1], [1], [1], [1], [1]],
  Settings: [[0.25, 0.75], [0.25, 0.75], [0.25, 0.75]],
};

/**
 * The list of screens; picking one shows its outline and description.
 *
 * @param props.screens  Name and description per screen.
 */
export function ScreenGallery({ screens }: { screens: { name: string; body: string }[] }) {
  const [active, setActive] = useState(0);
  const s = screens[active];
  const rows = shapes[s.name] ?? shapes.Dashboard;
  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
      <ul className="grid grid-cols-2 gap-1 self-start lg:grid-cols-1">
        {screens.map((sc, i) => (
          <li key={sc.name}>
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`relative flex w-full items-center justify-between rounded-md px-4 py-2.5 text-start text-[15px] transition-colors ${i === active ? "text-ink" : "text-muted hover:text-ink"}`}
            >
              {i === active && <motion.span layoutId="screen-pill" className="absolute inset-0 rounded-md bg-canvas-deep" transition={{ type: "spring", stiffness: 400, damping: 36 }} />}
              <span className="relative">{sc.name}</span>
              <span className="tabular relative text-[11px] text-faint" dir="ltr">
                {String(i + 1).padStart(2, "0")}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="lit overflow-hidden rounded-xl">
        <div dir="ltr" className="flex h-[300px] sm:h-[340px]">
          <div className="royal w-[22%] p-3">
            <div className="mb-4 text-[9px] font-semibold tracking-[0.4em] text-on-royal">REVORA</div>
            {screens.map((sc, i) => (
              <div key={sc.name} className={`mb-1 h-1.5 rounded-sm ${i === active ? "bg-gold" : "bg-white/15"}`} style={{ width: `${55 + ((i * 17) % 35)}%` }} />
            ))}
          </div>
          <div className="relative flex-1 p-4">
            <AnimatePresence mode="wait">
              <motion.div key={s.name} className="flex h-full flex-col gap-2" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>
                <div className="mb-1 h-3 w-1/3 rounded-sm bg-ink/70" />
                {rows.map((r, ri) => (
                  <div key={ri} className="flex flex-1 gap-2">
                    {r.map((w, wi) => (
                      <motion.div key={wi} className="rounded-md border border-line bg-canvas-deep/70" style={{ flexBasis: `${w * 100}%` }} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.05 * (ri + wi), duration: 0.35 }} />
                    ))}
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="border-t border-line px-6 py-5">
          <AnimatePresence mode="wait">
            <motion.div key={s.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <div className="text-lg font-medium">{s.name}</div>
              <p className="mt-1 text-[15px] leading-relaxed text-muted">{s.body}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
