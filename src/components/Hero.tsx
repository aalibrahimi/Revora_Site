"use client";

import { motion } from "motion/react";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { AppDemo } from "./demo/AppDemo";
import { Button, Container } from "./ui";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Title with one word gilded.
 *
 * @param props.text  The full title.
 * @param props.gilt  The word to colour gold (first occurrence).
 */
export function GiltTitle({ text, gilt }: { text: string; gilt: string }) {
  const i = text.indexOf(gilt);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="gilt">{gilt}</span>
      {text.slice(i + gilt.length)}
    </>
  );
}

/**
 * The home hero: headline, lead, two actions, and the recorded walkthrough.
 *
 * @param props.t       Home copy.
 * @param props.demo    Walkthrough copy.
 * @param props.locale  Current locale, for links.
 */
export function Hero({ t, demo, locale }: { t: Dictionary["home"]; demo: Dictionary["demo"]; locale: Locale }) {
  const stagger = { hidden: {}, shown: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } };
  const item = { hidden: { opacity: 0, y: 18 }, shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } };
  return (
    <section className="relative overflow-hidden pt-32 pb-10 sm:pt-40">
      {/* backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[60vh] w-[90vw] max-w-5xl -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(42,74,143,0.16),transparent)] dark:bg-[radial-gradient(closest-side,rgba(238,164,44,0.10),transparent)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      </div>

      <Container>
        <motion.div variants={stagger} initial="hidden" animate="shown" className="mx-auto max-w-3xl text-center">
          <motion.p variants={item} className="eyebrow">
            {t.eyebrow}
          </motion.p>
          <motion.h1 variants={item} className="display mt-5 text-[2.6rem] leading-[1.02] sm:text-6xl md:text-[4.4rem]">
            <GiltTitle text={t.title} gilt={t.titleGilt} />
          </motion.h1>
          <motion.p variants={item} className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {t.lead}
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="#walkthrough" variant="primary">
              {t.watch}
            </Button>
            <Button href={`/${locale}/how-it-works`} variant="ghost">
              {t.howLink}
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          id="walkthrough"
          initial={{ opacity: 0, y: 40, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.35 }}
          className="relative mx-auto mt-14 max-w-5xl scroll-mt-24"
        >
          <div aria-hidden className="absolute -inset-x-6 -bottom-10 top-10 -z-10 rounded-[2rem] bg-[radial-gradient(60%_60%_at_50%_100%,rgba(238,164,44,0.18),transparent)]" />
          <AppDemo t={demo} compact />
          <p className="mt-3 text-center text-xs text-faint">{t.demoNote}</p>
        </motion.div>
      </Container>
    </section>
  );
}
