import styles from '../styles/App.module.css';

const ACCENT_BG = {
  terracotta: '#EFE4D1',
  green: '#E4E8DB',
  yellow: '#F2E8D2',
  brown: '#EAE0CD',
};

const ACCENT_RING = {
  terracotta: '#B4472E',
  green: '#2C4A33',
  yellow: '#C8954A',
  brown: '#5C5349',
};

/**
 * Tasteful editorial SVG illustration placeholder for dishes and kitchens.
 * Never simulates AI food photography; explicitly marks itself as graphic placeholder.
 */
export function FoodIllustration({
  accent = 'terracotta',
  motif = 'ca-kho',
  label,
  ratio = '4/3',
  badgeText = 'Minh họa vector',
  compact = false,
}) {
  const bg = ACCENT_BG[accent] ?? ACCENT_BG.terracotta;
  const ring = ACCENT_RING[accent] ?? ACCENT_RING.terracotta;
  const isKitchen = motif.startsWith('kitchen-');

  return (
    <div
      className={`${styles.illustrationFrame} ${ratio === '1/1' ? styles.ratioSquare : styles.ratioWide} ${compact ? styles.illustrationCompact : ''}`}
      style={{ backgroundColor: bg }}
      role="img"
      aria-label={label}
    >
      <svg
        width="320"
        height="240"
        viewBox="0 0 320 240"
        fill="none"
        aria-hidden="true"
        className={styles.illustrationSvg}
      >
        <circle cx="160" cy="122" r="88" fill="#FBF6EA" stroke={ring} strokeWidth="2.5" />
        <circle cx="160" cy="122" r="76" stroke="#25201B" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.3" />

        {isKitchen ? (
          <>
            {/* Top-view mâm cơm composition with 3 distinct ceramic bowls */}
            <circle cx="132" cy="108" r="28" fill="#F1E9D7" stroke="#25201B" strokeWidth="1.8" />
            <circle cx="132" cy="108" r="20" fill={ring} opacity="0.88" />
            <circle cx="188" cy="106" r="24" fill="#F1E9D7" stroke="#25201B" strokeWidth="1.8" />
            <circle cx="188" cy="106" r="16" fill="#2C4A33" opacity="0.85" />
            <circle cx="160" cy="150" r="25" fill="#FBF6EA" stroke="#25201B" strokeWidth="1.8" />
            <circle cx="160" cy="150" r="17" fill="#C8954A" opacity="0.72" />
            <line x1="204" y1="158" x2="228" y2="180" stroke="#25201B" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="210" y1="152" x2="234" y2="174" stroke="#25201B" strokeWidth="2.4" strokeLinecap="round" />
          </>
        ) : motif === 'canh-chua' || motif === 'canh-bi' ? (
          <>
            {/* Soup bowl */}
            <circle cx="160" cy="122" r="50" fill="#F1E9D7" stroke="#25201B" strokeWidth="2" />
            <circle cx="160" cy="122" r="40" fill={motif === 'canh-bi' ? '#C8954A' : '#C9704A'} opacity="0.85" />
            <circle cx="148" cy="116" r="9" fill="#FBF6EA" opacity="0.9" />
            <circle cx="174" cy="128" r="8" fill="#2C4A33" />
            <path d="M142 135C150 142 168 142 178 134" stroke="#25201B" strokeWidth="1.6" strokeLinecap="round" />
          </>
        ) : motif === 'dau-hu' || motif === 'rau-xao' ? (
          <>
            {/* Vegetable / tofu plate */}
            <ellipse cx="160" cy="124" rx="54" ry="44" fill="#F1E9D7" stroke="#25201B" strokeWidth="2" />
            <rect x="132" y="104" width="22" height="18" rx="4" fill="#FBF6EA" stroke="#25201B" strokeWidth="1.6" />
            <rect x="160" y="112" width="24" height="18" rx="4" fill="#FBF6EA" stroke="#25201B" strokeWidth="1.6" />
            <path d="M135 138C148 128 172 130 185 140" stroke="#2C4A33" strokeWidth="6" strokeLinecap="round" />
            <circle cx="176" cy="102" r="7" fill="#2C4A33" />
          </>
        ) : (
          <>
            {/* Braised claypot / caramelized main dish */}
            <circle cx="160" cy="124" r="48" fill="#25201B" />
            <circle cx="160" cy="124" r="39" fill="#B4472E" opacity="0.92" />
            <ellipse cx="148" cy="118" rx="14" ry="9" fill="#C8954A" opacity="0.9" />
            <ellipse cx="172" cy="130" rx="12" ry="8" fill="#F1E9D7" opacity="0.88" />
            <circle cx="174" cy="110" r="5" fill="#2C4A33" />
            <path d="M104 124H112M208 124H216" stroke="#25201B" strokeWidth="4" strokeLinecap="round" />
          </>
        )}
      </svg>
      {!compact && <span className={styles.illustrationTag}>{badgeText}</span>}
    </div>
  );
}
