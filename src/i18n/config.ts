/** The languages the site ships in. Arabic renders right to left. */
export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/**
 * Text direction for a locale.
 *
 * @param locale  "en" or "ar".
 */
export function dirFor(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

/**
 * Whether a string is one of the supported locales.
 *
 * @param value  Anything from the URL.
 */
export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
