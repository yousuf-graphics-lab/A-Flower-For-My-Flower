import { useId } from 'react';

export default function FloralLettering({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  const ornament = (x: number, y: number, scale: number) => (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="#f3d5dc">
      {[0, 72, 144, 216, 288].map((angle) => <ellipse key={angle} cx="0" cy="-5" rx="3.2" ry="5.4" transform={`rotate(${angle})`} />)}
      <circle r="2.4" fill="#e7c27d" />
    </g>
  );

  return (
    <svg className={className} viewBox="0 0 420 190" role="img" aria-label="I love you Samiya, written in flowers">
      <defs>
        <linearGradient id={`${id}-lettering`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffaf3" />
          <stop offset=".48" stopColor="#f8e2e7" />
          <stop offset="1" stopColor="#dfb0c2" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-30%" y="-50%" width="160%" height="200%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#f7c6d4" floodOpacity="0.28" />
        </filter>
      </defs>
      <g filter={`url(#${id}-glow)`} textAnchor="middle" fill={`url(#${id}-lettering)`} stroke="#fff5f6" strokeOpacity="0.24" strokeWidth="0.65" paintOrder="stroke" fontFamily="Cormorant Garamond, Georgia, serif">
        <text x="210" y="78" fontSize="63" fontWeight="500" letterSpacing="4">I LOVE YOU</text>
        <text x="210" y="140" fontSize="53" fontStyle="italic" fontWeight="500" letterSpacing="8">SAMIYA</text>
      </g>
      <g opacity=".85">
        <path d="M112 164 H181 M239 164 H308" stroke="#d9b2bd" strokeOpacity=".48" strokeWidth=".8" />
        {ornament(199, 164, 0.58)}
        {ornament(221, 164, 0.58)}
        <circle cx="210" cy="164" r="1.8" fill="#e7c27d" />
      </g>
    </svg>
  );
}
