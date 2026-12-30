# 1000 Ways to Say I Love You

A private, interactive flower universe for **Samiya**, made by **Yousuf**. Built with React, TypeScript, Tailwind CSS, Framer Motion, and Vite.

## Run locally

```bash
npm install
npm run dev -- --port 5173
```

The Vite server binds to `0.0.0.0` and allows the sandbox preview host.

```bash
npm run build       # type-check + optimized production build
npm run preview     # serve the production build
npm run test        # collection integrity tests
npm run lint        # TypeScript / React lint checks
```

## The experience

- A cinematic opening garden with floating petals, glow particles, realistic local garden artwork, and a smooth entrance transition.
- A floral mandala containing **exactly 1,000 visible blossoms**: **206 interactive language flowers** and **794 decorative vector blossoms**. The decorative layer is one small SVG, not 794 heavy React components.
- Bloom animations, heart bursts, native-language messages, approximate pronunciation guides where available, and a persistent discovery counter (`localStorage` key: `samiya-garden-discoveries-v1`).
- Search across language names, native names, phrases, codes, and pronunciation; writing-system filters; curated/A–Z ordering; random selection; and progressive rendering in patches of 24 cards.
- Correct `dir="rtl"` and `lang` attributes for right-to-left text, keyboard-accessible controls, a skip link, mobile navigation, and reduced-motion support.
- A bouquet interlude, repeatable romantic surprises, and a final flower-covered heart signed by Yousuf.
- A separate New Year page at `#/new-year`, linked from the floral finale with browser back/forward support. It includes 24 toggleable fairy lights, replayable silent cracker bursts, a reduced-motion alternative, and a plain-spoken letter with a Bengali closing line.
- Local images and local Fontsource font subsets. Native-script fonts use Unicode ranges, so a visitor only downloads the subsets needed by visible text.

## An honest note about “1000 languages”

The website does **not** claim to have verified 1,000 distinct translations. The collection contains **206 distinct BCP-47 language entries across 28 scripts**, derived from a pinned English Wiktionary snapshot:

- 197 entries marked `attested` in the source data;
- 1 source phrase marked `verified` (English);
- 8 entries marked `needs-review`, with their review notes exposed in the UI rather than presented as confirmed translations.

No languages or translations were invented to reach 1,000. The remaining 794 blossoms are explicitly decorative. The poetic title and final dedication retain the requested “1000” language, while the opening and closing notes, counters, and this document report the real total.

### Translation provenance

Translations come from English Wiktionary, **“I love you” — translations (romantic sense)**, revision **92711314**, licensed **CC BY-SA 4.0**:

- https://en.wiktionary.org/w/index.php?title=I_love_you&oldid=92711314
- The verbatim snapshot is preserved at `src/data/wiktionary-source.txt`.
- The normalized dataset and its status/source fields are at `src/data/translations.json`.
- The collection structure and review statuses were cross-checked against the public provenance documented at https://github.com/dasarivamsikrishna07/a-thousand-ways/blob/main/docs/TRANSLATIONS.md.

Romanization is included when supplied by the source. The small set of featured pronunciation guides in `src/data/languages.ts` is explicitly labeled approximate; it is not represented as native-speaker verification.

## Decorative mandala asset

`public/images/mandala-decorative.svg` is reproducible:

```bash
node scripts/generate-decorative-mandala.mjs
```

The generator writes 794 lightweight `<use>` blossoms. Together with the 206 accessible React flower buttons, the mandala has 1,000 visible flowers without fabricating additional language entries.

## Project map

```text
src/
  App.tsx                       experience state, discovery persistence, navigation
  components/
    WelcomeScreen.tsx           opening ritual
    GardenSection.tsx           interactive universe and discovery progress
    FlowerMandala.tsx           206 accessible language blooms + decorative layer
    Flower.tsx                  detailed and compact shaded SVG flower renderers
    LanguageExplorer.tsx        search, filters, sorting, progressive cards
    BloomMessage.tsx            inline and modal native-script messages
    SpecialSection.tsx          bouquet and romantic surprises
    FinalScreen.tsx             floral heart and link to the next page
    NewYearPage.tsx             New Year wish, paper letter, and celebration state
    FairyLights.tsx             24 toggleable warm fairy lights
    CrackerCelebration.tsx      replayable visual-only cracker sparks
  data/
    languages.ts                typed collection, filters, guides, romantic copy
    translations.json           sourced entries and review statuses
  native-fonts.ts               local Noto Unicode-range subsets
  styles.css                    responsive art direction and motion
public/images/                  local optimized garden, bouquet, and mandala art
```
