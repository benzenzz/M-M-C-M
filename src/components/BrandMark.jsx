import styles from '../styles/SiteHeader.module.css';

// One mark, three tones. `bg` is the colour behind the mark: the chopsticks and spoon are cut to it.
const TONES = {
  color: { tray: '#C8452F', sticks: '#4A2E22', bg: '#FFFDF9' },
  mono: { tray: '#4A2E22', sticks: '#4A2E22', bg: '#FFFDF9' },
  inverted: { tray: '#FFFDF9', sticks: '#F2B544', bg: '#4A2E22' },
};

/**
 * MÂM NHÀ mark: a slab "M" inside a Vietnamese window frame with concave corners.
 * Its legs are cut through by a pair of chopsticks and a spoon; the small chevron
 * above is the circumflex of "MÂM". Works in one colour.
 * variant: 'horizontal' (mark + wordmark + tagline) | 'compact' (mark + wordmark) | 'icon'.
 */
// Concave-cornered square (quarter-circle notches), like a carved window frame.
const frame = (a, b, r) =>
  `M${a + r} ${a}H${b - r}A${r} ${r} 0 0 0 ${b} ${a + r}V${b - r}A${r} ${r} 0 0 0 ${b - r} ${b}` +
  `H${a + r}A${r} ${r} 0 0 0 ${a} ${b - r}V${a + r}A${r} ${r} 0 0 0 ${a + r} ${a}Z`;

export function MamMark({ size = 48, tone = 'color', bg, title }) {
  const t = TONES[tone];
  const cut = bg ?? t.bg;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={styles.brandSvg}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path d={frame(3, 61, 6)} fill="none" stroke={t.tray} strokeWidth="3.2" />
      <path d={frame(8.5, 55.5, 3.5)} fill="none" stroke={t.tray} strokeWidth="1.2" />
      <path d="M27.5 16L32 12.5L36.5 16" fill="none" stroke={t.sticks} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* slab-serif M */}
      <path
        fill={t.tray}
        d="M14 19H26L32 31L38 19H50V22H48V47H50V50H39V47H41V31L34.5 43H29.5L23 31V47H25V50H14V47H16V22H14Z"
      />
      {/* chopsticks in the left leg, spoon in the right leg */}
      <g fill={cut}>
        <path d="M17.8 23.5H19.2L18.9 46H18.1Z" />
        <path d="M19.8 23.5H21.2L20.9 46H20.1Z" />
        <ellipse cx="44.5" cy="27.2" rx="2.1" ry="3.4" />
        <path d="M43.9 30H45.1L44.85 46H44.15Z" />
      </g>
    </svg>
  );
}

export function BrandMark({ variant = 'horizontal', tone = 'color', size, bg }) {
  const markSize = size ?? (variant === 'horizontal' ? 48 : 40);
  if (variant === 'icon') return <MamMark size={markSize} tone={tone} bg={bg} title="MÂM NHÀ" />;
  return (
    <span className={`${styles.brandLockup} ${tone === 'inverted' ? styles.brandInverted : ''}`}>
      <MamMark size={markSize} tone={tone} bg={bg} />
      <span className={styles.brandText}>
        <strong>MÂM NHÀ</strong>
        {variant === 'horizontal' && <small>Nhiều bếp góp vị</small>}
      </span>
    </span>
  );
}
