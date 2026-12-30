import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowLeft, Heart, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import Brand from './Brand';
import CrackerCelebration from './CrackerCelebration';
import FairyLights from './FairyLights';
import Flower from './Flower';

const stars = Array.from({ length: 42 }, (_, index) => ({
  left: (index * 37 + 11) % 100,
  top: (index * 53 + 7) % 72,
  size: 1 + (index % 3) * 0.65,
  delay: `${(index % 9) * -0.61}s`,
}));

type StarStyle = CSSProperties & Record<`--${string}`, string>;

export default function NewYearPage({ onBack }: { onBack: () => void }) {
  const [lightsOn, setLightsOn] = useState(true);
  const [celebrationKey, setCelebrationKey] = useState(0);
  const [showCrackers, setShowCrackers] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const celebrate = () => {
    setLightsOn(true);
    setCelebrationKey((key) => key + 1);
    setShowCrackers(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setShowCrackers(false), 4800);
  };

  const scrollToLetter = () => {
    document.getElementById('new-year-letter')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <motion.main
      className="new-year-page"
      id="main-content"
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.65 }}
    >
      <header className="new-year-nav">
        <Brand light compact />
        <span>ONE MORE PAGE · JUST FOR YOU</span>
        <button type="button" onClick={onBack}><ArrowLeft size={15} /> Back to our garden</button>
      </header>

      <section className="new-year-hero" aria-labelledby="new-year-title">
        <div className="new-year-sky" aria-hidden="true">
          {stars.map((star, index) => <span key={index} className="new-year-star" style={{ left: `${star.left}%`, top: `${star.top}%`, width: star.size, height: star.size, '--star-delay': star.delay } as StarStyle} />)}
        </div>
        <img className="new-year-garden" src="/images/midnight-garden.jpg" alt="" loading="lazy" />
        <div className="new-year-hero-shade" />
        <FairyLights lightsOn={lightsOn} onToggle={() => setLightsOn((on) => !on)} />

        <motion.div
          className="new-year-hero-content"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="new-year-kicker"><i /> 2027 · BEFORE THE CLOCK CHANGES <i /></span>
          <h1 id="new-year-title">Happy New Year,<br /><em>Samiya.</em></h1>
          <p>No big speech. Just a little light, a little noise,<br className="desktop-break" /> and something I wanted to tell you before the year changes.</p>
          <div className="new-year-actions">
            <button type="button" className="button new-year-celebrate-button" onClick={celebrate}><Sparkles size={17} /> Light up the sky</button>
            <button type="button" className="button new-year-letter-button" onClick={scrollToLetter}>Read the letter <ArrowDown size={16} /></button>
          </div>
          <span className="cracker-note">A few tiny crackers. No loud noises, promise.</span>
        </motion.div>

        {showCrackers && <CrackerCelebration key={celebrationKey} burstId={celebrationKey} />}
        {reduceMotion && celebrationKey > 0 && <p className="quiet-celebration">Happy New Year, Samiya. Here’s to a gentle year.</p>}
        <span className="sr-only" aria-live="polite">{celebrationKey > 0 ? 'Happy New Year, Samiya!' : ''}</span>
        <span className="new-year-scroll-cue" aria-hidden="true">THE LETTER IS JUST BELOW <ArrowDown size={13} /></span>
      </section>

      <section className="new-year-letter-section" id="new-year-letter" aria-labelledby="letter-title">
        <div className="letter-section-heading">
          <span className="section-eyebrow">A LETTER FOR YOU</span>
          <h2 id="letter-title">Just a few things<br /><em>I meant to say.</em></h2>
        </div>

        <motion.article
          className="letter-paper"
          aria-label="New Year letter from Yousuf to Samiya"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
        >
          <div className="letter-paper-top"><span>FOR SAMIYA</span><span>NEW YEAR · 2027</span></div>
          <span className="letter-flower" aria-hidden="true"><Flower variant="rose" paletteIndex={0} size={76} /></span>
          <div className="letter-body">
            <p className="letter-salutation">Samiya,</p>
            <p>No fancy words today. Just me, hoping the new year is gentle with you.</p>
            <p>I hope you finally get the rest you keep postponing. I hope you laugh at the silly things, make time for what you love, and stop being so hard on yourself when a day goes wrong.</p>
            <p>I can’t promise that everything will be perfect. I can promise that you won’t have to pretend with me. Bad day? Come as you are. I’ll listen. I’ll stay. We’ll figure it out.</p>
            <p>I like the life I have when you’re in it. I hope you know that.</p>
            <p className="letter-wish">Happy New Year, Samiya. Here’s to another year of small wins, late-night talks, and us.</p>
            <p className="letter-bengali" lang="bn" dir="ltr">তোমাকে অনেক ভালোবাসি। নতুন বছরটা তোমার জন্য সুন্দর হোক।</p>
            <div className="letter-signature"><span>Yours,</span><strong>Yousuf <Heart size={19} fill="currentColor" /></strong></div>
          </div>
        </motion.article>

        <p className="letter-footnote">Written slowly. Meant honestly.</p>
        <div className="letter-bottom-actions">
          <button type="button" className="button button-outline" onClick={onBack}><ArrowLeft size={16} /> Back to our flower garden</button>
          <button type="button" className="new-year-watch-again" onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })}><Sparkles size={14} /> Watch the lights again</button>
        </div>
        <footer className="new-year-footer"><span>FOR SAMIYA · FROM YOUSUF</span><span>2027</span></footer>
      </section>
    </motion.main>
  );
}
