import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { Hero } from "@/components/Hero";
import { Button, Container, Heading, Item, Reveal, Stagger } from "@/components/ui";
import { signInHref } from "@/components/ui";
import { PipelineStrip } from "@/components/PipelineStrip";

/**
 * Home.
 *
 * @param props.params  Route params; `locale` is "en" or "ar".
 */
export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const d = getDictionary(locale);
  const t = d.home;
  return (
    <>
      <Hero t={t} demo={d.demo} locale={locale} />

      {/* Four pillars */}
      <section className="py-24 sm:py-32">
        <Container>
          <Heading eyebrow={t.pillarsEyebrow} title={t.pillarsTitle} />
          <Stagger className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {t.pillars.map((p) => (
              <Item key={p.k} className="bg-paper p-7">
                <div className="flex items-center justify-between">
                  <span className="tabular font-display text-2xl text-gold-text">{p.k}</span>
                  <span className="h-px w-8 bg-gold/60" aria-hidden />
                </div>
                <h3 className="mt-6 text-lg font-medium text-ink">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
              </Item>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Pipeline */}
      <section className="border-y border-line bg-canvas-deep/60 py-20 sm:py-24">
        <Container>
          <PipelineStrip steps={d.how.steps} />
        </Container>
      </section>

      {/* Sales floor */}
      <section className="py-24 sm:py-32">
        <Container className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="lg:sticky lg:top-28">
            <Heading eyebrow={t.floorEyebrow} title={t.floorTitle} lead={t.floorBody} />
          </div>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {t.floorPoints.map((p, i) => (
              <Item key={p.title} className={`lit rounded-xl p-6 ${i % 2 === 1 ? "sm:translate-y-8" : ""}`}>
                <span className="block h-1 w-8 rounded-full bg-gold" aria-hidden />
                <h3 className="mt-5 text-lg font-medium">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
              </Item>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Groups */}
      <section className="py-10">
        <Container>
          <Reveal className="royal relative overflow-hidden rounded-2xl px-8 py-14 sm:px-14 sm:py-20">
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(238,164,44,0.28),transparent)] rtl:-left-20 rtl:right-auto" />
            <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <p className="text-[0.72rem] font-semibold tracking-[0.22em] text-gold-soft uppercase rtl:text-sm rtl:tracking-normal">{t.groupEyebrow}</p>
                <h2 className="display mt-3 text-3xl text-on-royal sm:text-4xl">{t.groupTitle}</h2>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-on-royal-muted">{t.groupBody}</p>
              </div>
              <ul className="space-y-3 self-center">
                {t.groupPoints.map((p) => (
                  <li key={p} className="flex items-start gap-3 border-b border-white/10 pb-3 text-on-royal">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="display text-4xl sm:text-5xl">{t.ctaTitle}</h2>
            <p className="mt-5 text-lg text-muted">{t.ctaBody}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href={signInHref} variant="primary">
                {t.ctaButton}
              </Button>
              <Button href={`/${locale}/how-it-works`} variant="ghost">
                {t.ctaSecondary}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
