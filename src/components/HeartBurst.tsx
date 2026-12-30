import type { CSSProperties } from 'react';

type HeartStyle = CSSProperties & Record<`--${string}`, string | number>;

export default function HeartBurst({ burstKey }: { burstKey: string | number }) {
  return (
    <span className="heart-burst" key={burstKey} aria-hidden="true">
      {Array.from({ length: 9 }, (_, index) => (
        <span
          key={index}
          style={
            {
              '--heart-angle': `${index * 40}deg`,
              '--heart-distance': `${45 + (index % 3) * 18}px`,
              '--heart-delay': `${(index % 4) * 0.045}s`,
            } as HeartStyle
          }
        >{index % 2 ? '♥' : '♡'}</span>
      ))}
    </span>
  );
}
