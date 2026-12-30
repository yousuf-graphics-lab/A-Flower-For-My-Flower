import type { CSSProperties } from 'react';

const bulbColors = ['#ffd78e', '#fff1c7', '#f3b8c5', '#ffd78e', '#d9c8ff'];
const bulbs = Array.from({ length: 24 }, (_, index) => {
  const t = (index + 0.5) / 24;
  const x = 2 * (1 - t) * t * 720 + t * t * 1480 - (1 - t) * (1 - t) * 40;
  const y = (1 - t) * (1 - t) * 18 + 2 * (1 - t) * t * 170 + t * t * 18;
  return { x, y, color: bulbColors[index % bulbColors.length], delay: `${(index % 8) * -0.43}s` };
});

type BulbStyle = CSSProperties & Record<`--${string}`, string>;

export default function FairyLights({ lightsOn, onToggle }: { lightsOn: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      className={`fairy-lights ${lightsOn ? 'is-on' : 'is-off'}`}
      onClick={onToggle}
      aria-pressed={lightsOn}
      aria-label={lightsOn ? 'Turn the fairy lights off' : 'Turn the fairy lights on'}
      title={lightsOn ? 'Turn the fairy lights off' : 'Turn the fairy lights on'}
    >
      <svg viewBox="0 0 1440 150" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <path d="M-40 18 Q720 170 1480 18" fill="none" stroke="#6f5c58" strokeWidth="2" opacity=".75" />
        {bulbs.map((bulb, index) => (
          <g key={index} className="fairy-bulb" style={{ '--bulb-delay': bulb.delay, '--bulb-color': bulb.color } as BulbStyle}>
            <line x1={bulb.x} y1={bulb.y} x2={bulb.x} y2={bulb.y + 10} stroke="#6f5c58" strokeWidth="1.5" />
            <rect x={bulb.x - 3} y={bulb.y + 7} width="6" height="5" rx="1.5" fill="#75625c" />
            <circle className="fairy-bulb-halo" cx={bulb.x} cy={bulb.y + 16} r="13" fill={bulb.color} opacity=".16" />
            <circle className="fairy-bulb-core" cx={bulb.x} cy={bulb.y + 16} r="4.5" fill={bulb.color} />
            <circle cx={bulb.x - 1.4} cy={bulb.y + 14.5} r="1.2" fill="#fff" opacity=".72" />
          </g>
        ))}
      </svg>
    </button>
  );
}
