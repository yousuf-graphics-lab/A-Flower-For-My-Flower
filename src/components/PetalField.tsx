import type { CSSProperties } from 'react';

const random = (index: number, salt: number) => {
  const value = Math.sin(index * 91.733 + salt * 37.119) * 43758.5453;
  return value - Math.floor(value);
};

const petals = Array.from({ length: 30 }, (_, index) => ({
  left: random(index, 1) * 100,
  size: 7 + random(index, 2) * 13,
  delay: -random(index, 3) * 18,
  duration: 12 + random(index, 4) * 15,
  drift: -90 + random(index, 5) * 180,
  rotate: random(index, 6) * 360,
  opacity: 0.25 + random(index, 7) * 0.5,
  color: index % 4,
}));

const particles = Array.from({ length: 28 }, (_, index) => ({
  left: random(index, 11) * 100,
  top: random(index, 12) * 100,
  size: 1.5 + random(index, 13) * 3,
  delay: -random(index, 14) * 8,
  duration: 4 + random(index, 15) * 6,
}));

type CustomStyle = CSSProperties & Record<`--${string}`, string | number>;

export default function PetalField({ count = 30, className = '' }: { count?: number; className?: string }) {
  return (
    <div className={`petal-field ${className}`} aria-hidden="true">
      {petals.slice(0, count).map((petal, index) => (
        <span
          key={`petal-${index}`}
          className={`floating-petal petal-color-${petal.color}`}
          style={
            {
              '--petal-left': `${petal.left}%`,
              '--petal-size': `${petal.size}px`,
              '--petal-delay': `${petal.delay}s`,
              '--petal-duration': `${petal.duration}s`,
              '--petal-drift': `${petal.drift}px`,
              '--petal-rotate': `${petal.rotate}deg`,
              '--petal-opacity': petal.opacity,
            } as CustomStyle
          }
        />
      ))}
      {particles.map((particle, index) => (
        <span
          key={`particle-${index}`}
          className="glow-particle"
          style={
            {
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              width: particle.size,
              height: particle.size,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
