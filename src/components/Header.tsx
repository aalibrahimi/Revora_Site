"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { Wordmark, signInHref } from "./ui";

/**
 * The site header: wordmark, three links, language and theme switches, Sign in.
 * Turns from transparent to frosted paper once the page scrolls.
 *
 * @param props.locale  The current locale, for building links.
 * @param props.t       Navigation copy.
 */
export function Header({ locale, t }: { locale: Locale; t: Dictionary["nav"] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  useEffect(() => setOpen(false), [pathname]);

  const other: Locale = locale === "en" ? "ar" : "en";
  const rest = pathname.replace(/^\/(en|ar)(?=\/|$)/, "");
  const otherHref = `/${other}${rest}`;
  const links = [
    { href: `/${locale}/product`, label: t.product },
    { href: `/${locale}/how-it-works`, label: t.how },
    { href: `/${locale}/pricing`, label: t.pricing },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <motion.div
        className="border-b"
        animate={{
          backgroundColor: scrolled ? "color-mix(in srgb, var(--canvas) 82%, transparent)" : "rgba(0,0,0,0)",
          borderColor: scrolled ? "var(--line)" : "rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.35 }}
        style={{ backdropFilter: scrolled ? "blur(14px) saturate(1.3)" : "none" }}
      >
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href={`/${locale}`} className="flex items-center gap-3 text-ink" aria-label="Revora">
            <span className="block h-5 w-px bg-gold" aria-hidden />
            <Wordmark />
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {links.map((l) => {
              const active = pathname.startsWith(l.href);
              return (
                <Link key={l.href} href={l.href} className="relative py-2 text-sm text-muted transition-colors hover:text-ink">
                  <span className={active ? "text-ink" : ""}>{l.label}</span>
                  {active && <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-px bg-gold" />}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Link href={otherHref} hrefLang={other} className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-ink" aria-label={t.languageLabel}>
              {t.language}
            </Link>
            <ThemeToggle light={t.lightMode} dark={t.darkMode} />
            <Link href={signInHref} className="ms-2 rounded-md border border-line-strong px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink">
              {t.signIn}
            </Link>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle light={t.lightMode} dark={t.darkMode} />
            <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? t.close : t.menu} className="rounded-md p-2 text-ink">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="lit mx-4 mt-2 rounded-lg p-3 md:hidden"
          >
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="block rounded-md px-3 py-3 text-base text-ink hover:bg-canvas-deep">
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-line pt-3">
              <Link href={otherHref} hrefLang={other} className="rounded-md px-3 py-2 text-sm text-muted">
                {t.language}
              </Link>
              <Link href={signInHref} className="rounded-md bg-royal px-4 py-2 text-sm font-medium text-on-royal">
                {t.signIn}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/**
 * Sun / moon switch. Writes the choice to localStorage and the `dark` class.
 *
 * @param props.light  Label when the button would switch to light.
 * @param props.dark   Label when the button would switch to dark.
 */
function ThemeToggle({ light, dark }: { light: string; dark: string }) {
  const [isDark, setIsDark] = useState<boolean | null>(null);
  useEffect(() => setIsDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("revora-site-theme", next ? "dark" : "light");
    } catch {}
    setIsDark(next);
  };
  return (
    <button type="button" onClick={toggle} aria-label={isDark ? light : dark} className="relative h-9 w-9 rounded-md text-muted transition-colors hover:text-ink">
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={{ opacity: 0, rotate: -40, scale: 0.7 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 40, scale: 0.7 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 grid place-items-center"
        >
          {isDark ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
            </svg>
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
