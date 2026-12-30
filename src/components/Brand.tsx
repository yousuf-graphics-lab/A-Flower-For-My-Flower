import Flower from './Flower';

export default function Brand({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <div className={`brand ${light ? 'brand-light' : ''} ${compact ? 'brand-compact' : ''}`} aria-label="1000 Ways to Say I Love You">
      <span className="brand-flower"><Flower variant="rose" paletteIndex={0} size={compact ? 30 : 38} /></span>
      <span className="brand-type">
        <strong>1000 ways</strong>
        <span>to say I love you</span>
      </span>
    </div>
  );
}
