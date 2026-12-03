import styles from '../styles/App.module.css';

/**
 * Brand logo lockup implementing Interaction - quin!A4:B4:
 * Top-view mâm tray, rice bowl, S-shaped steam, chopsticks, rounded 1.75px stroke in #4A2E22.
 */
export function BrandMark({ compact = false, inverted = false }) {
  return (
    <span className={`${styles.brandLockup} ${inverted ? styles.brandInverted : ''}`}>
      <svg
        width={compact ? 36 : 42}
        height={compact ? 36 : 42}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={styles.brandSvg}
      >
        <circle cx="32" cy="34" r="26" fill="#FAF3E3" stroke="#4A2E22" strokeWidth="2.2" />
        <circle cx="32" cy="34" r="21" stroke="#C8452F" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />
        <path
          d="M20 34C20 41.2 25.4 46.5 32 46.5C38.6 46.5 44 41.2 44 34H20Z"
          fill="#FFFDF9"
          stroke="#4A2E22"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M22 34C23.5 29 27.2 26.8 32 26.8C36.8 26.8 40.5 29 42 34"
          fill="#FFFDF9"
          stroke="#4A2E22"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M27.5 22.5C27.5 19.8 30.2 19 29.8 16.3C29.4 14 27.5 13.5 28 11"
          stroke="#C8452F"
          strokeWidth="1.85"
          strokeLinecap="round"
        />
        <path
          d="M36 22.5C36 19.8 38.7 19 38.3 16.3C37.9 14 36 13.5 36.5 11"
          stroke="#C8452F"
          strokeWidth="1.85"
          strokeLinecap="round"
        />
        <line x1="18" y1="50.5" x2="46" y2="50.5" stroke="#4A2E22" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className={styles.brandText}>
        <strong>MÂM NHÀ</strong>
        <small>Nhiều bếp góp vị</small>
      </span>
    </span>
  );
}
