import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Heart, Shuffle, Sparkles } from 'lucide-react';
import { LANGUAGE_COUNT, TOTAL_BLOSSOM_COUNT } from '../data/languages';
import type { Language } from '../data/languages';
import BloomMessage from './BloomMessage';
import FlowerMandala from './FlowerMandala';
import PetalField from './PetalField';

const flowerNames = ['Red roses', 'Pink peonies', 'White jasmine', 'Tulips', 'Sunflowers', 'Cherry blossoms', 'Lilies', 'Orchids', 'Lavender', 'Bluebells'];

interface GardenSectionProps {
  selected: Language | null;
  discovered: Set<string>;
  onSelect: (language: Language) => void;
  onRandom: () => void;
  onClose: () => void;
  onExplore: () => void;
}

export default function GardenSection({ selected, discovered, onSelect, onRandom, onClose, onExplore }: GardenSectionProps) {
  const reduceMotion = useReducedMotion();
  const progress = Math.round((discovered.size / LANGUAGE_COUNT) * 100);
  return (
    <section className="garden-section" id="garden" aria-labelledby="garden-title">
      <div className="garden-stage">
        <img className="garden-stage-background" src="/images/midnight-garden.jpg" alt="" loading="lazy" />
        <div className="garden-stage-overlay" />
        <PetalField count={20} className="garden-petals" />
        <div className="garden-stage-topline">
          <span><Sparkles size={13} /> THE MAGICAL FLOWER UNIVERSE</span>
          <span>EST. IN A HEART THAT CHOOSES YOU</span>
        </div>
        <div className="garden-layout">
          <motion.div
            className="garden-copy"
            initial={{ opacity: 0, x: reduceMotion ? 0 : -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 0.2 }}
          >
            <span className="section-eyebrow section-eyebrow-light">WELCOME TO YOUR FLOWER WORLD</span>
            <h2 id="garden-title">Every bloom knows<br />your name, <em>Samiya.</em></h2>
            <p className="garden-intro">Wander slowly. Choose a flower, or let one choose you. Somewhere in all these petals is a new way to say the same old, forever thing.</p>
            <div className="garden-actions">
              <button type="button" className="button button-rose" onClick={onRandom}><Shuffle size={16} /> Pick a surprise flower <Heart size={15} /></button>
              <button type="button" className="button button-ghost-light" onClick={onExplore}>Explore all languages <ArrowDown size={16} /></button>
            </div>
            <div className="discovery-card">
              <div className="discovery-number"><strong>{discovered.size}</strong><span>/ {LANGUAGE_COUNT}</span></div>
              <div className="discovery-copy"><span>love messages discovered</span><div className="discovery-track"><span style={{ width: `${progress}%` }} /></div></div>
              <span className="discovery-percent">{progress}%</span>
            </div>
            <div className="garden-reveal-slot">
              <AnimatePresence mode="wait">
                {selected ? (
                  <BloomMessage key={selected.id} language={selected} onClose={onClose} onRandom={onRandom} mode="panel" index={discovered.size} />
                ) : (
                  <motion.div className="garden-whisper" key="whisper" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <span className="whisper-icon">♡</span>
                    <p>Every flower is listening.<br /><em>Which one will you choose?</em></p>
                    <span className="whisper-small">A little magic is waiting in every petal.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
          <div className="garden-visual">
            <FlowerMandala selected={selected} discovered={discovered} onSelect={onSelect} onRandom={onRandom} />
          </div>
        </div>
        <div className="garden-stage-footer">
          <div className="flower-name-list">{flowerNames.map((name, index) => <span key={name}><i className={`flower-dot flower-dot-${index % 6}`} />{name}</span>)}</div>
          <span className="decorative-count">{TOTAL_BLOSSOM_COUNT.toLocaleString()} blossoms · {LANGUAGE_COUNT} interactive sourced voices</span>
        </div>
      </div>
    </section>
  );
}
