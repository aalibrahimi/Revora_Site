import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { Container, Heading, Item, Reveal, Stagger } from "@/components/ui";
import { PipelineStrip } from "@/components/PipelineStrip";
import { SystemMap } from "@/components/SystemMap";

/**
 * How it works: the pipeline, the people, security and data, connections.
 *
 * @param props.params  Route params; `locale` is "en" or "ar".
 */
export default async function HowPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const d = getDictionary(locale);
  const t = d.how;
  return (
    <>
      <section className="pt-32 pb-16 sm:pt-40">
        <Container>
          <Heading eyebrow={t.eyebrow} title={t.title} lead={t.lead} align="center" />
        </Container>
      </section>
      <section className="pb-24">
        <Container>
          <div className="lit rounded-2xl px-6 py-12 sm:px-10">
            <PipelineStrip steps={t.steps} />
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Heading eyebrow={t.integrationsEyebrow} title={t.integrationsTitle} />
            <Stagger className="mt-8 divide-y divide-line border-y border-line">
              {t.integrations.map((i) => (
                <Item key={i.name} className="flex items-baseline justify-between gap-6 py-4">
                  <span className="font-medium">{i.name}</span>
                  <span className="text-end text-[15px] text-muted">{i.body}</span>
                </Item>
              ))}
            </Stagger>
          </div>
          <Reveal>
            <SystemMap />
          </Reveal>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <Heading eyebrow={t.rolesEyebrow} title={t.rolesTitle} />
          <Stagger className="mt-10 grid gap-4 md:grid-cols-3">
            {t.roles.map((r, i) => (
              <Item key={r.name} className={`rounded-xl p-7 ${i === 1 ? "royal" : "lit"}`}>
                <span className={`block h-1 w-8 rounded-full ${i === 1 ? "bg-gold" : "bg-royal-bright"}`} aria-hidden />
                <h3 className={`mt-5 text-xl font-medium ${i === 1 ? "text-on-royal" : ""}`}>{r.name}</h3>
                <p className={`mt-2 text-[15px] leading-relaxed ${i === 1 ? "text-on-royal-muted" : "text-muted"}`}>{r.body}</p>
              </Item>
            ))}
          </Stagger>
        </Container>
      </section>

      <section id="security" className="scroll-mt-24 border-t border-line bg-canvas-deep/60 py-24 sm:py-32">
        <Container>
          <Heading eyebrow={t.securityEyebrow} title={t.securityTitle} />
          <Stagger className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {t.security.map((s) => (
              <Item key={s.title} className="bg-paper p-7">
                <h3 className="text-lg font-medium">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
              </Item>
            ))}
          </Stagger>
        </Container>
      </section>
    </>
  );
}
