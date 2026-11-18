import { en, type Dictionary } from "./en";
import { ar } from "./ar";
import type { Locale } from "./config";

const dictionaries: Record<Locale, Dictionary> = { en, ar };

/**
 * The copy for a locale.
 *
 * @param locale  "en" or "ar".
 */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
