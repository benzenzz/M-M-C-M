import styles from '../styles/SiteHeader.module.css';

// One mark, three tones. `bg` is the colour behind the mark: the dishes and the gap around the chopsticks are cut to it.
const TONES = {
  color: { tray: '#C8452F', sticks: '#4A2E22', bg: '#FFFDF9' },
  mono: { tray: '#4A2E22', sticks: '#4A2E22', bg: '#FFFDF9' },
  inverted: { tray: '#FFFDF9', sticks: '#F2B544', bg: '#4A2E22' },
};

/**
 * MÂM NHÀ mark: a mâm seen from above — the tray disc, four dishes from four kitchens,
 * one pair of chopsticks resting across the rim. Works in one colour.
 * variant: 'horizontal' (mark + wordmark + tagline) | 'compact' (mark + wordmark) | 'icon'.
 */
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
      <circle cx="32" cy="32" r="29" fill={t.tray} />
      <g fill={cut}>
        <circle cx="21.5" cy="21.5" r="8.6" />
        <circle cx="42.5" cy="21.5" r="8.6" />
        <circle cx="21.5" cy="42.5" r="8.6" />
        <circle cx="42.5" cy="42.5" r="8.6" />
      </g>
      <g strokeLinecap="round">
        <path d="M17 58L60 41M20 62L62 45.5" stroke={cut} strokeWidth="6.4" />
        <path d="M17 58L60 41M20 62L62 45.5" stroke={t.sticks} strokeWidth="2.6" />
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
