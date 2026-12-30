import { useId } from 'react';
import { flowerPalettes } from '../data/languages';
import type { FlowerVariant } from '../data/languages';

interface Palette {
  light: string;
  base: string;
  dark: string;
  center: string;
}

interface FlowerProps {
  variant?: FlowerVariant;
  palette?: Palette;
  paletteIndex?: number;
  size?: number;
  className?: string;
  blooming?: boolean;
  sway?: boolean;
  compact?: boolean;
}

const petalPath = 'M60 62 C43 60 28 48 30 32 C32 17 48 14 58 27 C64 35 64 49 60 62Z';
const longPetalPath = 'M60 63 C48 49 45 25 60 8 C75 25 72 49 60 63Z';

function RotatedPetals({ count, path, scale = 1, offset = 0, fill, stroke, vein = false }: {
  count: number;
  path: string;
  scale?: number;
  offset?: number;
  fill: string;
  stroke: string;
  vein?: boolean;
}) {
  return (
    <>
      {Array.from({ length: count }, (_, index) => {
        const angle = offset + (360 / count) * index;
        return (
          <g key={index} transform={`translate(60 60) rotate(${angle}) scale(${scale}) translate(-60 -60)`}>
            <path d={path} fill={fill} stroke={stroke} strokeWidth="0.55" />
            {vein && <path d="M60 58 C55 44 48 30 42 23" fill="none" stroke="#fff" strokeOpacity="0.2" strokeWidth="0.7" />}
          </g>
        );
      })}
    </>
  );
}

function SeedCenter({ radius, color, light }: { radius: number; color: string; light: string }) {
  const seeds = Array.from({ length: 28 }, (_, index) => {
    const angle = index * 2.39996;
    const distance = Math.sqrt(index / 28) * radius * 0.78;
    return {
      x: 60 + Math.cos(angle) * distance,
      y: 60 + Math.sin(angle) * distance,
      r: 0.65 + (index % 3) * 0.25,
    };
  });
  return (
    <>
      <circle cx="60" cy="60" r={radius} fill={color} />
      <circle cx="55" cy="54" r={radius * 0.72} fill={light} opacity="0.12" />
      {seeds.map((seed, index) => <circle key={index} cx={seed.x} cy={seed.y} r={seed.r} fill={light} opacity="0.58" />)}
    </>
  );
}

