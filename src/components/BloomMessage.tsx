import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Heart, Shuffle, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { flowerPalettes, flowerVariants, SOURCE_URL } from '../data/languages';
import type { Language } from '../data/languages';
import Flower from './Flower';
import HeartBurst from './HeartBurst';

interface BloomMessageProps {
  language: Language | null;
  onClose: () => void;
  onRandom: () => void;
  mode?: 'panel' | 'modal';
  index?: number;
}

function statusLabel(language: Language) {
  if (language.translationStatus === 'needs-review') return 'Source flagged for review';
  if (language.translationStatus === 'verified') return 'Source phrase';
  return 'Attested in the source';
}

export default function BloomMessage({ language, onClose, onRandom, mode = 'panel', index = 0 }: BloomMessageProps) {
  const reduceMotion = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (mode !== 'modal' || !language) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [language, mode, onClose]);

  return (
    <AnimatePresence mode="wait">
      {language && (
        <>
          {mode === 'modal' && (
            <motion.button
              type="button"
              className="message-backdrop"
              aria-label="Close love message"
              onClick={onClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          )}
          <motion.article
            className={`bloom-message bloom-message-${mode}`}
            key={language.id}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 22, scale: reduceMotion ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -12, scale: reduceMotion ? 1 : 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            aria-live="polite"
            aria-label={`${language.languageName} love message`}
          >
            <button ref={closeRef} className="message-close" type="button" onClick={onClose} aria-label="Close message"><X size={17} /></button>
            <div className="message-flower-wrap">
              <span className="message-flower-halo" />
              <Flower
                variant={flowerVariants[index % flowerVariants.length]}
                paletteIndex={index % flowerPalettes.length}
                blooming
                sway={!reduceMotion}
              />
              <HeartBurst burstKey={language.id} />
            </div>
            <div className="message-copy">
              <div className="message-language-line">
                <span>{language.nativeLanguageName ?? language.languageName}</span>
                <span className="message-language-english">{language.languageName}</span>
              </div>
              <p className="message-phrase" dir={language.direction} lang={language.languageCode}>{language.phrase}</p>
              {language.pronunciation && <p className="message-pronunciation" dir="ltr">{language.pronunciation}</p>}
              <p className="message-poetic-line">One language, one flower, one more reason to love you.</p>
              <div className="message-meta">
                <span className={`status-dot status-${language.translationStatus}`} />
                <span>{statusLabel(language)}</span>
                <span className="message-script">{language.script} · {language.direction.toUpperCase()}</span>
              </div>
              {language.translationStatus === 'needs-review' && language.notes && (
                <details className="translation-note">
                  <summary>A gentle honesty note</summary>
                  <p>{language.notes}</p>
                </details>
              )}
              <div className="message-actions">
                <button type="button" className="text-button text-button-light" onClick={onRandom}><Shuffle size={14} /> Another flower</button>
                <a className="source-link" href={language.source.url || SOURCE_URL} target="_blank" rel="noreferrer">Source <ArrowUpRight size={12} /></a>
              </div>
            </div>
            <Heart className="message-watermark" size={120} strokeWidth={0.45} aria-hidden="true" />
          </motion.article>
        </>
      )}
    </AnimatePresence>
  );
}
