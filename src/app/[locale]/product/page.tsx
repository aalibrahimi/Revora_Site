import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { AppDemo } from "@/components/demo/AppDemo";
import { Button, Container, Heading, Item, Reveal, Stagger, signInHref } from "@/components/ui";
import { ScreenGallery } from "@/components/ScreenGallery";

/**
 * Product: the full walkthrough with chapters, then the screens.
 *
 * @param props.params  Route params; `locale` is "en" or "ar".
 */
export default async function ProductPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const d = getDictionary(locale);
  const t = d.product;
  return (
    <>
      <section className="pt-32 pb-12 sm:pt-40">
        <Container>
          <Heading eyebrow={t.eyebrow} title={t.title} lead={t.lead} align="center" />
        </Container>
      </section>
      <section className="pb-24">
        <Container>
          <Reveal>
            <AppDemo t={d.demo} />
          </Reveal>
        </Container>
      </section>
      <section id="screens" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
        <Container>
          <Heading eyebrow={t.screensEyebrow} title={t.screensTitle} />
          <ScreenGallery screens={t.screens} />
        </Container>
      </section>
      <section className="pb-24">
        <Container>
          <Reveal className="flex flex-col items-center gap-4 text-center">
            <Button href={signInHref}>{d.nav.signIn}</Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
