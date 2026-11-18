import Link from "next/link";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { Container, Wordmark, signInHref } from "./ui";

/**
 * The footer: wordmark and tagline, two link columns, the legal line.
 *
 * @param props.locale  The current locale, for building links.
 * @param props.t       Footer copy.
 */
export function Footer({ locale, t }: { locale: Locale; t: Dictionary["footer"] }) {
  const year = new Date().getFullYear();
  const cols = [
    {
      title: t.product,
      links: [
        { href: `/${locale}/product`, label: t.links.walkthrough },
        { href: `/${locale}/how-it-works`, label: t.links.how },
        { href: `/${locale}/how-it-works#security`, label: t.links.security },
        { href: `/${locale}/pricing`, label: t.links.pricing },
      ],
    },
    {
      title: t.company,
      links: [
        { href: signInHref, label: t.links.signIn },
        { href: `/${locale}/product#screens`, label: t.links.changelog },
      ],
    },
  ];
  return (
    <footer className="royal relative mt-24 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Wordmark className="text-on-royal" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-on-royal-muted">{t.tagline}</p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-gold-soft uppercase rtl:tracking-normal rtl:text-sm">{c.title}</p>
            <ul className="mt-4 space-y-2.5">
              {c.links.map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href} className="text-sm text-on-royal-muted transition-colors hover:text-on-royal">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-on-royal-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {t.rights}
        </p>
        <p>{t.madeIn}</p>
      </Container>
    </footer>
  );
}
