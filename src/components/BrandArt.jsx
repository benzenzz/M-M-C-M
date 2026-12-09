import { MamMark } from './BrandMark';
import art from '../styles/BrandArt.module.css';

/*
 * MÂM NHÀ printed-illustration system (guidelines §7).
 * Every dish is a list of shapes, printed back to front. Each shape is printed twice, like a two-pass screen print:
 *   1. its flat colour, offset +2.5/+2.5 (misregistration) and worn by the speckle filter;
 *   2. its brown ink outline, slightly wobbled.
 * A halftone ellipse is the only shadow. New dishes are new data, never a new drawing method.
 */

const C = {
  brick: '#C8452F',
  brickDeep: '#A33520',
  turmeric: '#F2B544',
  turmericSoft: '#FBE7B8',
  green: '#5E8C4A',
  leaf: '#8DB36B',
  ink: '#4A2E22',
  caramel: '#8A4A2B',
  rice: '#FAF3E3',
  porcelain: '#FFFDF9',
};

/** Shared print filters and the halftone. Rendered once by the Layout. */
export function BrandDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
      <defs>
        <pattern id="mn-halftone" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill={C.ink} fillOpacity="0.5" />
        </pattern>
        <filter id="mn-worn" x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="4" result="speck" />
          <feColorMatrix in="speck" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  7 0 0 0 -1.85" result="mask" />
          <feComposite in="SourceGraphic" in2="mask" operator="in" result="worn" />
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="9" result="warp" />
          <feDisplacementMap in="worn" in2="warp" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="mn-ink" x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="9" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}

// Shared vessels (same 3/4 view, rim ellipse ratio ≈ 0.27, for every dish)
const potBody = [
  { d: 'M33 58H25a4 4 0 0 0 0 8h9z', f: C.brick },
  { d: 'M127 58h8a4 4 0 0 1 0 8h-9z', f: C.brick },
  { d: 'M34 58c0 28 20 44 46 44s46-16 46-44z', f: C.brick },
  { d: 'M108 90l5-7M115 85l3.5-5', ink: C.ink, w: 1.6 },
  { e: [80, 58, 47, 13], f: C.brickDeep },
  { e: [80, 58, 40, 10], f: C.caramel },
];
const bowlBody = (rimY, rx) => [
  { d: `M${80 - rx} ${rimY}c2 28 24 46 ${rx} 46s${rx - 2}-18 ${rx}-46z`, f: C.porcelain },
  { d: `M66 ${rimY + 45}l2 7h24l2-7`, f: C.porcelain },
  { d: `M${80 - rx + 6} ${rimY + 16}c20 10 ${2 * rx - 32} 10 ${2 * rx - 12} 0`, ink: C.brick, w: 3 },
  { e: [80, rimY, rx, 13], f: C.porcelain },
];
const plate = (cx, cy, rx) => [
  { e: [cx, cy, rx, 17], f: C.porcelain },
  { e: [cx, cy - 1, rx - 14, 12], ink: C.ink, w: 1.4 },
];
const steam = (y) => ({
  d: `M64 ${y}c-3-4 3-6 0-11M80 ${y - 4}c-3-4 3-6 0-11M96 ${y}c-3-4 3-6 0-11`,
  ink: C.ink,
  w: 1.9,
});

