import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUp, Heart } from 'lucide-react';
import { useId } from 'react';
import type { CSSProperties } from 'react';
import { flowerPalettes, flowerVariants, LANGUAGE_COUNT } from '../data/languages';
import Brand from './Brand';
import Flower from './Flower';
import PetalField from './PetalField';

const heartPoints = Array.from({ length: 72 }, (_, index) => {
  const t = (index / 72) * Math.PI * 2;
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return { x: 300 + x * 14.2, y: 252 - y * 14.2 };
});
const heartPath = `${heartPoints.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(2)} ${point.y.toFixed(2)}`).join(' ')} Z`;

type HeartFlowerStyle = CSSProperties & Record<`--${string}`, string | number>;

export default function FinalScreen({ onReturn, onNewYear }: { onReturn: () => void; onNewYear: () => void }) {
  const id = useId().replace(/:/g, '');
  const reduceMotion = useReducedMotion();
  return (
    <section className="final-section" id="forever" aria-labelledby="final-title">
      <img className="final-background" src="/images/midnight-garden.jpg" alt="" loading="lazy" />
      <div className="final-overlay" />
      <PetalField count={30} className="final-petals" />
      <header className="final-header"><Brand light /><span>THE FLOWER GARDEN · FOREVER</span><Heart size={16} /></header>
      <div className="final-content">
        <motion.div className="final-heading" initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduceMotion ? 0 : 0.8 }}>
          <span className="section-eyebrow section-eyebrow-light">AND SO, MY LOVE</span>
          <h2 id="final-title">Every road leads<br /><em>back to you.</em></h2>
        </motion.div>
        <motion.div className="final-heart" initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduceMotion ? 0 : 1.3, ease: [0.22, 1, 0.36, 1] }}>
          <div className="final-heart-aura" />
          <svg className="heart-shape" viewBox="0 0 600 540" aria-hidden="true">
            <defs>
              <pattern id={`${id}-heart-flowers`} width="30" height="30" patternUnits="userSpaceOnUse">
                <rect width="30" height="30" fill="#a94362" />
                <g transform="translate(8 8)">{[0, 72, 144, 216, 288].map((angle) => <ellipse key={angle} cx="0" cy="-4.5" rx="3.2" ry="5.2" transform={`rotate(${angle})`} fill="#f4b8c8" />)}<circle r="2.4" fill="#f5cf7d" /></g>
                <g transform="translate(23 23) scale(.72)">{[0, 60, 120, 180, 240, 300].map((angle) => <ellipse key={angle} cx="0" cy="-4.5" rx="3" ry="5" transform={`rotate(${angle})`} fill="#fff0ed" />)}<circle r="2.2" fill="#d77c99" /></g>
                <circle cx="24" cy="6" r="3" fill="#d77c99" /><circle cx="5" cy="25" r="2.5" fill="#f7d6df" />
              </pattern>
              <radialGradient id={`${id}-heart-shade`} cx="45%" cy="35%" r="75%"><stop offset="0%" stopColor="#ffd9e1" stopOpacity=".18" /><stop offset="100%" stopColor="#3d1029" stopOpacity=".52" /></radialGradient>
              <filter id={`${id}-heart-glow`} x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="0" stdDeviation="14" floodColor="#f7a9c2" floodOpacity=".35" /></filter>
            </defs>
            <path d={heartPath} fill={`url(#${id}-heart-flowers)`} stroke="#f7c6d3" strokeWidth="2" filter={`url(#${id}-heart-glow)`} />
            <path d={heartPath} fill={`url(#${id}-heart-shade)`} />
          </svg>
          <div className="heart-outline-flowers" aria-hidden="true">
            {heartPoints.filter((_, index) => index % 2 === 0).map((point, index) => (
              <span key={index} style={{ left: `${(point.x / 600) * 100}%`, top: `${(point.y / 540) * 100}%`, '--heart-flower-delay': `${index * -0.17}s` } as HeartFlowerStyle}>
                <Flower variant={flowerVariants[index % flowerVariants.length]} paletteIndex={index % flowerPalettes.length} size={index % 3 === 0 ? 30 : 24} sway={!reduceMotion} />
              </span>
            ))}
          </div>
          <div className="final-heart-copy">
            <p>1000 Languages.<br />1000 Flowers.<br />One Girl.<br />One Heart.<br /><em>Forever You, Samiya.</em></p>
          </div>
        </motion.div>
        <motion.div className="final-signature" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: reduceMotion ? 0 : 0.5, duration: reduceMotion ? 0 : 0.8 }}>
          <span>With all my love,</span>
          <strong>Yousuf <Heart size={22} fill="currentColor" /></strong>
        </motion.div>
        <p className="final-honesty">The poetry dreams of 1000. This honest edition holds {LANGUAGE_COUNT} sourced language entries; the other blossoms are wishes, never invented translations.</p>
        <div className="final-actions">
          <button type="button" className="button button-rose final-new-year" onClick={onNewYear}>One more page for you <ArrowRight size={16} /></button>
          <button type="button" className="button button-ghost-light final-return" onClick={onReturn}><ArrowUp size={16} /> Wander through our garden again</button>
        </div>
      </div>
      <footer className="final-footer"><span>MADE FOR SAMIYA · WITH ALL MY HEART</span><span>1000 ways · one love · always</span></footer>
    </section>
  );
}
