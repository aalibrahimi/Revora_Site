import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { Button, Container, Heading, Item, Reveal, Stagger, signInHref } from "@/components/ui";
import { Faq } from "@/components/Faq";

/**
 * Pricing: three plans and the questions people ask.
 *
 * @param props.params  Route params; `locale` is "en" or "ar".
 */
export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const d = getDictionary(locale);
  const t = d.pricing;
  return (
    <>
      <section className="pt-32 pb-12 sm:pt-40">
        <Container>
          <Heading eyebrow={t.eyebrow} title={t.title} lead={t.lead} align="center" />
        </Container>
      </section>
      <section className="pb-24">
        <Container>
          <Stagger className="grid gap-4 lg:grid-cols-3" gap={0.12}>
            {t.tiers.map((tier) => (
              <Item key={tier.name} className={`relative flex flex-col rounded-2xl p-8 ${tier.featured ? "royal lg:-my-4 lg:py-12" : "lit"}`}>
                {tier.featured && <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent" />}
                <h3 className={`text-xl font-medium ${tier.featured ? "text-on-royal" : ""}`}>{tier.name}</h3>
                <p className={`mt-1 text-[15px] ${tier.featured ? "text-on-royal-muted" : "text-muted"}`}>{tier.body}</p>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className={`display text-4xl ${tier.featured ? "text-gold-soft" : "text-ink"}`}>{tier.price || t.talk}</span>
                </div>
                <div className={`text-[13px] ${tier.featured ? "text-on-royal-muted" : "text-muted"}`}>{t.perMonth}</div>
                <ul className={`mt-7 flex-1 space-y-3 text-[15px] ${tier.featured ? "text-on-royal" : "text-ink"}`}>
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-1 shrink-0 text-gold" aria-hidden><path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button href={signInHref} variant={tier.featured ? "gold" : "ghost"} className="w-full">
                    {tier.cta}
                  </Button>
                </div>
              </Item>
            ))}
          </Stagger>
        </Container>
      </section>
      <section className="border-t border-line py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <h2 className="display text-3xl sm:text-4xl">{t.faqTitle}</h2>
            <div className="rule mt-5" />
          </Reveal>
          <Faq items={t.faq} />
        </Container>
      </section>
    </>
  );
}
