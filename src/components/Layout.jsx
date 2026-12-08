import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { BrandMark } from './BrandMark';
import { DemoBadge, ToastBanner } from './DesignSystem';
import styles from '../styles/App.module.css';
import hs from '../styles/SiteHeader.module.css';

const iconProps = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};
const SearchIcon = () => (
  <svg {...iconProps}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
);
const UserIcon = () => (
  <svg {...iconProps}><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></svg>
);
const TrayIcon = () => (
  <svg {...iconProps}>
    <ellipse cx="12" cy="15" rx="9" ry="4" />
    <path d="M7.5 13.5c0-2.6 2-4.6 4.5-4.6s4.5 2 4.5 4.6" />
    <path d="M12 8.9V7" />
  </svg>
);
const MenuIcon = ({ open }) => (
  <svg {...iconProps}>{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
);

export function Header() {
  const { itemCount, activeKitchen, toastMessage, dismissToast, showToast } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const isCheckoutFlow = location.pathname === '/xac-nhan-don';

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  const isKitchensView =
    location.pathname === '/kham-pha' &&
    new URLSearchParams(location.search).get('view') === 'kitchens';
  const isDishDiscovery = location.pathname === '/kham-pha' && !isKitchensView;
  const navItems = [
    { to: '/', label: 'Trang chủ', active: location.pathname === '/' },
    { to: '/kham-pha', label: 'Khám phá món', active: isDishDiscovery },
    { to: '/kham-pha?view=kitchens', label: 'Các căn bếp', active: isKitchensView },
  ];

  const submitSearch = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/kham-pha?q=${encodeURIComponent(trimmed)}` : '/kham-pha');
  };

  const searchForm = (id) => (
    <form className={hs.search} role="search" onSubmit={submitSearch}>
      <label htmlFor={id} className={hs.visuallyHidden}>
        Tìm món hoặc căn bếp
      </label>
      <SearchIcon />
      <input
        id={id}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Tìm món, tên bếp…"
      />
    </form>
  );

  return (
    <>
      <header className={hs.header}>
        <div className={hs.inner}>
          <Link className={hs.brand} to="/" aria-label="MÂM NHÀ — Về trang chủ">
            <BrandMark />
          </Link>

          {!isCheckoutFlow ? (
            <nav className={hs.nav} aria-label="Điều hướng chính">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={item.active ? hs.navLinkActive : hs.navLink}
                  aria-current={item.active ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          ) : (
            <span className={hs.checkoutNote}>
              <DemoBadge text="Xác nhận đơn minh họa" subtle />
            </span>
          )}

          <div className={hs.actions}>
            {!isCheckoutFlow && <div className={hs.searchDesktop}>{searchForm('header-search')}</div>}
            <Link
              className={hs.cart}
              to="/gio-hang"
              aria-label={`Mâm của tôi, hiện có ${itemCount} phần${activeKitchen ? ` từ ${activeKitchen.name}` : ''}`}
            >
              <TrayIcon />
              <span className={hs.cartLabel}>Mâm của tôi</span>
              <b className={hs.cartBadge}>{itemCount}</b>
            </Link>
            <button
              type="button"
              className={hs.account}
              aria-label="Tài khoản"
              onClick={() => showToast('Tài khoản và đăng nhập chưa có trong bản demo học thuật này.')}
            >
              <UserIcon />
            </button>
            {!isCheckoutFlow && (
              <button
                type="button"
                className={hs.menuBtn}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-panel"
                aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
              >
                <MenuIcon open={mobileMenuOpen} />
              </button>
            )}
          </div>
        </div>

        {!isCheckoutFlow && mobileMenuOpen && (
          <nav id="mobile-nav-panel" className={hs.mobilePanel} aria-label="Điều hướng di động">
            {searchForm('mobile-search')}
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={item.active ? hs.mobileLinkActive : hs.mobileLink}
                aria-current={item.active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/gio-hang"
              className={location.pathname === '/gio-hang' ? hs.mobileLinkActive : hs.mobileLink}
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
