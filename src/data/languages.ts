import translationData from './translations.json';

export type WritingDirection = 'ltr' | 'rtl';
export type TranslationStatus = 'verified' | 'attested' | 'needs-review';

export interface LanguageSource {
  name: string;
  url: string;
  license: string;
  revision?: number;
  retrieved?: string;
}

export interface Language {
  id: string;
  languageName: string;
  nativeLanguageName?: string;
  languageCode: string;
  script: string;
  direction: WritingDirection;
  phrase: string;
  romanization?: string;
  pronunciation?: string;
  translationStatus: TranslationStatus;
  source: LanguageSource;
  notes?: string;
}

interface TranslationFile {
  version: number;
  generatedFrom: string;
  attribution: string;
  entries: Language[];
}

const data = translationData as TranslationFile;

/** Approximate reading guides for the featured phrases; never a substitute for the native text. */
const pronunciationGuides: Record<string, string> = {
  english: 'I love you',
  bengali: 'Ami tomake bhalobashi',
  hindi: 'Main tumse pyaar karta hoon',
  arabic: 'Uhibbuki — to a woman',
  french: "Je t’aime",
  spanish: 'Te amo',
  japanese: 'Aishiteru',
  korean: 'Saranghae',
  'mandarin-chinese': 'Wǒ ài nǐ',
  german: 'Ich liebe dich',
  italian: 'Ti amo',
  portuguese: 'Amo-te',
  turkish: 'Seni seviyorum',
  russian: 'Ya tebya lyublyu',
  urdu: 'Mujhe tum se pyaar hai',
  persian: 'Doostat daram',
  thai: 'Phom rak khun',
  greek: 'Se agapo',
  dutch: 'Ik hou van jou',
  nepali: 'Ma timilai maya garchu',
};

const featuredOrder = [
  'english',
  'bengali',
  'hindi',
  'arabic',
  'french',
  'spanish',
  'japanese',
  'korean',
  'mandarin-chinese',
  'german',
  'italian',
  'portuguese',
  'turkish',
  'russian',
  'urdu',
  'persian',
  'thai',
  'greek',
  'dutch',
  'nepali',
];

export const languages: Language[] = data.entries
  .map((entry) => ({
    ...entry,
    pronunciation: entry.romanization ?? pronunciationGuides[entry.id],
  }))
  .sort((a, b) => {
    const aIndex = featuredOrder.indexOf(a.id);
    const bIndex = featuredOrder.indexOf(b.id);
    if (aIndex >= 0 || bIndex >= 0) {
      if (aIndex < 0) return 1;
      if (bIndex < 0) return -1;
      return aIndex - bIndex;
    }
    return a.languageName.localeCompare(b.languageName);
  });

export const LANGUAGE_COUNT = languages.length;
export const REVIEW_COUNT = languages.filter((entry) => entry.translationStatus === 'needs-review').length;
export const ATTESTED_COUNT = languages.filter((entry) => entry.translationStatus !== 'needs-review').length;
export const SCRIPT_COUNT = new Set(languages.map((entry) => entry.script)).size;
export const TOTAL_BLOSSOM_COUNT = 1000;
export const DECORATIVE_BLOSSOM_COUNT = TOTAL_BLOSSOM_COUNT - LANGUAGE_COUNT;

export const SOURCE_ATTRIBUTION = data.attribution;
export const SOURCE_URL = 'https://en.wiktionary.org/w/index.php?title=I_love_you&oldid=92711314';

export const scriptFilters = [
  { id: 'all', label: 'All scripts' },
  { id: 'Latn', label: 'Latin' },
  { id: 'Cyrl', label: 'Cyrillic' },
  { id: 'semitic', label: 'Arabic & Hebrew' },
  { id: 'indic', label: 'Indic' },
  { id: 'east-asian', label: 'East Asian' },
  { id: 'other', label: 'Other scripts' },
] as const;

export type ScriptFilter = (typeof scriptFilters)[number]['id'];

const indicScripts = new Set(['Deva', 'Beng', 'Guru', 'Gujr', 'Orya', 'Taml', 'Telu', 'Knda', 'Mlym', 'Sinh', 'Sylo']);
const eastAsianScripts = new Set(['Hani', 'Jpan', 'Hang', 'Kore']);

export function matchesScriptFilter(entry: Language, filter: ScriptFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'semitic') return entry.script === 'Arab' || entry.script === 'Hebr' || entry.script === 'Thaa';
  if (filter === 'indic') return indicScripts.has(entry.script);
  if (filter === 'east-asian') return eastAsianScripts.has(entry.script);
  if (filter === 'other') {
    return !['Latn', 'Cyrl', 'Arab', 'Hebr', 'Thaa'].includes(entry.script)
      && !indicScripts.has(entry.script)
      && !eastAsianScripts.has(entry.script);
  }
  return entry.script === filter;
}

export const flowerVariants = [
  'rose',
  'peony',
  'daisy',
  'tulip',
  'cherry',
  'sunflower',
  'lavender',
  'orchid',
  'lily',
  'hydrangea',
  'bluebell',
  'jasmine',
] as const;

export type FlowerVariant = (typeof flowerVariants)[number];

export const flowerPalettes = [
  { light: '#fff1f3', base: '#e8a2b1', dark: '#a94c64', center: '#e8bd68' },
  { light: '#fff7f2', base: '#f2c6d2', dark: '#c77e96', center: '#d9a74e' },
  { light: '#fffdf8', base: '#f4e8df', dark: '#c8a9b7', center: '#e7b94f' },
  { light: '#ffd9df', base: '#d86c84', dark: '#8f304c', center: '#e7b94f' },
  { light: '#e7dffb', base: '#b7a0d8', dark: '#725694', center: '#f2d48a' },
  { light: '#fff0c7', base: '#e7ad45', dark: '#a86d24', center: '#5b352b' },
] as const;

export const romanticMessages = [
  'If I could choose one flower from a thousand gardens, I would still choose you.',
  'You are the prettiest part of my little universe.',
  'A thousand languages, but my heart whispers only your name.',
  'Every flower blooms, but you make my world bloom.',
  'I would say I love you in every language just to make sure you understand how much you mean to me.',
  'Somewhere between every petal and every star, I kept finding my way back to you.',
  'If my heart had a garden, every flower in it would be named Samiya.',
  'You are my favourite hello, my softest goodbye, and every beautiful thing in between.',
  'The world has a million words, but none of them hold you as gently as I do.',
  'I do not need a special occasion to love you. Ordinary days simply become beautiful with you.',
  'Even the moon looks twice when it sees how luckily the stars found you.',
  'My love for you is not a passing season. It is the garden that stays.',
];

export const ultimateMessage = "I don't need a thousand reasons to love you. But I would happily learn a thousand languages just to tell you that I do.";
