"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";

/** Where "Sign in" goes: the app's sign-in page, set per deployment. */
export const signInHref = process.env.NEXT_PUBLIC_APP_URL ?? "#";

/**
 * Page width wrapper with the side gutter.
 *
 * @param props.children   Content.
 * @param props.className  Extra classes.
 */
export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** The wordmark: tracked serif, as in the app's sidebar. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display text-[1.05rem] font-semibold tracking-[0.42em] ${className}`} style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>
      REVORA
    </span>
  );
}

const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
};

/**
 * Fades and rises its children when they scroll into view.
 *
 * @param props.children   Content.
 * @param props.className  Extra classes.
 * @param props.delay      Seconds to wait before starting.
 * @param props.as         The element to render; a div by default.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-80px 0px" }}
      variants={{
        hidden: revealVariants.hidden,
        shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut, delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggers the reveal of its direct children (each child must be a
 * `motion` element using `revealVariants`, or use `<Item>`).
 *
 * @param props.children   The items.
 * @param props.className  Extra classes.
 * @param props.gap        Seconds between children.
 */
export function Stagger({ children, className = "", gap = 0.08 }: { children: React.ReactNode; className?: string; gap?: number }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-60px 0px" }}
      transition={{ staggerChildren: gap }}
    >
      {children}
    </motion.div>
  );
}

/**
 * One staggered item inside `<Stagger>`.
 *
 * @param props.children   Content.
 * @param props.className  Extra classes.
 */
export function Item({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={revealVariants}>
      {children}
    </motion.div>
  );
}

/**
 * Section heading: eyebrow, serif title, optional lead.
 *
 * @param props.eyebrow  The small tracked label.
 * @param props.title    The serif title.
 * @param props.lead     A sentence or two under it.
 * @param props.align    "start" (default) or "center".
 */
export function Heading({ eyebrow, title, lead, align = "start" }: { eyebrow: string; title: string; lead?: string; align?: "start" | "center" }) {
  const center = align === "center";
  return (
    <Reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display mt-3 text-3xl sm:text-4xl md:text-[2.75rem]">{title}</h2>
      <div className={`rule mt-5 ${center ? "mx-auto" : ""}`} />
      {lead && <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{lead}</p>}
    </Reveal>
  );
}

/**
 * A button or link in the house styles.
 *
 * @param props.href       Where it goes; renders a Link when set.
 * @param props.variant    "primary" (royal), "gold", "ghost" (outlined) or "link".
 * @param props.children   Label.
 * @param props.className  Extra classes.
 * @param props.onClick    Click handler when it is a button.
 * @param props.external   Open in a new tab.
 */
export function Button({
  href,
  variant = "primary",
  children,
  className = "",
  onClick,
  external,
}: {
  href?: string;
  variant?: "primary" | "gold" | "ghost" | "link";
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  external?: boolean;
}) {
  const reduce = useReducedMotion();
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-medium transition-[background-color,color,border-color,box-shadow] duration-300";
  const styles = {
    primary: "royal text-on-royal shadow-[0_12px_30px_-16px_rgba(21,39,95,.9)] hover:brightness-110 dark:shadow-[0_12px_30px_-14px_rgba(59,95,179,.8)]",
    gold: "bg-gold text-[#1a1304] hover:bg-gold-soft",
    ghost: "border border-line-strong text-ink hover:border-ink hover:bg-canvas-deep",
    link: "px-0 py-0 text-ink underline-offset-4 hover:underline",
  }[variant];
  const inner = (
    <>
      <span>{children}</span>
      {variant !== "link" && (
        <span aria-hidden className={`inline-block transition-transform duration-300 ${reduce ? "" : "group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"}`}>
          <Arrow />
        </span>
      )}
    </>
  );
  if (href) {
    const ext = external || href.startsWith("http");
    return (
      <Link href={href} className={`${base} ${styles} ${className}`} target={ext ? "_blank" : undefined} rel={ext ? "noreferrer" : undefined}>
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={`${base} ${styles} ${className}`}>
      {inner}
    </button>
  );
}

/** A small arrow that flips for right-to-left layouts. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className={`rtl:-scale-x-100 ${className}`} aria-hidden>
      <path d="M3 8h9m0 0L8.5 4.5M12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * A thin gold-and-line divider.
 *
 * @param props.className  Extra classes.
 */
export function Divider({ className = "" }: { className?: string }) {
  return <div className={`h-px w-full bg-line ${className}`} />;
}