export const DISHES = {
  'com-trang': {
    label: 'Bát cơm trắng nóng',
    shadow: [82, 106, 46, 7],
    shapes: [
      { d: 'M38 62c2 26 20 40 42 40s40-14 42-40z', f: C.porcelain },
      { d: 'M68 101l2 7h20l2-7', f: C.porcelain },
      { d: 'M45 77c18 9 52 9 70 0', ink: C.brick, w: 3 },
      { e: [80, 62, 42, 10], f: C.porcelain },
      { d: 'M41 62c3-18 19-26 39-26s36 8 39 26c-13 5-65 5-78 0z', f: C.rice },
      { d: 'M60 50l4-1.5M72 44l4 .5M86 46l3.5 1.5M98 52l3.5-1M66 56h4M90 56l4-1M80 51l3.5 1', ink: C.ink, w: 1.5 },
      steam(30),
    ],
  },
  'ca-kho': {
    label: 'Nồi cá kho tiêu',
    shadow: [82, 104, 50, 7],
    shapes: [
      ...potBody,
      { d: 'M52 56c0-9 12-13 22-10 8 2 10 10 4 15-8 5-24 3-26-5z', f: C.ink },
      { d: 'M57 55.5c0-5.5 8-8 14.5-6 5 1.3 6.5 6.4 2.6 9.5-5.2 3.2-16 2-17.1-3.5z', f: C.turmeric, ink: false },
      { d: 'M84 52c4-8 18-8 24-2 4 5 0 12-10 13-10 1-16-4-14-11z', f: C.ink },
      { d: 'M88.5 52.5c2.6-5 12-5 16-1.3 2.6 3.2 0 7.7-6.5 8.4-6.5.6-10.6-2.6-9.5-7.1z', f: C.turmeric, ink: false },
      { c: [66, 53.5, 2.2], dot: true },
      { c: [97, 54, 2.2], dot: true },
      { c: [60, 62, 1.1], dot: true },
      { c: [91, 63, 1.1], dot: true },
      { c: [106, 58, 1.1], dot: true },
      { c: [78, 63.5, 2.6], f: C.brick },
      { d: 'M84 47l6-3M70 45l5 1', ink: C.green, w: 3 },
      steam(38),
    ],
  },
  'thit-kho': {
    label: 'Nồi thịt kho trứng',
    shadow: [82, 104, 50, 7],
    shapes: [
      ...potBody,
      { e: [59, 54, 10.5, 7.5], f: C.turmeric },
      { e: [101, 54, 10, 7], f: C.turmeric },
      { d: 'M72 49h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H72a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3z', f: C.caramel },
      { d: 'M69.5 55h19v3.4h-19z', f: C.rice, ink: false },
      { d: 'M54 51.5c2-1.5 5-2 7.5-1.4M96.5 51.5c2-1.4 4.5-1.8 7-1.2', ink: C.porcelain, w: 1.5 },
      { d: 'M64 63l5-2M93 62l5 1', ink: C.green, w: 3 },
      steam(38),
    ],
  },
  'canh-chua': {
    label: 'Bát canh chua',
    shadow: [82, 104, 48, 7],
    shapes: [
      ...bowlBody(54, 50),
      { e: [80, 54, 44, 10.5], f: C.turmeric },
      { d: 'M56 53a7 5 0 0 1 14 0z', f: C.brick },
      { d: 'M92 58a7 5 0 0 1 14 0z', f: C.brick },
      { d: 'M74 47l8-2 2 7-8 2z', f: C.turmericSoft },
      { d: 'M62 60c4-5 10-5 12-1-4 4-9 4-12 1z', f: C.green },
      { d: 'M100 48c4-5 10-5 12-1-4 4-9 4-12 1z', f: C.leaf },
      { c: [86, 59.5, 3.4], f: C.leaf },
      steam(34),
    ],
  },
  'rau-luoc': {
    label: 'Đĩa rau luộc chấm kho quẹt',
    shadow: [80, 100, 62, 7],
    shapes: [
      ...plate(70, 80, 58),
      { d: 'M32 82c12-18 38-22 60-14-20 8-42 14-60 14z', f: C.green },
      { d: 'M46 75c12-16 34-22 52-18-18 8-36 16-52 18z', f: C.leaf },
      { d: 'M40 88c16-16 44-18 64-10-22 8-46 12-64 10z', f: C.leaf },
      { d: 'M34 84c22-8 42-14 62-18M42 88c20-6 40-8 60-10', ink: C.ink, w: 1.3 },
      { c: [58, 92, 4.5], f: C.turmeric },
      { c: [70, 93.5, 4.5], f: C.turmeric },
      { d: 'M106 86c1 13 8 19 20 19s19-6 20-19z', f: C.porcelain },
      { e: [126, 86, 20, 5.5], f: C.porcelain },
      { e: [126, 86, 16.5, 4], f: C.caramel },
      { c: [120, 85, 1.8], f: C.turmeric, ink: false },
      { c: [128, 87, 1.8], f: C.turmeric, ink: false },
      { c: [134, 84.5, 1.6], f: C.turmeric, ink: false },
    ],
  },
  'ga-chien': {
    label: 'Đĩa gà chiên nước mắm',
    shadow: [80, 100, 62, 7],
    shapes: [
      ...plate(78, 80, 60),
      { d: 'M24-2.5h13c2-3 7-2.6 7 1 2.4 1 2.4 4.6 0 5.6 0 3.6-5 4-7 1H24z', f: C.porcelain, t: 'translate(70 71) rotate(180)' },
      { d: 'M0 0c0-8 7-11.5 14-11 6 .5 10 5 13 9 1 1.4 1 2.6 0 4-3 4-7 8.5-13 9C7 11.5 0 8 0 0z', f: C.caramel, t: 'translate(70 71) rotate(180)' },
      { d: 'M5-4.5c2.4-3 6-4 9.5-3.4', ink: C.turmeric, w: 2.4, t: 'translate(70 71) rotate(180)' },
      { d: 'M24-2.5h13c2-3 7-2.6 7 1 2.4 1 2.4 4.6 0 5.6 0 3.6-5 4-7 1H24z', f: C.porcelain, t: 'translate(87 71)' },
      { d: 'M0 0c0-8 7-11.5 14-11 6 .5 10 5 13 9 1 1.4 1 2.6 0 4-3 4-7 8.5-13 9C7 11.5 0 8 0 0z', f: C.caramel, t: 'translate(87 71)' },
      { d: 'M5-4.5c2.4-3 6-4 9.5-3.4', ink: C.turmeric, w: 2.4, t: 'translate(87 71)' },
      { d: 'M24-2.5h13c2-3 7-2.6 7 1 2.4 1 2.4 4.6 0 5.6 0 3.6-5 4-7 1H24z', f: C.porcelain, t: 'translate(54 88) rotate(-8)' },
      { d: 'M0 0c0-8 7-11.5 14-11 6 .5 10 5 13 9 1 1.4 1 2.6 0 4-3 4-7 8.5-13 9C7 11.5 0 8 0 0z', f: C.caramel, t: 'translate(54 88) rotate(-8)' },
      { d: 'M5-4.5c2.4-3 6-4 9.5-3.4', ink: C.turmeric, w: 2.4, t: 'translate(54 88) rotate(-8)' },
      { c: [30, 72, 2.4], f: C.brick },
      { c: [128, 80, 2.2], f: C.brick },
      { c: [126, 90, 5.5], f: C.leaf },
      { c: [126, 90, 3.2], f: C.rice, ink: false },
      { c: [24, 86, 5], f: C.leaf },
      { c: [24, 86, 2.9], f: C.rice, ink: false },
    ],
  },
  'dau-hu': {
    label: 'Đĩa đậu hũ sốt nấm',
    shadow: [80, 100, 62, 7],
    shapes: [
      ...plate(80, 80, 60),
      { e: [80, 80, 42, 11], f: C.caramel, ink: false },
      { d: 'M50 70h18l3 10H53z', f: C.turmericSoft },
      { d: 'M74 66h18l3 10H77z', f: C.turmericSoft },
      { d: 'M92 74h18l3 10H95z', f: C.turmericSoft },
      { d: 'M62 82h18l3 9H65z', f: C.turmericSoft },
      { d: 'M100 66c0-5 9-6 11-1z', f: C.ink },
      { d: 'M44 84c0-5 9-6 11-1z', f: C.ink },
      { d: 'M86 90l6-3M58 66l5 2', ink: C.green, w: 3 },
    ],
  },
  'cha-trung': {
    label: 'Đĩa chả trứng hấp',
    shadow: [80, 100, 62, 7],
    shapes: [
      ...plate(80, 80, 60),
      { d: 'M46 80c0-14 16-22 34-22s34 8 34 22c-8 8-60 8-68 0z', f: C.turmeric },
      { d: 'M52 78c8 3 48 3 56 0', ink: C.caramel, w: 2 },
      { c: [66, 70, 2.4], f: C.caramel },
      { c: [82, 66, 2.4], f: C.caramel },
      { c: [96, 72, 2.4], f: C.caramel },
      { c: [74, 76, 2], f: C.caramel },
      { d: 'M88 62l6-3M60 66l5-2', ink: C.green, w: 3 },
    ],
  },
};

