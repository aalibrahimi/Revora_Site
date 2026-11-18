"use client";

import { motion } from "motion/react";

/**
 * A small animated map of the services: the app in the middle, email and
 * identity above, database and classifier below, the property system at
 * the edge. Connectors draw themselves when scrolled into view.
 */
export function SystemMap() {
  const draw = { hidden: { pathLength: 0, opacity: 0 }, shown: (i: number) => ({ pathLength: 1, opacity: 1, transition: { duration: 1.1, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] as const } }) };
  const pop = { hidden: { opacity: 0, scale: 0.9 }, shown: (i: number) => ({ opacity: 1, scale: 1, transition: { duration: 0.5, delay: 0.1 + i * 0.12 } }) };
  const nodes = [
    { id: "app", x: 230, y: 150, w: 160, h: 56, label: "Revora", sub: "Next.js · Vercel", royal: true },
    { id: "email", x: 20, y: 30, w: 140, h: 48, label: "Email", sub: "your domain" },
    { id: "identity", x: 460, y: 30, w: 140, h: 48, label: "Identity", sub: "sign-in, SSO" },
    { id: "db", x: 20, y: 270, w: 140, h: 48, label: "Database", sub: "Postgres, per property" },
    { id: "ml", x: 460, y: 270, w: 140, h: 48, label: "Classifier", sub: "Rust service" },
    { id: "pms", x: 230, y: 300, w: 160, h: 48, label: "Property system", sub: "planned", dashed: true },
  ];
  const links = [
    "M160 54 C 200 54, 230 120, 250 150",
    "M460 54 C 420 54, 390 120, 370 150",
    "M160 294 C 200 294, 230 230, 250 206",
    "M460 294 C 420 294, 390 230, 370 206",
    "M310 206 L 310 300",
    "M160 294 L 20 294",
  ];
  return (
    <motion.svg viewBox="0 0 620 370" className="h-auto w-full" initial="hidden" whileInView="shown" viewport={{ once: true, margin: "-80px 0px" }} aria-hidden>
      {links.slice(0, 5).map((d, i) => (
        <motion.path key={d} d={d} fill="none" stroke={i === 4 ? "var(--faint)" : "var(--gold)"} strokeWidth="1.4" strokeDasharray={i === 4 ? "4 4" : undefined} variants={draw} custom={i} />
      ))}
      {nodes.map((n, i) => (
        <motion.g key={n.id} variants={pop} custom={i} style={{ transformOrigin: `${n.x + n.w / 2}px ${n.y + n.h / 2}px` }}>
          <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="8" fill={n.royal ? "var(--royal)" : "var(--paper)"} stroke={n.royal ? "var(--royal)" : n.dashed ? "var(--line-strong)" : "var(--line-strong)"} strokeDasharray={n.dashed ? "4 3" : undefined} />
          <text x={n.x + n.w / 2} y={n.y + 22} textAnchor="middle" fontSize="14" fontWeight="600" fill={n.royal ? "var(--on-royal)" : "var(--ink)"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>
            {n.label}
          </text>
          <text x={n.x + n.w / 2} y={n.y + 39} textAnchor="middle" fontSize="11" fill={n.royal ? "var(--on-royal-muted)" : "var(--muted)"} style={{ fontFamily: "var(--font-inter), sans-serif" }}>
            {n.sub}
          </text>
        </motion.g>
      ))}
    </motion.svg>
  );
}
