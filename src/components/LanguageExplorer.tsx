import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Heart, Search, Shuffle, X } from 'lucide-react';
import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import {
  flowerPalettes,
  flowerVariants,
  languages,
  matchesScriptFilter,
  scriptFilters,
  SCRIPT_COUNT,
  SOURCE_URL,
} from '../data/languages';
import type { Language, ScriptFilter } from '../data/languages';
import Flower from './Flower';

const PAGE_SIZE = 24;

interface LanguageExplorerProps {
  discovered: Set<string>;
  onSelect: (language: Language) => void;
  onRandom: () => void;
}

export default function LanguageExplorer({ discovered, onSelect, onRandom }: LanguageExplorerProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<ScriptFilter>('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [alphabetical, setAlphabetical] = useState(false);
  const deferredQuery = useDeferredValue(query);
  const reduceMotion = useReducedMotion();

  const filtered = useMemo(() => {
    const search = deferredQuery.trim().toLocaleLowerCase();
    const result = languages.filter((language) => {
      if (!matchesScriptFilter(language, filter)) return false;
      if (!search) return true;
      return [language.languageName, language.nativeLanguageName, language.phrase, language.pronunciation, language.languageCode]
        .filter(Boolean)
        .some((value) => value?.toLocaleLowerCase().includes(search));
    });
    return alphabetical ? [...result].sort((a, b) => a.languageName.localeCompare(b.languageName)) : result;
  }, [alphabetical, deferredQuery, filter]);

  useEffect(() => setVisibleCount(PAGE_SIZE), [deferredQuery, filter, alphabetical]);

  const visible = filtered.slice(0, visibleCount);
  const filterCounts = useMemo(() => Object.fromEntries(scriptFilters.map((item) => [item.id, languages.filter((language) => matchesScriptFilter(language, item.id)).length])), []);

  return (
    <section className="language-section" id="languages" aria-labelledby="languages-title">
      <div className="section-heading language-heading">
        <div>
          <span className="section-eyebrow">THE LANGUAGE GARDEN · {SCRIPT_COUNT} WRITING SYSTEMS</span>
          <h2 id="languages-title">Different words.<br /><em>The same heartbeat.</em></h2>
        </div>
        <p>Find a language, follow a sound, or simply choose the flower that feels like you. There is no wrong way to wander.</p>
      </div>

      <div className="language-toolbar">
        <label className="language-search">
          <Search size={19} />
          <span className="sr-only">Search languages or phrases</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a language, phrase, or sound…" type="search" />
          {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}
        </label>
        <button className="random-language-button" type="button" onClick={onRandom}><Shuffle size={16} /> Surprise me <Heart size={14} /></button>
      </div>

      <div className="filter-row" role="group" aria-label="Filter languages by writing system">
        <div className="filter-pills">
          {scriptFilters.map((item) => (
            <button key={item.id} type="button" className={filter === item.id ? 'active' : ''} onClick={() => setFilter(item.id)} aria-pressed={filter === item.id}>
              {item.label}<span>{filterCounts[item.id]}</span>
            </button>
          ))}
        </div>
        <button className="sort-button" type="button" onClick={() => setAlphabetical((value) => !value)} aria-pressed={alphabetical}>{alphabetical ? 'A–Z' : 'Curated'} <ArrowDown size={13} /></button>
      </div>

      <div className="results-meta" aria-live="polite">
        <span>Showing <strong>{visible.length}</strong> of <strong>{filtered.length}</strong> language blooms</span>
        <span>{discovered.size} discovered in your garden</span>
      </div>

      {visible.length > 0 ? (
        <motion.div className="language-grid" layout>
          <AnimatePresence initial={false}>
            {visible.map((language, index) => {
              const originalIndex = languages.findIndex((item) => item.id === language.id);
              const isDiscovered = discovered.has(language.id);
              return (
                <motion.button
                  layout
                  key={language.id}
                  type="button"
                  className={`language-card ${isDiscovered ? 'is-discovered' : ''}`}
                  onClick={() => onSelect(language)}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }}
                  transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : Math.min(index % PAGE_SIZE, 8) * 0.025 }}
                  aria-label={`Open ${language.languageName} love message`}
                >
                  <span className="language-card-top"><span className="language-number">{String(originalIndex + 1).padStart(3, '0')}</span><span className="language-card-flower"><Flower variant={flowerVariants[originalIndex % flowerVariants.length]} paletteIndex={originalIndex % flowerPalettes.length} size={54} /></span>{isDiscovered ? <span className="discovered-label">discovered ♥</span> : <ArrowUpRight className="card-arrow" size={16} />}</span>
                  <span className="language-card-name">{language.languageName}</span>
                  <span className="language-card-native">{language.nativeLanguageName ?? language.languageCode}</span>
                  <span className="language-card-phrase" dir={language.direction} lang={language.languageCode}>{language.phrase}</span>
                  <span className="language-card-bottom"><span dir="ltr">{language.pronunciation ?? `${language.script} script`}</span><span className={`status-dot status-${language.translationStatus}`} /></span>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="empty-garden"><span>♡</span><h3>No bloom by that name—yet.</h3><p>Try another spelling, a native phrase, or clear the filters. Love is still here.</p><button type="button" className="button button-outline" onClick={() => { setQuery(''); setFilter('all'); }}>Clear the search</button></div>
      )}

      {visibleCount < filtered.length && (
        <div className="load-more-wrap"><button type="button" className="button button-outline load-more-button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>Load {Math.min(PAGE_SIZE, filtered.length - visibleCount)} more blossoms <ArrowDown size={16} /></button><span>Only a little garden is rendered at a time.</span></div>
      )}
      {filtered.length > 0 && visibleCount >= filtered.length && <p className="end-of-garden">You’ve reached the last bloom in this patch. <span>♡</span></p>}

      <footer className="collection-attribution">
        <span>Translations: English Wiktionary, “I love you” (romantic sense), revision 92711314 · CC BY-SA 4.0.</span>
        <a href={SOURCE_URL} target="_blank" rel="noreferrer">View pinned source <ArrowUpRight size={12} /></a>
        <span>Romanization appears when supplied by the source; featured pronunciation guides are approximate.</span>
      </footer>
    </section>
  );
}