function renderShape(s, i, layer) {
  const common = s.t ? { transform: s.t } : {};
  if (layer === 'fill') {
    if (!s.f) return null;
    common.fill = s.f;
  } else {
    if (s.ink === false) return null;
    if (s.dot) common.fill = C.ink;
    else {
      common.fill = 'none';
      common.stroke = typeof s.ink === 'string' ? s.ink : C.ink;
      common.strokeWidth = s.w ?? 2.2;
    }
  }
  if (s.e) return <ellipse key={i} {...common} cx={s.e[0]} cy={s.e[1]} rx={s.e[2]} ry={s.e[3]} />;
  if (s.c) return <circle key={i} {...common} cx={s.c[0]} cy={s.c[1]} r={s.c[2]} />;
  return <path key={i} {...common} d={s.d} />;
}

/** A printed dish illustration. Decorative by default; pass `label` to announce it. */
export function FoodArt({ dish, className, label, style }) {
  const def = DISHES[dish];
  const named = label ?? null;
  return (
    <svg
      viewBox="0 0 160 120"
      className={`${art.food} ${className ?? ''}`}
      style={style}
      role={named ? 'img' : undefined}
      aria-label={named ?? undefined}
      aria-hidden={named ? undefined : true}
    >
      <ellipse cx={def.shadow[0]} cy={def.shadow[1]} rx={def.shadow[2]} ry={def.shadow[3]} fill="url(#mn-halftone)" />
      {/* Shape by shape, fill then ink, so a later shape covers the lines behind it. */}
      <g strokeLinecap="round" strokeLinejoin="round">
        {def.shapes.map((s, i) => (
          <g key={i}>
            {s.f && <g transform="translate(2.5 2.5)" filter="url(#mn-worn)">{renderShape(s, 0, 'fill')}</g>}
            {s.ink !== false && <g filter="url(#mn-ink)">{renderShape(s, 0, 'ink')}</g>}
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Editorial section divider: a rule, the mark, a rule. */
export function BrandDivider({ tone = 'mono' }) {
  return (
    <div className={art.divider} role="presentation">
      <span />
      <MamMark size={28} tone={tone} bg="#FAF3E3" />
      <span />
    </div>
  );
}
