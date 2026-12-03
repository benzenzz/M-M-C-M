import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { BrandMark } from './BrandMark';
import { DemoBadge, ToastBanner } from './DesignSystem';
import styles from '../styles/App.module.css';

export function Header() {
  const { itemCount, activeKitchen, toastMessage, dismissToast } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isCheckoutFlow = location.pathname === '/xac-nhan-don';

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  const isKitchensView =
    location.pathname === '/kham-pha' &&
    new URLSearchParams(location.search).get('view') === 'kitchens';
  const isDishDiscovery = location.pathname === '/kham-pha' && !isKitchensView;

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link className={styles.brand} to="/" aria-label="MÂM NHÀ — Về trang chủ">
            <BrandMark />
          </Link>

          {!isCheckoutFlow ? (
            <nav className={styles.desktopNav} aria-label="Điều hướng chính">
              <NavLink
                to="/kham-pha"
                className={() => (isDishDiscovery ? styles.navLinkActive : styles.navLink)}
                aria-current={isDishDiscovery ? 'page' : undefined}
              >
                Khám phá món
              </NavLink>
              <NavLink
                to="/kham-pha?view=kitchens"
                className={() => (isKitchensView ? styles.navLinkActive : styles.navLink)}
                aria-current={isKitchensView ? 'page' : undefined}
              >
                Các căn bếp
              </NavLink>
            </nav>
          ) : (
            <span className={styles.checkoutHeaderNote}>
              <DemoBadge text="Xác nhận đơn minh họa" subtle />
            </span>
          )}

          <div className={styles.headerRight}>
            <Link
              className={styles.cartLink}
              to="/gio-hang"
              aria-label={`Mâm của tôi, hiện có ${itemCount} phần${activeKitchen ? ` từ ${activeKitchen.name}` : ''}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.9" />
                <path d="M8 12.5C8 14.7 9.8 16.5 12 16.5C14.2 16.5 16 14.7 16 12.5H8Z" fill="currentColor" />
              </svg>
              <span className={styles.cartLabel}>Mâm của tôi</span>
              <b className={styles.cartBadge}>{itemCount}</b>
            </Link>

            {!isCheckoutFlow && (
              <button
                type="button"
                className={styles.mobileMenuBtn}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-panel"
                aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
              >
                <span className={styles.menuIcon} aria-hidden="true">
                  {mobileMenuOpen ? '✕' : '☰'}
                </span>
              </button>
            )}
          </div>
        </div>

        {!isCheckoutFlow && mobileMenuOpen && (
          <nav
            id="mobile-nav-panel"
            className={styles.mobileNavPanel}
            aria-label="Điều hướng di động"
          >
            <Link
              to="/"
              className={location.pathname === '/' ? styles.mobileNavActive : ''}
            >
              Trang chủ
            </Link>
            <Link
              to="/kham-pha"
              className={isDishDiscovery ? styles.mobileNavActive : ''}
            >
              Khám phá món
            </Link>
            <Link
              to="/kham-pha?view=kitchens"
              className={isKitchensView ? styles.mobileNavActive : ''}
            >
              Các căn bếp minh họa
            </Link>
            <Link
              to="/gio-hang"
              className={location.pathname === '/gio-hang' ? styles.mobileNavActive : ''}
            >
              Mâm của tôi ({itemCount})
            </Link>
          </nav>
        )}
      </header>

      <ToastBanner
        message={toastMessage}
        onDismiss={dismissToast}
        actionTo={location.pathname !== '/gio-hang' && itemCount > 0 ? '/gio-hang' : undefined}
        actionLabel="Xem mâm"
      />
    </>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerBrandCol}>
          <BrandMark inverted />
          <p className={styles.footerTagline}>Nhiều bếp góp vị, một Mâm kết nối.</p>
          <p className={styles.footerNotice}>
            Bản dựng thử nghiệm (First Draft) phục vụ trình bày nhóm và rà soát định hướng sản phẩm.
            Toàn bộ dữ liệu bếp, món ăn, giá và đơn hàng đều là <strong>dữ liệu minh họa</strong>,
            không phát sinh thanh toán hoặc giao nhận thật.
          </p>
        </div>

        <div className={styles.footerLinksCol}>
          <h3>Khám phá bản demo</h3>
          <ul>
            <li><Link to="/">Trang chủ</Link></li>
            <li><Link to="/kham-pha">Khám phá thực đơn</Link></li>
            <li><Link to="/kham-pha?view=kitchens">Danh sách căn bếp</Link></li>
            <li><Link to="/gio-hang">Mâm của tôi</Link></li>
          </ul>
        </div>

        <div className={styles.footerLinksCol}>
          <h3>Phạm vi thử nghiệm</h3>
          <ul>
            <li>1 giỏ hàng = 1 căn bếp</li>
            <li>Phí giao hàng: Chưa xác định trong bản demo</li>
            <li>Xác nhận đơn mô phỏng tại trình duyệt</li>
          </ul>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>© 2026 MÂM NHÀ · Nhóm 2 TMĐT · Prototype First Draft (Không sử dụng cho giao dịch thương mại thật)</p>
      </div>
    </footer>
  );
}
