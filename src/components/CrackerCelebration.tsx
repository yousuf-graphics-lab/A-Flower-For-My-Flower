import { motion, useReducedMotion } from 'framer-motion';
import type { CSSProperties } from 'react';

const sparkColors = ['#ffd78e', '#fff1c7', '#f3b8c5', '#d9c8ff', '#f5a96f'];

type CrackerStyle = CSSProperties & Record<`--${string}`, string>;

export default function CrackerCelebration({ burstId }: { burstId: number }) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;

  const crackers = Array.from({ length: 7 }, (_, index) => ({
    left: 10 + ((index * 29 + burstId * 17) % 80),
    top: 20 + ((index * 19 + burstId * 11) % 34),
    delay: index * 0.19,
    color: sparkColors[index % sparkColors.length],
  }));

  return (
    <div className="cracker-celebration" aria-hidden="true">
      {crackers.map((cracker, crackerIndex) => (
        <span
          className="cracker"
          key={`${burstId}-${crackerIndex}`}
          style={{ left: `${cracker.left}%`, top: `${cracker.top}%`, '--cracker-color': cracker.color } as CrackerStyle}
        >
          <motion.span
            className="cracker-flash"
            initial={{ opacity: 0, scale: 0.2 }}
            animate={{ opacity: [0, 0.9, 0], scale: [0.2, 1, 1.8] }}
            transition={{ duration: 0.65, delay: cracker.delay, ease: 'easeOut' }}
          />
          {Array.from({ length: 18 }, (_, sparkIndex) => {
            const angle = (sparkIndex / 18) * Math.PI * 2 + crackerIndex * 0.21;
            const distance = 42 + (sparkIndex % 4) * 13;
            return (
              <motion.i
                key={sparkIndex}
                className="cracker-spark"
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                animate={{
                  x: Math.cos(angle) * distance,
                  y: Math.sin(angle) * distance + 24,
                  opacity: [0, 1, 1, 0],
                  scale: [0.4, 1, 0.8, 0.1],
                }}
                transition={{ duration: 1.25, delay: cracker.delay + 0.08 + (sparkIndex % 3) * 0.025, ease: 'easeOut' }}
              />
            );
          })}
        </span>
      ))}
    </div>
  );
}
