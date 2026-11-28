import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MotionConfig } from "motion/react";
import { inter, cormorant, plexArabic, amiri } from "../fonts";
import { locales, dirFor, isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "../globals.css";
import Script from "next/script";

/** Runs before first paint so the chosen theme never flashes. */
const themeScript = `(function(){try{var s=localStorage.getItem('revora-site-theme');var d=s?s==='dark':matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/**
 * Title and description per language.
 *
 * @param props.params  The route params; `locale` is "en" or "ar".
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      languages: { en: "/en", ar: "/ar" },
    },
  };
}

/**
 * The root layout: html direction and language, fonts, theme, header, footer.
 *
 * @param props.children  The page.
 * @param props.params    The route params; `locale` is "en" or "ar".
 */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale as Locale);
  return (
    <html
      lang={locale}
      dir={dirFor(locale)}
      suppressHydrationWarning
      className={`${inter.variable} ${cormorant.variable} ${plexArabic.variable} ${amiri.variable}`}
    >
      <head>
        <Script
          strategy="beforeInteractive"
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WRDJJLDN"
        />
        <Script id="ga-script">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());`}
        </Script>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: light)"
          content="#ffffff"
        />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: dark)"
          content="#0a0a0c"
        />
      </head>
      <body className="min-h-dvh bg-canvas text-ink antialiased">
        <MotionConfig reducedMotion="user">
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-md focus:bg-paper focus:px-3 focus:py-2 focus:text-sm"
          >
            {t.nav.skip}
          </a>
          <Header locale={locale} t={t.nav} />
          <main id="content">{children}</main>
          <Footer locale={locale} t={t.footer} />
        </MotionConfig>
      </body>
    </html>
  );
}
