/**
 * The site's typefaces, served from this repo so the build never depends on
 * a font CDN. Latin: Inter for reading, Cormorant Garamond for titles.
 * Arabic: IBM Plex Sans Arabic for reading, Amiri for titles.
 */
import localFont from "next/font/local";

export const inter = localFont({
  src: [
    { path: "../fonts/inter-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/inter-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/inter-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const cormorant = localFont({
  src: [
    { path: "../fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600" },
    { path: "../fonts/cormorant-garamond-latin-500-italic.woff2", weight: "500", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

export const plexArabic = localFont({
  src: [
    { path: "../fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", weight: "400" },
    { path: "../fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2", weight: "500" },
    { path: "../fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-plex-arabic",
  display: "swap",
});

export const amiri = localFont({
  src: [
    { path: "../fonts/amiri-arabic-400-normal.woff2", weight: "400" },
    { path: "../fonts/amiri-arabic-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-amiri",
  display: "swap",
});
