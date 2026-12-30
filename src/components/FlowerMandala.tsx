import { motion, useReducedMotion } from 'framer-motion';
import type { CSSProperties } from 'react';
import { flowerPalettes, flowerVariants, languages } from '../data/languages';
import type { Language } from '../data/languages';
import FloralLettering from './FloralLettering';
import Flower from './Flower';
import HeartBurst from './HeartBurst';

// 26 + 42 + 66 + 72 = 206 interactive blossoms; decorative SVG supplies the other 794.
const rings = [
  { radius: 24.5, count: 26, size: 28 },
  { radius: 32.5, count: 42, size: 24 },
  { radius: 40, count: 66, size: 20 },
  { radius: 46.5, count: 72, size: 15 },
];

const mandalaFlowers = rings.flatMap((ring, ringIndex) =>
  Array.from({ length: ring.count }, (_, index) => {
    const languageIndex = rings.slice(0, ringIndex).reduce((sum, item) => sum + item.count, 0) + index;
    const angle = (index / ring.count) * Math.PI * 2 - Math.PI / 2 + ringIndex * 0.12;
    return {
      language: languages[languageIndex % languages.length],
      languageIndex,
      ringIndex,
      x: 50 + Math.cos(angle) * ring.radius,
      y: 50 + Math.sin(angle) * ring.radius,
      size: ring.size,
      angle,
    };
  }),
);

type MandalaStyle = CSSProperties & Record<`--${string}`, string | number>;

interface FlowerMandalaProps {
  selected: Language | null;
  discovered: Set<string>;
  onSelect: (language: Language) => void;
  onRandom: () => void;
}

export default function FlowerMandala({ selected, discovered, onSelect, onRandom }: FlowerMandalaProps) {
  const reduceMotion = useReducedMotion();
  return (
    <div className="mandala-wrap">
      <div className="mandala-aura" />
      <motion.div
        className="mandala"
        initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.82, rotate: reduceMotion ? 0 : -8 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: reduceMotion ? 0 : 1.5, ease: [0.22, 1, 0.36, 1] }}
        role="group"
        aria-label="A floral mandala with 1,000 blossoms, including 206 interactive language flowers"
      >
        <div className="mandala-velvet" aria-hidden="true" />
        <img className="mandala-decorative" src="/images/mandala-decorative.svg" alt="" loading="lazy" />
        <div className="mandala-orbit mandala-orbit-one" />
        <div className="mandala-orbit mandala-orbit-two" />
        <div className={`mandala-flowers ${reduceMotion ? '' : 'is-drifting'}`}>
          {mandalaFlowers.map((item, index) => {
            const isSelected = selected?.id === item.language.id;
            const isDiscovered = discovered.has(item.language.id);
            return (
              <button
                type="button"
                key={`${item.language.id}-${index}`}
                className={`mandala-flower ${isSelected ? 'is-selected' : ''} ${isDiscovered ? 'is-discovered' : ''}`}
                style={
                  {
                    left: `${item.x}%`,
                    top: `${item.y}%`,
                    '--bloom-size': `${item.size}px`,
                    '--bloom-delay': `${(index % 12) * -0.37}s`,
                    '--bloom-rotation': `${((index * 29) % 24) - 12}deg`,
                  } as MandalaStyle
                }
                onClick={() => onSelect(item.language)}
                aria-label={`Bloom ${item.language.languageName}: ${item.language.phrase}`}
                aria-pressed={isSelected}
                data-language-id={item.language.id}
              >
                <Flower
                  variant={flowerVariants[(item.languageIndex * 7 + item.ringIndex) % flowerVariants.length]}
                  paletteIndex={(item.languageIndex * 5 + item.ringIndex) % flowerPalettes.length}
                  blooming={isSelected}
                  sway={index % 9 === 0 && !reduceMotion}
                  compact
                />
                {isDiscovered && <span className="bloom-discovered-dot" />}
                {isSelected && <HeartBurst burstKey={item.language.id} />}
              </button>
            );
          })}
        </div>
        <button className="mandala-core" type="button" onClick={onRandom} aria-label="Open a surprise love language">
          <span className="core-kicker">ONE HEART · MANY VOICES</span>
          <FloralLettering className="floral-lettering" />
          <span className="core-caption">tap the heart for a surprise</span>
        </button>
      </motion.div>
      <div className="mandala-hint"><span /> every bloom holds a little forever <span /></div>
    </div>
  );
}
