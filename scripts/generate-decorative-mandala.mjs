import { writeFileSync } from 'node:fs';

// 794 static blossoms + 206 interactive React blooms = exactly 1,000 visible flowers.
// The static rings sit between the interactive rings, creating quieter bands of detail.
const rings = [
  { radius: 21, count: 40, scale: 0.46 },
  { radius: 28, count: 60, scale: 0.43 },
  { radius: 30, count: 80, scale: 0.41 },
  { radius: 36, count: 100, scale: 0.39 },
  { radius: 38, count: 120, scale: 0.37 },
  { radius: 43.5, count: 140, scale: 0.35 },
  { radius: 45.5, count: 160, scale: 0.33 },
  { radius: 48.6, count: 94, scale: 0.30 },
];

const palettes = [
  { light: '#fff4f6', base: '#e7a9bb', dark: '#bd718c', center: '#eac87e' },
  { light: '#fffdf8', base: '#ead9d7', dark: '#c5a4b0', center: '#d9ae5f' },
  { light: '#f4efff', base: '#c4b2df', dark: '#8f739f', center: '#f0d28c' },
  { light: '#fff0f3', base: '#d88fa5', dark: '#a95470', center: '#f2cf83' },
  { light: '#fffaf0', base: '#e8c9b4', dark: '#bd8f7d', center: '#d9ad5f' },
  { light: '#f8f1fb', base: '#d5b4d7', dark: '#a374a5', center: '#f0cd7d' },
  { light: '#fff8e9', base: '#e7c6b5', dark: '#b98d7d', center: '#d7a64d' },
  { light: '#fff5f7', base: '#efb8c8', dark: '#c77e98', center: '#e5b75e' },
];

const gradients = palettes.map((palette, index) => `
    <radialGradient id="petal-${index}" cx="32%" cy="22%" r="82%">
      <stop offset="0" stop-color="${palette.light}"/>
      <stop offset=".52" stop-color="${palette.base}"/>
      <stop offset="1" stop-color="${palette.dark}"/>
    </radialGradient>`).join('');

const ellipsePetals = (count, rx, ry, cy, offset = 0, fill) => Array.from({ length: count }, (_, index) =>
  `<ellipse cx="0" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${offset + index * (360 / count)})" fill="${fill}"/>`,
).join('');

const pointedPetals = (count, fill) => Array.from({ length: count }, (_, index) =>
  `<path d="M0 1 C-3.8-4-3.2-11 0-15 C3.2-11 3.8-4 0 1Z" transform="rotate(${index * (360 / count)})" fill="${fill}"/>`,
).join('');

const symbols = palettes.map((palette, index) => {
  const fill = `url(#petal-${index})`;
  const alternate = index % 2 ? palette.light : palette.base;
  let flower = '';

  if (index % 8 === 0) {
    flower = `${ellipsePetals(5, 5.8, 7.4, -7, 0, fill)}
      <circle r="3.1" fill="${palette.center}"/>
      ${Array.from({ length: 5 }, (_, stamen) => `<circle cx="${Math.cos(stamen * 1.2566) * 4.2}" cy="${Math.sin(stamen * 1.2566) * 4.2}" r=".85" fill="${palette.light}" stroke="none"/>`).join('')}`;
  } else if (index % 8 === 1 || index % 8 === 6) {
    flower = `${ellipsePetals(9, 3.2, 9, -8, 0, fill)}<circle r="3.4" fill="${palette.center}"/><circle cx="-1" cy="-1" r="1.2" fill="${palette.light}" stroke="none" opacity=".65"/>`;
  } else if (index % 8 === 2) {
    flower = `${ellipsePetals(8, 4.8, 8, -7, 0, fill)}
      ${ellipsePetals(6, 3.6, 5.2, -4, 18, alternate)}
      <path d="M-3 1 C-4-4 3-6 4-1 C5 4-2 5-2 1 C-2-2 2-2 1 1" fill="none" stroke="${palette.dark}" stroke-width="1.1" stroke-linecap="round"/>`;
  } else if (index % 8 === 3 || index % 8 === 7) {
    flower = `${ellipsePetals(10, 4.4, 8.2, -7, 0, fill)}
      ${ellipsePetals(7, 3.4, 5.4, -4, 16, alternate)}
      <circle r="3.2" fill="${palette.center}"/>`;
  } else {
    flower = `${pointedPetals(6, fill)}<circle r="3" fill="${palette.center}"/><circle r="1.25" fill="${palette.light}" stroke="none" opacity=".7"/>`;
  }

  return `\n    <g id="bloom-${index}" stroke="${palette.light}" stroke-opacity=".3" stroke-width=".35">${flower}\n    </g>`;
}).join('');

const uses = rings.flatMap((ring, ringIndex) => Array.from({ length: ring.count }, (_, index) => {
  const angleJitter = (((index * 7 + ringIndex) % 5) - 2) * 0.0025;
  const angle = (index / ring.count) * Math.PI * 2 - Math.PI / 2 + ringIndex * 0.17 + angleJitter;
  const radiusJitter = (((index * 19 + ringIndex * 7) % 7) - 3) * 0.6;
  const radius = ring.radius * 10 + radiusJitter;
  const x = 500 + Math.cos(angle) * radius;
  const y = 500 + Math.sin(angle) * radius;
  const rotation = (index * 47 + ringIndex * 23) % 360;
  const sizeJitter = 0.88 + (index % 5) * 0.045;
  const accent = index % 13 === 0 ? 1.28 : 1;
  const scale = ring.scale * sizeJitter * accent;
  const opacity = Math.min(0.82, 0.42 + (index % 6) * 0.06 + (index % 13 === 0 ? 0.1 : 0));
  const symbol = (index * 11 + ringIndex * 7) % palettes.length;
  return `    <use href="#bloom-${symbol}" transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rotation}) scale(${scale.toFixed(3)})" opacity="${opacity.toFixed(2)}"/>`;
})).join('\n');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000">
  <defs>${gradients}${symbols}
  </defs>
  <g opacity=".76">
${uses}
  </g>
</svg>\n`;

writeFileSync(new URL('../public/images/mandala-decorative.svg', import.meta.url), svg);
console.log(`Wrote ${rings.reduce((sum, ring) => sum + ring.count, 0)} decorative blossoms.`);
