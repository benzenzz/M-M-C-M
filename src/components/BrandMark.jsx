import styles from '../styles/SiteHeader.module.css';

/**
 * Approved MÂM NHÀ mark (Master Content §2): a top-view mâm đồng holding rice, a braise,
 * greens and a bowl of canh, with chopsticks resting on the rim.
 */
export function BrandMark({ compact = false, inverted = false }) {
  const size = compact ? 40 : 48;
  return (
    <span className={`${styles.brandLockup} ${inverted ? styles.brandInverted : ''}`}>
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" className={styles.brandSvg}>
        <circle cx="32" cy="32" r="29" fill="#FFFDF9" stroke="#4A2E22" strokeWidth="2.5" />
        <circle cx="32" cy="32" r="24.5" stroke="#C8452F" strokeWidth="1.5" strokeDasharray="2.4 2.4" />
        <circle cx="23" cy="23" r="7.5" fill="#FFFFFF" stroke="#4A2E22" strokeWidth="1.6" />
        <path d="M19.5 24.6c1.6-2.4 5.4-2.4 7 0" stroke="#C9B79C" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="41" cy="23" r="7.5" fill="#FFFFFF" stroke="#4A2E22" strokeWidth="1.6" />
        <path d="M36.2 23c1.6-2 4.2-2.6 6.4-1.2l2.6-1.6v5.6l-2.6-1.6c-2.2 1.4-4.8.8-6.4-1.2z" fill="#8A4A2B" />
        <circle cx="23" cy="41" r="7.5" fill="#FFFFFF" stroke="#4A2E22" strokeWidth="1.6" />
        <ellipse cx="20.8" cy="40" rx="2.5" ry="1.5" transform="rotate(-25 20.8 40)" fill="#5E8C4A" />
        <ellipse cx="25.2" cy="39.6" rx="2.5" ry="1.5" transform="rotate(25 25.2 39.6)" fill="#5E8C4A" />
        <ellipse cx="23" cy="43.4" rx="2.5" ry="1.5" fill="#46703A" />
        <circle cx="41" cy="41" r="7.5" fill="#FFFFFF" stroke="#4A2E22" strokeWidth="1.6" />
        <circle cx="41" cy="41" r="5" fill="#F2B544" />
        <circle cx="39.4" cy="40" r="0.9" fill="#C8452F" />
        <circle cx="42.7" cy="42.1" r="0.9" fill="#C8452F" />
        <path d="M22.5 53.2L43.5 49.4M23.2 55.2L44.2 51.4" stroke="#4A2E22" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span className={styles.brandText}>
        <strong>MÂM NHÀ</strong>
        <small>Nhiều bếp góp vị</small>
      </span>
    </span>
  );
}
