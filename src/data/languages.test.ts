import { describe, expect, it } from 'vitest';
import {
  ATTESTED_COUNT,
  DECORATIVE_BLOSSOM_COUNT,
  LANGUAGE_COUNT,
  languages,
  matchesScriptFilter,
  REVIEW_COUNT,
  scriptFilters,
  SCRIPT_COUNT,
  SOURCE_ATTRIBUTION,
  TOTAL_BLOSSOM_COUNT,
} from './languages';

describe('language collection integrity', () => {
  it('keeps the honest, distinct collection size', () => {
    expect(LANGUAGE_COUNT).toBe(206);
    expect(languages).toHaveLength(206);
    expect(ATTESTED_COUNT).toBe(198);
    expect(REVIEW_COUNT).toBe(8);
    expect(SCRIPT_COUNT).toBe(28);
  });

  it('never pads the collection with duplicate languages or ids', () => {
    expect(new Set(languages.map((language) => language.id)).size).toBe(LANGUAGE_COUNT);
    expect(new Set(languages.map((language) => language.languageCode)).size).toBe(LANGUAGE_COUNT);
  });

  it('has renderable NFC native text and provenance for every sourced entry', () => {
    for (const language of languages) {
      expect(language.phrase.trim().length).toBeGreaterThan(0);
      expect(language.phrase).toBe(language.phrase.normalize('NFC'));
      expect(['verified', 'attested', 'needs-review']).toContain(language.translationStatus);
      if (language.translationStatus !== 'verified') {
        expect(language.source.url).toContain('oldid=92711314');
        expect(language.source.license).toBe('CC BY-SA 4.0');
      }
      if (language.translationStatus === 'needs-review') {
        expect(language.notes?.length).toBeGreaterThan(0);
      }
    }
    expect(SOURCE_ATTRIBUTION).toContain('CC BY-SA 4.0');
  });

  it('marks Arabic-script, Hebrew, and Thaana phrases as right-to-left', () => {
    const rtlScripts = new Set(['Arab', 'Hebr', 'Thaa']);
    for (const language of languages) {
      expect(language.direction === 'rtl').toBe(rtlScripts.has(language.script));
    }
    expect(languages.find((language) => language.id === 'persian')?.direction).toBe('rtl');
    expect(languages.find((language) => language.id === 'urdu')?.direction).toBe('rtl');
  });

  it('keeps the requested featured languages in the curated opening patch', () => {
    const featured = ['english', 'bengali', 'hindi', 'arabic', 'french', 'spanish', 'japanese', 'korean', 'mandarin-chinese', 'german', 'italian', 'portuguese', 'turkish', 'russian', 'urdu', 'persian', 'thai', 'greek', 'dutch', 'nepali'];
    expect(languages.slice(0, featured.length).map((language) => language.id)).toEqual(featured);
    expect(languages.find((language) => language.id === 'bengali')?.phrase).toBe('আমি তোমাকে ভালোবাসি');
    expect(languages.find((language) => language.id === 'hindi')?.phrase).toBe('मैं तुमसे प्यार करता हूँ');
    expect(languages.find((language) => language.id === 'japanese')?.phrase).toBe('愛してる');
    expect(languages.find((language) => language.id === 'korean')?.phrase).toBe('사랑해');
  });

  it('partitions every entry into exactly one script filter', () => {
    for (const language of languages) {
      const matches = scriptFilters.filter((filter) => matchesScriptFilter(language, filter.id));
      // "All" is intentionally inclusive; every specific filter partition has one match.
      expect(matches.map((filter) => filter.id)).toContain('all');
      expect(matches).toHaveLength(2);
    }
  });

  it('distinguishes decorative blossoms from interactive language voices', () => {
    expect(TOTAL_BLOSSOM_COUNT).toBe(1000);
    expect(DECORATIVE_BLOSSOM_COUNT).toBe(794);
    expect(DECORATIVE_BLOSSOM_COUNT + LANGUAGE_COUNT).toBe(TOTAL_BLOSSOM_COUNT);
  });
});