export default function Flower({
  variant = 'rose',
  palette,
  paletteIndex = 0,
  size,
  className = '',
  blooming = false,
  sway = false,
  compact = false,
}: FlowerProps) {
  const reactId = useId();
  const id = reactId.replace(/:/g, '');
  const colors = palette ?? flowerPalettes[paletteIndex % flowerPalettes.length];
  const petalFill = `url(#${id}-petal)`;
  const petalAlt = `url(#${id}-petal-alt)`;
  const stroke = `${colors.dark}88`;

  const renderFlower = () => {
    if (compact) {
      if (variant === 'lavender' || variant === 'bluebell' || variant === 'hydrangea') {
        const florets = [[60, 24], [38, 43], [82, 43], [29, 69], [60, 62], [91, 69], [45, 91], [76, 91]];
        return <g>{florets.map(([x, y], index) => <g key={index} transform={`translate(${x} ${y})`}><ellipse cx="-5" cy="0" rx="5" ry="8" transform="rotate(-35)" fill={petalFill} /><ellipse cx="5" cy="0" rx="5" ry="8" transform="rotate(35)" fill={petalAlt} /><circle r="3" fill={colors.center} /></g>)}</g>;
      }
      if (variant === 'tulip') {
        return <g><path d="M59 103 C35 94 23 66 28 27 C45 38 55 67 59 103Z" fill={petalAlt} /><path d="M61 103 C85 94 97 66 92 27 C75 38 65 67 61 103Z" fill={petalAlt} /><path d="M60 101 C45 80 44 43 60 12 C76 43 75 80 60 101Z" fill={petalFill} /></g>;
      }
      const count = variant === 'sunflower' ? 12 : variant === 'cherry' ? 5 : variant === 'orchid' || variant === 'lily' ? 6 : variant === 'rose' || variant === 'peony' ? 8 : 9;
      return (
        <g>
          {Array.from({ length: count }, (_, index) => <ellipse key={index} cx="60" cy={variant === 'orchid' || variant === 'lily' ? 32 : 34} rx={variant === 'rose' || variant === 'peony' ? 13 : 9} ry={variant === 'orchid' || variant === 'lily' ? 27 : 25} transform={`rotate(${index * (360 / count)} 60 60)`} fill={index % 2 ? petalFill : petalAlt} stroke={stroke} strokeWidth="0.45" />)}
          {(variant === 'rose' || variant === 'peony') && Array.from({ length: 5 }, (_, index) => <ellipse key={`inner-${index}`} cx="60" cy="45" rx="8" ry="14" transform={`rotate(${index * 72} 60 60)`} fill={petalFill} />)}
          <circle cx="60" cy="60" r={variant === 'sunflower' ? 15 : variant === 'rose' || variant === 'peony' ? 6 : 9} fill={colors.center} />
          <circle cx="57" cy="57" r="2.5" fill={colors.light} opacity=".55" />
        </g>
      );
    }
    switch (variant) {
      case 'rose':
        return (
          <g filter={`url(#${id}-shadow)`}>
            <RotatedPetals count={9} path={petalPath} scale={1.08} fill={petalAlt} stroke={stroke} vein />
            <RotatedPetals count={8} path={petalPath} scale={0.82} offset={20} fill={petalFill} stroke={stroke} vein />
            <RotatedPetals count={7} path={petalPath} scale={0.57} offset={12} fill={petalAlt} stroke={stroke} />
            <path d="M60 62 C48 58 46 45 55 39 C66 32 75 43 69 52 C64 60 54 55 56 48 C58 43 64 44 63 49" fill="none" stroke={colors.dark} strokeWidth="3.2" strokeLinecap="round" opacity="0.72" />
            <path d="M60 59 C52 54 52 46 58 42 C65 38 70 45 66 50" fill="none" stroke={colors.light} strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
          </g>
        );
      case 'peony':
        return (
          <g filter={`url(#${id}-shadow)`}>
            {Array.from({ length: 10 }, (_, index) => (
              <ellipse key={`outer-${index}`} cx="60" cy="31" rx="17" ry="29" transform={`rotate(${index * 36} 60 60)`} fill={petalAlt} stroke={stroke} strokeWidth="0.6" />
            ))}
            {Array.from({ length: 8 }, (_, index) => (
              <ellipse key={`middle-${index}`} cx="60" cy="39" rx="13" ry="22" transform={`rotate(${index * 45 + 18} 60 60)`} fill={petalFill} stroke={stroke} strokeWidth="0.55" />
            ))}
            {Array.from({ length: 6 }, (_, index) => (
              <ellipse key={`inner-${index}`} cx="60" cy="46" rx="9" ry="15" transform={`rotate(${index * 60 + 8} 60 60)`} fill={petalAlt} stroke={stroke} strokeWidth="0.5" />
            ))}
            <circle cx="60" cy="60" r="7" fill={colors.dark} opacity="0.55" />
            <circle cx="58" cy="57" r="3" fill={colors.light} opacity="0.55" />
          </g>
        );
      case 'daisy':
      case 'jasmine': {
        const petalCount = variant === 'daisy' ? 13 : 7;
        return (
          <g filter={`url(#${id}-shadow)`}>
            {Array.from({ length: petalCount }, (_, index) => (
              <ellipse key={index} cx="60" cy={variant === 'daisy' ? 29 : 32} rx={variant === 'daisy' ? 7.5 : 8.5} ry={variant === 'daisy' ? 29 : 25} transform={`rotate(${index * (360 / petalCount)} 60 60)`} fill={petalFill} stroke={stroke} strokeWidth="0.55" />
            ))}
            <SeedCenter radius={variant === 'daisy' ? 13 : 9} color={colors.center} light="#fff4c4" />
          </g>
        );
      }
      case 'sunflower':
        return (
          <g filter={`url(#${id}-shadow)`}>
            {Array.from({ length: 18 }, (_, index) => (
              <path key={index} d={longPetalPath} transform={`rotate(${index * 20} 60 60)`} fill={petalFill} stroke={stroke} strokeWidth="0.6" />
            ))}
            {Array.from({ length: 18 }, (_, index) => (
              <path key={`inner-${index}`} d={longPetalPath} transform={`translate(60 60) rotate(${index * 20 + 10}) scale(.78) translate(-60 -60)`} fill={petalAlt} stroke={stroke} strokeWidth="0.45" />
            ))}
            <SeedCenter radius={19} color={colors.center} light="#d99b55" />
          </g>
        );
      case 'tulip':
        return (
          <g filter={`url(#${id}-shadow)`}>
            <path d="M59 103 C35 94 23 66 28 27 C45 38 55 67 59 103Z" fill={petalAlt} stroke={stroke} strokeWidth="0.8" />
            <path d="M61 103 C85 94 97 66 92 27 C75 38 65 67 61 103Z" fill={petalAlt} stroke={stroke} strokeWidth="0.8" />
            <path d="M60 101 C45 80 44 43 60 12 C76 43 75 80 60 101Z" fill={petalFill} stroke={stroke} strokeWidth="0.8" />
            <path d="M60 91 C55 66 55 38 60 20" fill="none" stroke={colors.light} strokeWidth="1.4" opacity="0.38" />
            <path d="M42 94 C30 91 20 99 18 110 C33 111 44 105 52 99M78 94 C90 91 100 99 102 110 C87 111 76 105 68 99" fill="#557c62" opacity="0.9" />
          </g>
        );
      case 'cherry':
        return (
          <g filter={`url(#${id}-shadow)`}>
            {Array.from({ length: 5 }, (_, index) => (
              <path key={index} d="M60 61 C45 57 35 44 38 29 C40 19 49 15 55 22 L60 29 L65 22 C71 15 80 19 82 29 C85 44 75 57 60 61Z" transform={`rotate(${index * 72} 60 60)`} fill={petalFill} stroke={stroke} strokeWidth="0.65" />
            ))}
            {Array.from({ length: 9 }, (_, index) => {
              const angle = index * 40 * Math.PI / 180;
              const x = 60 + Math.cos(angle) * 15;
              const y = 60 + Math.sin(angle) * 15;
              return <g key={index}><line x1="60" y1="60" x2={x} y2={y} stroke="#a86c67" strokeWidth="0.8" /><circle cx={x} cy={y} r="1.8" fill="#e7b85e" /></g>;
            })}
            <circle cx="60" cy="60" r="4" fill="#f5d78a" />
          </g>
        );
      case 'lavender':
        return (
          <g filter={`url(#${id}-shadow)`}>
            {[38, 60, 82].map((x, stemIndex) => (
              <g key={x}>
                <path d={`M60 112 Q${x} 75 ${x + (stemIndex - 1) * 5} 12`} fill="none" stroke="#66816a" strokeWidth="2" />
                {Array.from({ length: 8 }, (_, index) => {
                  const y = 20 + index * 8;
                  const spread = 5 + index * 0.45;
                  return <g key={index}><ellipse cx={x - spread} cy={y} rx="5" ry="8" transform={`rotate(-35 ${x - spread} ${y})`} fill={index % 2 ? petalFill : petalAlt} /><ellipse cx={x + spread} cy={y + 3} rx="5" ry="8" transform={`rotate(35 ${x + spread} ${y + 3})`} fill={petalFill} /></g>;
                })}
              </g>
            ))}
          </g>
        );
      case 'orchid':
        return (
          <g filter={`url(#${id}-shadow)`}>
            <ellipse cx="60" cy="28" rx="15" ry="27" fill={petalFill} stroke={stroke} strokeWidth="0.7" />
            <ellipse cx="32" cy="52" rx="15" ry="27" transform="rotate(-48 32 52)" fill={petalAlt} stroke={stroke} strokeWidth="0.7" />
            <ellipse cx="88" cy="52" rx="15" ry="27" transform="rotate(48 88 52)" fill={petalAlt} stroke={stroke} strokeWidth="0.7" />
            <ellipse cx="39" cy="83" rx="13" ry="24" transform="rotate(38 39 83)" fill={petalFill} stroke={stroke} strokeWidth="0.7" />
            <ellipse cx="81" cy="83" rx="13" ry="24" transform="rotate(-38 81 83)" fill={petalFill} stroke={stroke} strokeWidth="0.7" />
            <path d="M60 53 C42 57 43 83 60 94 C77 83 78 57 60 53Z" fill={colors.dark} opacity="0.85" />
            <path d="M60 61 C51 68 53 79 60 84 C67 79 69 68 60 61Z" fill={colors.light} />
            <circle cx="56" cy="66" r="3" fill={colors.center} /><circle cx="64" cy="66" r="3" fill={colors.center} />
            {[45, 52, 68, 75].map((y) => <path key={y} d={`M47 ${y} Q60 ${y + 5} 73 ${y}`} fill="none" stroke={colors.dark} strokeWidth="1" opacity="0.55" />)}
          </g>
        );
      case 'lily':
        return (
          <g filter={`url(#${id}-shadow)`}>
            {Array.from({ length: 6 }, (_, index) => <path key={index} d={longPetalPath} transform={`rotate(${index * 60} 60 60)`} fill={index % 2 ? petalFill : petalAlt} stroke={stroke} strokeWidth="0.65" />)}
            {Array.from({ length: 6 }, (_, index) => {
              const angle = index * 60 * Math.PI / 180;
              const x = 60 + Math.cos(angle) * 23;
              const y = 60 + Math.sin(angle) * 23;
              return <g key={index}><path d={`M60 64 Q${60 + Math.cos(angle) * 10} ${60 + Math.sin(angle) * 10} ${x} ${y}`} fill="none" stroke="#8c7353" strokeWidth="1.2" /><ellipse cx={x} cy={y} rx="4" ry="2" transform={`rotate(${index * 60} ${x} ${y})`} fill="#9b5e43" /></g>;
            })}
            <circle cx="60" cy="60" r="5" fill="#d7bd68" />
          </g>
        );
      case 'hydrangea': {
        const florets = [[60, 27], [35, 42], [85, 42], [26, 70], [60, 62], [94, 70], [43, 91], [78, 91]];
        return (
          <g filter={`url(#${id}-shadow)`}>
            {florets.map(([x, y], floretIndex) => (
              <g key={floretIndex} transform={`translate(${x} ${y}) scale(.62) translate(-60 -60)`}>
                {Array.from({ length: 4 }, (_, index) => <ellipse key={index} cx="60" cy="43" rx="12" ry="19" transform={`rotate(${index * 90 + 45} 60 60)`} fill={floretIndex % 2 ? petalFill : petalAlt} stroke={stroke} strokeWidth="0.7" />)}
                <circle cx="60" cy="60" r="5" fill={colors.center} />
              </g>
            ))}
          </g>
        );
      }
      case 'bluebell':
        return (
          <g filter={`url(#${id}-shadow)`}>
            <path d="M28 10 Q65 40 92 108M55 5 Q60 55 45 112M82 20 Q85 62 72 105" fill="none" stroke="#5f7d68" strokeWidth="2.2" />
            {[[37, 35, -25], [52, 52, 18], [72, 40, -12], [83, 67, 22], [46, 82, -18], [69, 91, 12]].map(([x, y, rotation], index) => (
              <path key={index} d="M0 0 C-13 4 -16 20 -11 29 L-5 25 L0 31 L5 25 L11 29 C16 20 13 4 0 0Z" transform={`translate(${x} ${y}) rotate(${rotation}) scale(.72)`} fill={index % 2 ? petalFill : petalAlt} stroke={stroke} strokeWidth="1" />
            ))}
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={`flower-svg ${className}`}
      aria-hidden="true"
      focusable="false"
      style={size ? { width: size, height: size } : undefined}
    >
      <defs>
        <radialGradient id={`${id}-petal`} cx="32%" cy="22%" r="85%">
          <stop offset="0%" stopColor={colors.light} />
          <stop offset="42%" stopColor={colors.base} />
          <stop offset="100%" stopColor={colors.dark} />
        </radialGradient>
        <linearGradient id={`${id}-petal-alt`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={colors.light} />
          <stop offset="52%" stopColor={colors.base} />
          <stop offset="100%" stopColor={colors.dark} />
        </linearGradient>
        <filter id={`${id}-shadow`} x="-40%" y="-40%" width="180%" height="190%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.2" floodColor={colors.dark} floodOpacity="0.28" />
        </filter>
      </defs>
      <g className={`flower-head ${blooming ? 'is-blooming' : ''} ${sway ? 'is-swaying' : ''}`}>
        {renderFlower()}
      </g>
    </svg>
  );
}
