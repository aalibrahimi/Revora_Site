"use client";

import { motion } from "motion/react";
import type { Dictionary } from "@/i18n";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * The six pipeline steps as a line that draws itself when scrolled into view.
 *
 * @param props.steps  The steps, from the "how it works" copy.
 * @param props.title  Optional heading shown above.
 */
export function PipelineStrip({ steps, title }: { steps: Dictionary["how"]["steps"]; title?: string }) {
  return (
    <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, margin: "-100px 0px" }}>
      {title && <p className="eyebrow mb-8 text-center">{title}</p>}
      <div className="relative">
        {/* the line */}
        <motion.div
          aria-hidden
          className="absolute top-4 hidden h-px origin-left bg-gradient-to-r from-gold via-gold-soft to-line-strong lg:block rtl:origin-right"
          style={{ insetInlineStart: "8.3%", width: "83.4%" }}
          variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 1.4, ease } } }}
        />
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
          {steps.map((s, i) => (
            <motion.li
              key={s.k}
              className="relative lg:text-center"
              variants={{ hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease, delay: 0.15 + i * 0.18 } } }}
            >
              <div className="flex items-center gap-3 lg:flex-col lg:gap-4">
                <motion.span
                  className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold bg-canvas text-[11px] font-semibold text-gold-text"
                  variants={{ hidden: { scale: 0.6 }, shown: { scale: 1, transition: { type: "spring", stiffness: 260, damping: 18, delay: 0.2 + i * 0.18 } } }}
                >
                  {i + 1}
                </motion.span>
                <span className="text-[15px] font-medium text-ink">{s.k}</span>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted lg:mt-3">{s.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </motion.div>
  );
}
