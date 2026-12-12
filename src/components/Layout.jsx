import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAccount } from '../context/AccountContext';
import { BRAND_STORY } from '../data/demoData';
import { BrandMark } from './BrandMark';
import { Icon } from './BrandIcons';
import { DemoBadge, ToastBanner } from './DesignSystem';
import styles from '../styles/App.module.css';
import hs from '../styles/SiteHeader.module.css';

export function Header() {
  const { itemCount, activeKitchen, toastMessage, dismissToast } = useCart();
  const { account } = useAccount();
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
    { to: '/combo-tuan', label: 'Combo tuần', active: location.pathname === '/combo-tuan' },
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
      <Icon name="search" />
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
      {!isCheckoutFlow && (
        <div className={hs.topbar}>
          <nav className={hs.topbarInner} aria-label="Kênh đối tác">
            <Link to="/bep-quan-ly" className={hs.topbarStrong}>
              <Icon name="kitchen" size={18} />
              Kênh người bán
            </Link>
            <Link to="/mo-bep">Mở bếp trên MÂM NHÀ</Link>
            <Link to="/ho-tro">Hỗ trợ</Link>
          </nav>
        </div>
      )}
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
              <DemoBadge text="Xác nhận đơn" subtle />
            </span>
          )}

          <div className={hs.actions}>
            {!isCheckoutFlow && <div className={hs.searchDesktop}>{searchForm('header-search')}</div>}
            <Link
              className={hs.cart}
              to="/gio-hang"
              aria-label={`Mâm của tôi, hiện có ${itemCount} phần${activeKitchen ? ` từ ${activeKitchen.name}` : ''}`}
            >
              <Icon name="cart" />
              <span className={hs.cartLabel}>Mâm của tôi</span>
              <b className={hs.cartBadge}>{itemCount}</b>
            </Link>
            <Link
              to="/tai-khoan"
              className={hs.account}
              aria-label={account ? `Tài khoản của ${account.name}` : 'Đăng nhập'}
              title={account ? account.name : 'Đăng nhập'}
            >
              <Icon name="account" />
            </Link>
            {!isCheckoutFlow && (
              <button
                type="button"
                className={hs.menuBtn}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-panel"
                aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
              >
                <Icon name={mobileMenuOpen ? 'close' : 'menu'} />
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
            <Link
              to="/bep-quan-ly"
              className={location.pathname === '/bep-quan-ly' ? hs.mobileLinkActive : hs.mobileLink}
            >
              Kênh người bán
            </Link>
          </nav>
        )}
      </header>

      <ToastBanner
        message={toastMessage}
        onDismiss={dismissToast}
        actionTo={!['/gio-hang', '/bep-quan-ly'].includes(location.pathname) && itemCount > 0 ? '/gio-hang' : undefined}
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
          <BrandMark />
          <p className={styles.footerTagline}>
            {BRAND_STORY.keyMessage[0]}
            <br />
            {BRAND_STORY.keyMessage[1]}
          </p>
          <p className={styles.footerNotice}>
            Cơm trưa văn phòng nấu từ nhiều căn bếp nhà ở TP. HCM. Mỗi mâm một bếp, món nấu trong ngày.
          </p>
        </div>

        <div className={styles.footerLinksCol}>
          <h3>Khám phá</h3>
          <ul>
            <li><Link to="/">Trang chủ</Link></li>
            <li><Link to="/kham-pha">Thực đơn hôm nay</Link></li>
            <li><Link to="/kham-pha?view=kitchens">Các căn bếp</Link></li>
            <li><Link to="/combo-tuan">Combo tuần</Link></li>
            <li><Link to="/gio-hang">Mâm của tôi</Link></li>
            <li><Link to="/ho-tro">Hỗ trợ khách hàng</Link></li>
          </ul>
        </div>

        <div className={styles.footerLinksCol}>
          <h3>Đối tác</h3>
          <ul>
            <li><Link to="/mo-bep">Mở bếp trên MÂM NHÀ</Link></li>
            <li><Link to="/bep-quan-ly">Kênh người bán</Link></li>
            <li><Link to="/quan-tri">Kênh quản trị</Link></li>
          </ul>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>
          Nguồn ảnh (Wikimedia Commons): cá kho tộ, Charles Haynes, CC BY-SA 2.0 ·
          thịt kho trứng, HungryHuy, CC BY 2.0 · rau muống xào, Andy Wright, CC BY 2.0 · canh rau, Viethavvh, CC BY-SA
          4.0 · sườn, Blemo25, CC BY-SA 4.0 · 11 ảnh món còn lại, Phương Huy, CC BY-SA 4.0 / CC0 / phạm vi công cộng.
        </p>
        <p>© 2026 MÂM NHÀ</p>
      </div>
    </footer>
  );
}
