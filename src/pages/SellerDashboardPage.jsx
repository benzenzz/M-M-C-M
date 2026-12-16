import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { kitchens } from '../data/demoData';
import { readSellerSession, sellerSignIn, sellerSignOut } from '../data/sellerAuth';
import { baseImage, buildOrders, readSeller, saveSeller } from '../data/sellerData';
import { Overview } from '../components/seller/Overview';
import { StoreInfo } from '../components/seller/StoreInfo';
import { MenuManager } from '../components/seller/MenuManager';
import { OrderManager } from '../components/seller/OrderManager';
import { SellerSupport } from '../components/seller/SellerSupport';
import styles from '../styles/App.module.css';
import s from '../styles/Seller.module.css';
import a from '../styles/Account.module.css';

const SECTIONS = [
  ['tong-quan', 'Tổng quan'],
  ['don-hang', 'Đơn hàng'],
  ['thuc-don', 'Thực đơn'],
  ['gian-hang', 'Thông tin gian hàng'],
  ['ho-tro', 'Hỗ trợ'],
];

/** Link target for a section, with optional filters for it. */
const href = (muc, extra = {}) => `?${new URLSearchParams({ muc, ...extra })}`;

function SellerSignIn({ onSuccess }) {
  const [form, setForm] = useState({ user: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (!form.user.trim() || !form.password) {
      setError('Nhập mã bếp và mật khẩu.');
      document.getElementById(form.user.trim() ? 'seller-password' : 'seller-user')?.focus();
      return;
    }
    setBusy(true);
    const id = await sellerSignIn(form.user, form.password);
    setBusy(false);
    if (!id) {
      setError('Mã bếp hoặc mật khẩu không đúng.');
      setForm((f) => ({ ...f, password: '' }));
      document.getElementById('seller-password')?.focus();
      return;
    }
    onSuccess(id);
  };

  return (
    <section className={`${styles.page} ${a.narrow}`} aria-labelledby="seller-login-heading">
      <div className={styles.pageIntro}>
        <h1 id="seller-login-heading">Đăng nhập kênh người bán</h1>
        <p>Mỗi bếp có mã bếp và mật khẩu riêng, được gửi khi hồ sơ mở bếp được duyệt.</p>
      </div>
      <form className={a.card} onSubmit={submit} noValidate>
        <div className={styles.formField}>
          <label htmlFor="seller-user">Mã bếp</label>
          <input id="seller-user" type="text" autoComplete="username" value={form.user} aria-invalid={Boolean(error)} aria-describedby={error ? 'seller-login-error' : undefined}
            onChange={(e) => setForm((f) => ({ ...f, user: e.target.value }))} />
        </div>
        <div className={styles.formField}>
          <label htmlFor="seller-password">Mật khẩu</label>
          <input id="seller-password" type="password" autoComplete="current-password" value={form.password} aria-invalid={Boolean(error)} aria-describedby={error ? 'seller-login-error' : undefined}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} />
        </div>
        {error && <p id="seller-login-error" role="alert" className={styles.fieldError}>{error}</p>}
        <button type="submit" className={styles.primaryButton} disabled={busy}>Đăng nhập</button>
        <p>Chưa có bếp? <Link className={styles.textLinkBtn} to="/mo-bep">Đăng ký mở bếp</Link></p>
      </form>
    </section>
  );
}

export function SellerDashboardPage() {
  const [kitchenId, setKitchenId] = useState(readSellerSession);
  const kitchen = kitchens.find((k) => k.id === kitchenId);

  if (!kitchen) return <SellerSignIn onSuccess={setKitchenId} />;

  const signOut = () => {
    sellerSignOut();
    setKitchenId(null);
  };

  return (
    <div className={`${styles.page} ${s.page}`}>
      <SellerCenter key={kitchenId} kitchen={kitchen} onSignOut={signOut} />
    </div>
  );
}

function SellerCenter({ kitchen, onSignOut }) {
  const { showToast } = useCart();
  const [params] = useSearchParams();
  const section = SECTIONS.some(([id]) => id === params.get('muc')) ? params.get('muc') : 'tong-quan';
  const [orders, setOrders] = useState(() => buildOrders(kitchen.id));
  const [{ store, dishes }, setSeller] = useState(() => readSeller(kitchen));
  const waiting = orders.filter((o) => o.status === 'new').length;

  const update = (part, value, message) => {
    setSeller((current) => ({ ...current, [part]: value }));
    if (!saveSeller(kitchen.id, part, value)) showToast('Trình duyệt không lưu được. Thay đổi chỉ giữ đến khi tải lại trang.');
    else if (message) showToast(message);
  };

  return (
    <>
      <header className={s.top}>
        <div>
          <p className={s.eyebrow}>Kênh người bán</p>
          <h1 className={s.title}>{store.name}</h1>
          <p className={s.subtitle}>{kitchen.areaLabel} · Nhận đơn {store.opensAt}–{store.closesAt}</p>
        </div>
        <button type="button" className={styles.secondaryButton} onClick={onSignOut}>Đăng xuất</button>
      </header>

      <div className={s.shell}>
        <nav className={s.sideNav} aria-label="Mục quản lý">
          <ul>
            {SECTIONS.map(([id, label]) => (
              <li key={id}>
                <Link to={href(id)} aria-current={section === id ? 'page' : undefined}>
                  {label}
                  {id === 'don-hang' && waiting > 0 && <span className={s.navCount} aria-label={`${waiting} đơn chờ nhận`}>{waiting}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <section className={s.main} aria-labelledby="section-title">
          <h2 id="section-title" className={s.sectionTitle}>{SECTIONS.find(([id]) => id === section)[1]}</h2>
          {section === 'tong-quan' && <Overview kitchenId={kitchen.id} orders={orders} dishes={dishes} href={href} />}
          {section === 'don-hang' && <OrderManager orders={orders} setOrders={setOrders} showToast={showToast} />}
          {section === 'thuc-don' && <MenuManager kitchenId={kitchen.id} dishes={dishes} onChange={(list) => update('dishes', list)} showToast={showToast} />}
          {section === 'gian-hang' && (
            <StoreInfo
              kitchenId={kitchen.id}
              store={store}
              defaultCover={baseImage(kitchen.id)}
              onSave={(value, message) => update('store', value, message ?? 'Đã lưu thông tin gian hàng.')}
            />
          )}
          {section === 'ho-tro' && <SellerSupport kitchen={kitchen} phone={store.phone} showToast={showToast} />}
        </section>
      </div>
    </>
  );
}
