import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Heart } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { FlowerVariant } from '../data/languages';
import Brand from './Brand';
import Flower from './Flower';
import PetalField from './PetalField';

const welcomeFlowers: { left: string; top: string; size: number; variant: FlowerVariant; palette: number; delay: string }[] = [
  { left: '48%', top: '78%', size: 88, variant: 'peony', palette: 1, delay: '-2s' },
  { left: '59%', top: '88%', size: 72, variant: 'rose', palette: 3, delay: '-4s' },
  { left: '69%', top: '76%', size: 62, variant: 'daisy', palette: 2, delay: '-1s' },
  { left: '79%', top: '88%', size: 94, variant: 'rose', palette: 0, delay: '-3s' },
  { left: '91%', top: '73%', size: 74, variant: 'tulip', palette: 0, delay: '-5s' },
  { left: '96%', top: '48%', size: 58, variant: 'cherry', palette: 1, delay: '-2.5s' },
  { left: '88%', top: '33%', size: 52, variant: 'orchid', palette: 4, delay: '-4.5s' },
  { left: '53%', top: '55%', size: 46, variant: 'jasmine', palette: 2, delay: '-1.5s' },
  { left: '66%', top: '58%', size: 48, variant: 'sunflower', palette: 5, delay: '-3.5s' },
  { left: '3%', top: '88%', size: 68, variant: 'lavender', palette: 4, delay: '-2s' },
  { left: '12%', top: '96%', size: 54, variant: 'bluebell', palette: 4, delay: '-4s' },
  { left: '39%', top: '95%', size: 58, variant: 'hydrangea', palette: 4, delay: '-1s' },
];

type FlowerStyle = CSSProperties & Record<`--${string}`, string | number>;

export default function WelcomeScreen({ onEnter, languageCount }: { onEnter: () => void; languageCount: number }) {
  const reduceMotion = useReducedMotion();
  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <motion.section
      className="welcome-screen"
      aria-labelledby="welcome-title"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: reduceMotion ? 1 : 1.025 }}
      transition={{ duration: reduceMotion ? 0 : 1.1, ease: [0.65, 0, 0.35, 1] }}
    >
      <img className="welcome-background" src="/images/garden-hero.jpg" alt="A dreamy twilight garden filled with roses, peonies, lavender and daisies" fetchPriority="high" />
      <div className="welcome-vignette" />
      <PetalField count={30} />

      <header className="welcome-header">
        <Brand light />
        <span className="welcome-edition">A PRIVATE GARDEN · MADE WITH LOVE</span>
        <span className="welcome-for">For Samiya <Heart size={13} fill="currentColor" /></span>
      </header>

      <div className="welcome-content">
        <motion.div className="welcome-eyebrow" {...reveal(0.15)}>
          <span /> YOUSUF’S LITTLE UNIVERSE, JUST FOR YOU
        </motion.div>
        <motion.h1 id="welcome-title" {...reveal(0.28)}>
          <span>A Thousand Flowers,</span>
          <span>A Thousand Languages,</span>
          <em>One Love.</em>
        </motion.h1>
        <motion.p className="welcome-subtitle" {...reveal(0.44)}>
          Every flower has a message, and every message is for you, <strong>Samiya.</strong>
        </motion.p>
        <motion.div className="welcome-action" {...reveal(0.58)}>
          <button className="enter-button" onClick={onEnter} type="button">
            <span>Enter Your Flower World</span>
            <Heart className="enter-heart" size={18} strokeWidth={1.5} />
            <ArrowDownRight className="enter-arrow" size={18} strokeWidth={1.5} />
          </button>
          <span className="welcome-honesty">{languageCount} sourced language blooms · one unlimited love</span>
        </motion.div>
      </div>

      <motion.aside className="welcome-note" {...reveal(0.85)} aria-label="A note from Yousuf">
        <span className="note-index">A NOTE FROM YOUSUF</span>
        <p>“You are my favourite<br />kind of <em>beautiful.</em>”</p>
        <span className="note-signature">always, Yousuf ♡</span>
      </motion.aside>

      <div className="welcome-flowers" aria-hidden="true">
        {welcomeFlowers.map((flower, index) => (
          <span
            className="welcome-flower"
            key={index}
            style={
              {
                left: flower.left,
                top: flower.top,
                width: flower.size,
                height: flower.size,
                '--flower-delay': flower.delay,
              } as FlowerStyle
            }
          >
            <Flower variant={flower.variant} paletteIndex={flower.palette} sway />
          </span>
        ))}
      </div>

      <div className="welcome-footer">
        <span>1000 WAYS TO SAY I LOVE YOU</span>
        <span className="welcome-footer-line" />
        <span>THE GARDEN WILL WAIT FOR YOU</span>
      </div>
    </motion.section>
  );
}
