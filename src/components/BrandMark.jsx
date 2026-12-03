import styles from '../styles/App.module.css';

/**
 * House-icon brand mark, engraved for the newsprint edition:
 * rust chevron roof (with left-side scroll), outlined cream house body whose window is a
 * drawn green frame rather than a white block, gold steam wisps, forest-green leaf swooshes.
 */
export function BrandMark({ compact = false, inverted = false }) {
  const size = compact ? 36 : 42;
  return (
    <span className={`${styles.brandLockup} ${inverted ? styles.brandInverted : ''}`}>
      <svg
        width={size}
        height={Math.round(size * 1.1)}
        viewBox="0 0 100 112"
        fill="none"
        aria-hidden="true"
        className={styles.brandSvg}
      >
        {/* Forest-green leaf swooshes — behind everything else */}
        <path d="M 4 80 Q 20 108 50 102 Q 80 96 95 78" fill="none" stroke="#2C4A33" strokeWidth="10" strokeLinecap="round" />
        <path d="M 10 84 Q 28 110 54 104 Q 80 98 93 82" fill="none" stroke="#1E3524" strokeWidth="8" strokeLinecap="round" />
        {/* Gold tray-rim highlight between the two leaves */}
        <path d="M 17 87 Q 35 108 56 102 Q 77 97 91 83" fill="none" stroke="#C8954A" strokeWidth="3" strokeLinecap="round" opacity="0.7" />

        {/* House body — outlined, so it reads as a drawn house and not a white block */}
        <rect x="34" y="52" width="32" height="30" fill="#FBF6EA" stroke="#2C4A33" strokeWidth="2.4" />

        {/* Rust roof chevron */}
        <path d="M 8 53 L 50 14 L 83 51 L 77 51 L 50 20 L 14 53 Z" fill="#B4472E" />
        {/* Left scroll/curl — banner tail */}
        <path d="M 8 53 Q 1 58 2 68 Q 3 76 13 73 Q 18 70 14 53 Z" fill="#B4472E" />

        {/* Window — a drawn 2×2 frame in green, panes left as paper */}
        <rect x="41" y="58" width="18" height="16" fill="none" stroke="#2C4A33" strokeWidth="2.4" />
        <path d="M 50 58 V 74 M 41 66 H 59" stroke="#2C4A33" strokeWidth="2.4" />

        {/* Gold steam wisps from upper-right shoulder */}
        <path d="M 79 48 Q 89 36 82 24 Q 75 13 83 4" fill="none" stroke="#C8954A" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 86 51 Q 95 39 88 27 Q 81 16 89 7" fill="none" stroke="#B4472E" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
        <path d="M 72 45 Q 80 34 74 23 Q 69 14 76 6" fill="none" stroke="#C8954A" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </svg>
      <span className={styles.brandText}>
        <strong>MÂM NHÀ</strong>
        <small>Nhiều bếp góp vị</small>
      </span>
    </span>
  );
}
