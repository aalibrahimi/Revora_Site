# Revora site

Marketing site for Revora: Next.js 16 (App Router), Tailwind CSS 4, `motion`.
Four pages in English and Arabic, light and dark themes, and a scripted
walkthrough of the product that plays like a screen recording.

## Run

```
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_APP_URL to the app's sign-in page
npm run dev
```

`/` redirects to `/en` or `/ar` from the browser's language. Every page lives
under a locale: `/en`, `/en/product`, `/en/how-it-works`, `/en/pricing`, and
the same under `/ar`.

## Where things are

| Path | What |
| --- | --- |
| `src/i18n/en.ts`, `src/i18n/ar.ts` | All copy. `ar.ts` is typed from `en.ts`, so a missing string fails the build. |
| `src/app/globals.css` | Theme tokens (light on `:root`, dark on `.dark`), fonts, the few house classes (`eyebrow`, `display`, `lit`, `royal`). |
| `src/app/fonts.ts`, `src/fonts/` | Inter, Cormorant Garamond, IBM Plex Sans Arabic, Amiri, served from the repo (OFL). |
| `src/app/[locale]/` | Layout (html `lang`/`dir`, theme script, header, footer), page transition template, the four pages. |
| `src/components/demo/` | The walkthrough. `timeline.ts` is the script (every event's time and the pointer path); `Screen.tsx` is the miniature app drawn from `t`; `AppDemo.tsx` is the player. |
| `src/proxy.ts` | Locale redirect. |

## The walkthrough

Everything on screen is a function of `t` (seconds), so the player can play,
pause and scrub in either direction. To change the story, edit the times in
`timeline.ts` and the captions/chapters in the dictionaries; the pointer path
is a list of keyframes in frame pixels (1200 × 720), and the comments in
`timeline.ts` say which control each keyframe lands on.

The miniature app stays in English in both languages because it is a
recording of the product; captions, chapters and controls are translated.

## Theme

The site follows the system theme and remembers a manual choice in
`localStorage` (`revora-site-theme`). The inline script in the layout applies
it before first paint.
