import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { romanticMessages, ultimateMessage } from '../data/languages';
import HeartBurst from './HeartBurst';
import PetalField from './PetalField';

export default function SpecialSection() {
  const [messageIndex, setMessageIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const revealMessage = () => {
    setMessageIndex((current) => {
      if (romanticMessages.length < 2) return 0;
      let next = Math.floor(Math.random() * romanticMessages.length);
      if (next === current) next = (next + 1) % romanticMessages.length;
      return next;
    });
  };

  return (
    <section className="special-section" id="feeling" aria-labelledby="feeling-title">
      <PetalField count={16} className="special-petals" />
      <div className="special-glow" />
      <div className="special-layout">
        <motion.div className="special-copy" initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: reduceMotion ? 0 : 0.8 }}>
          <span className="section-eyebrow section-eyebrow-light"><Sparkles size={13} /> A NOTE BETWEEN THE PETALS</span>
          <h2 id="feeling-title">Different Languages,<br /><em>Same Feeling.</em></h2>
          <p className="special-message">Maybe there are a thousand languages in this world, but my heart has only one way of speaking. No matter which language I choose, every word leads back to you, <strong>Samiya.</strong></p>
          <div className="surprise-wrap">
            <button type="button" className="button button-ivory surprise-button" onClick={revealMessage}>Tell Me Something Beautiful <Heart size={17} fill="currentColor" /></button>
            <span>no occasion needed · just because it’s you</span>
          </div>
          <div className="surprise-message-slot" aria-live="polite">
            <AnimatePresence mode="wait">
              {messageIndex !== null ? (
                <motion.blockquote key={messageIndex} className="surprise-message" initial={{ opacity: 0, y: reduceMotion ? 0 : 14, rotate: reduceMotion ? 0 : -1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }} transition={{ duration: reduceMotion ? 0 : 0.45 }}>
                  <HeartBurst burstKey={messageIndex} />
                  <span className="quote-mark">“</span>
                  <p>{romanticMessages[messageIndex]}</p>
                  <footer>— a little truth from Yousuf</footer>
                </motion.blockquote>
              ) : (
                <motion.p key="empty" className="surprise-placeholder" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>There is always something beautiful left unsaid.</motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
        <motion.div className="bouquet-wrap" initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.9, rotate: reduceMotion ? 0 : 4 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduceMotion ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}>
          <div className="bouquet-halo" />
          <div className="bouquet-orbit bouquet-orbit-one" /><div className="bouquet-orbit bouquet-orbit-two" />
          <motion.img src="/images/bouquet.jpg" alt="A romantic bouquet of pink peonies, red roses, jasmine and lavender tied with an ivory ribbon" loading="lazy" animate={reduceMotion ? undefined : { y: [0, -10, 0], rotate: [0, 1.2, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} />
          <span className="bouquet-caption">picked for you, in every season ♡</span>
        </motion.div>
      </div>
      <div className="ultimate-message">
        <span className="ultimate-line" />
        <div className="ultimate-copy">
          <p>“{ultimateMessage}”</p>
          <span className="ultimate-signature">Yousuf · always</span>
        </div>
        <span className="ultimate-line" />
      </div>
    </section>
  );
}
