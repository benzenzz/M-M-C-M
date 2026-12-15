import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { SEED_REVIEWS, VOUCHERS, getKitchen, readVoucherStore, saveVoucherStore, validVoucher, voucherLabel, getProductsForKitchen, kitchens, money, products } from '../data/demoData';
import { ORDERS_LOG, HANDLING, allTickets, readLog, readTicketStatus } from '../data/localLog';
import { PhotoStrip } from '../components/PhotoPicker';
import { ConfirmDialog, Dialog } from '../components/DesignSystem';
import styles from '../styles/App.module.css';
import s from '../styles/Seller.module.css';
import ad from '../styles/Admin.module.css';
import a from '../styles/Account.module.css';

// shortcut: the check runs in the browser against a hash shipped in the bundle, so it only keeps casual visitors out; move to a server login before real data lives here.
const ADMIN_HASH = 'bdb5fefd1bf2c15f5a24672ccbe0228766b58d66f7c1541a86ab2558e2277557';
const SESSION_KEY = 'mam-nha-admin-session';

async function sha256(text) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function readSession() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === ADMIN_HASH;
  } catch {
    // blocked storage: ask to sign in again
    return false;
  }
}

export function AdminPage() {
  const [signedIn, setSignedIn] = useState(readSession);

  const signOut = () => {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // blocked storage: the page state below still signs out
    }
    setSignedIn(false);
  };

  return signedIn ? <AdminConsole onSignOut={signOut} /> : <AdminSignIn onSuccess={() => setSignedIn(true)} />;
}

function AdminSignIn({ onSuccess }) {
  const [form, setForm] = useState({ user: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (!form.user.trim() || !form.password) {
      setError('Nhập tên đăng nhập và mật khẩu.');
      document.getElementById(form.user.trim() ? 'admin-password' : 'admin-user')?.focus();
      return;
    }
    setBusy(true);
    const hash = await sha256(`${form.user.trim()}:${form.password}`);
    setBusy(false);
    if (hash !== ADMIN_HASH) {
      setError('Tên đăng nhập hoặc mật khẩu không đúng.');
      setForm((f) => ({ ...f, password: '' }));
      document.getElementById('admin-password')?.focus();
      return;
    }
    try {
      sessionStorage.setItem(SESSION_KEY, hash);
    } catch {
      // blocked storage: stay signed in for this page view only
    }
    onSuccess();
  };

  return (
    <section className={`${styles.page} ${a.narrow}`} aria-labelledby="admin-login-heading">
      <div className={styles.pageIntro}>
        <h1 id="admin-login-heading">Đăng nhập quản trị</h1>
      </div>
      <form className={a.card} onSubmit={submit} noValidate>
        <div className={styles.formField}>
          <label htmlFor="admin-user">Tên đăng nhập</label>
          <input id="admin-user" type="text" autoComplete="username" value={form.user} aria-invalid={Boolean(error)} aria-describedby={error ? 'admin-login-error' : undefined}
            onChange={(e) => setForm((f) => ({ ...f, user: e.target.value }))} />
        </div>
        <div className={styles.formField}>
          <label htmlFor="admin-password">Mật khẩu</label>
          <input id="admin-password" type="password" autoComplete="current-password" value={form.password} aria-invalid={Boolean(error)} aria-describedby={error ? 'admin-login-error' : undefined}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} />
        </div>
        {error && <p id="admin-login-error" role="alert" className={styles.fieldError}>{error}</p>}
        <button type="submit" className={styles.primaryButton} disabled={busy}>Đăng nhập</button>
      </form>
    </section>
  );
}

// shortcut: admin changes are kept in page state only and do not change the storefront; wire to an API when a backend exists.

const ORDER_STATUS = {
  new: { label: 'Chờ bếp nhận', tone: 'warn' },
  cooking: { label: 'Đang nấu', tone: 'info' },
  shipping: { label: 'Đang giao', tone: 'info' },
  done: { label: 'Đã giao', tone: 'ok' },
  cancelled: { label: 'Đã huỷ', tone: 'off' },
};

const CUSTOMERS = ['Chị Lan', 'Anh Minh', 'Chị Thảo', 'Phòng Kế toán', 'Anh Quân', 'Chị Hà', 'Anh Tuấn', 'Chị Vy'];
const SEED_STATUS = ['new', 'cooking', 'shipping', 'done', 'done', 'new', 'cooking', 'done', 'shipping', 'done', 'new', 'done'];

function seedOrders() {
  return SEED_STATUS.map((status, i) => {
    const kitchen = kitchens[i % kitchens.length];
    const dishes = getProductsForKitchen(kitchen.id);
    const qty = (i % 3) + 1;
    return {
      id: `MN-${1040 - i}`,
      kitchenId: kitchen.id,
      customer: CUSTOMERS[i % CUSTOMERS.length],
      time: `${10 + (i % 3)}:${i % 2 ? '30' : '15'}`,
      total: dishes[i % dishes.length].priceVnd * qty,
      status,
    };
  });
}

function loggedOrders() {
  return readLog(ORDERS_LOG).map((o) => ({
    id: o.id,
    kitchenId: o.kitchenId,
    customer: o.recipient?.name || 'Khách',
    time: o.schedule ? `${o.schedule.date} · ${o.schedule.slot}` : String(o.createdAt ?? '').split(' ')[0],
    total: Number(o.total ?? o.subtotal) || 0,
    status: 'new',
  }));
}

const SEED_APPLICATIONS = [
  { id: 'app-1', name: 'Bếp Cô Ba', area: 'Quận 10 · TP. HCM', style: 'Cơm nhà miền Tây', phone: '0903 112 233' },
  { id: 'app-2', name: 'Bếp Nhà Sen', area: 'Bình Thạnh · TP. HCM', style: 'Món chay thanh đạm', phone: '0938 445 566' },
];

function readReviews() {
  try {
    const saved = JSON.parse(localStorage.getItem('mam-nha-reviews-v1'));
    return [...(Array.isArray(saved) ? saved.filter((x) => x && typeof x.text === 'string') : []), ...SEED_REVIEWS];
  } catch {
    // unreadable storage: show only the built-in reviews
    return SEED_REVIEWS;
  }
}

const TABS = [
  ['overview', 'Tổng quan'],
  ['orders', 'Đơn hàng'],
  ['kitchens', 'Bếp'],
  ['dishes', 'Món'],
  ['reviews', 'Đánh giá'],
  ['tickets', 'Hỗ trợ'],
  ['vouchers', 'Voucher'],
];

function Status({ tone, children }) {
  return <span className={`${ad.status} ${ad[tone]}`}>{children}</span>;
}

function Switch({ on, label, onLabel, offLabel, onToggle }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} className={s.switch} onClick={onToggle}>
      <span className={s.switchTrack} aria-hidden="true" />
      <span className={s.switchLabel}>{on ? onLabel : offLabel}</span>
    </button>
  );
}

const toInt = (text) => (text.trim() === '' ? NaN : Number(text));

function VoucherForm({ onSave, onClose }) {
  const [form, setForm] = useState({ code: '', kind: 'rate', amount: '', maxVnd: '', minVnd: '0' });
  const [errors, setErrors] = useState({});
  const set = (key) => (event) => {
    setForm((f) => ({ ...f, [key]: event.target.value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const isRate = form.kind === 'rate';

  const build = () => {
    const amount = toInt(form.amount);
    return {
      code: form.code.toUpperCase().replace(/[^A-Z0-9]/g, ''),
      minVnd: toInt(form.minVnd),
      ...(isRate ? { rate: amount / 100, maxVnd: toInt(form.maxVnd) } : { flatVnd: amount }),
    };
  };
  const draft = build();

  const submit = (event) => {
    event.preventDefault();
    const found = {};
    if (!/^[A-Z0-9]{4,12}$/.test(draft.code)) found.code = 'Mã dài 4 đến 12 ký tự, chỉ gồm chữ và số.';
    else if (VOUCHERS.some((v) => v.code === draft.code)) found.code = `Đã có mã ${draft.code}. Chọn mã khác.`;
    if (isRate ? !(Number.isInteger(draft.rate * 100) && draft.rate >= 0.01 && draft.rate <= 0.5) : !(Number.isInteger(draft.flatVnd) && draft.flatVnd >= 1000 && draft.flatVnd <= 200000))
      found.amount = isRate ? 'Giảm từ 1% đến 50%, số nguyên.' : 'Giảm từ 1.000 ₫ đến 200.000 ₫.';
    if (isRate && !(Number.isInteger(draft.maxVnd) && draft.maxVnd >= 1000 && draft.maxVnd <= 200000)) found.maxVnd = 'Mức tối đa từ 1.000 ₫ đến 200.000 ₫.';
    if (!(Number.isInteger(draft.minVnd) && draft.minVnd >= 0 && draft.minVnd <= 1000000)) found.minVnd = 'Nhập từ 0 đến 1.000.000 ₫. Nhập 0 nếu đơn nào cũng dùng được.';
    setErrors(found);
    if (Object.keys(found).length || !validVoucher(draft)) {
      document.getElementById(`voucher-${Object.keys(found)[0] ?? 'code'}`)?.focus();
      return;
    }
    onSave({ ...draft, label: voucherLabel(draft) });
  };

  const aria = (key, hint) => ({
    id: `voucher-${key}`,
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': [errors[key] && `voucher-${key}-error`, hint].filter(Boolean).join(' ') || undefined,
  });
  const error = (key) => errors[key] && <p id={`voucher-${key}-error`} className={styles.fieldError}>{errors[key]}</p>;
  const amountOk = isRate ? draft.rate > 0 && draft.maxVnd > 0 : draft.flatVnd > 0;

  return (
    <form className={s.dialogForm} onSubmit={submit} noValidate>
      <div className={styles.formField}>
        <label htmlFor="voucher-code">Mã voucher</label>
        <input {...aria('code', 'voucher-code-hint')} value={form.code} onChange={set('code')} maxLength={16} autoCapitalize="characters" autoComplete="off" spellCheck={false} />
        <p id="voucher-code-hint" className={s.hint}>Khách nhìn thấy mã này. Chữ thường tự đổi thành chữ in hoa.</p>
        {error('code')}
      </div>
      <div className={s.fieldPair}>
        <div className={styles.formField}>
          <label htmlFor="voucher-kind">Kiểu giảm</label>
          <select id="voucher-kind" value={form.kind} onChange={set('kind')}>
            <option value="rate">Theo phần trăm</option>
            <option value="flat">Số tiền cố định</option>
          </select>
        </div>
        <div className={styles.formField}>
          <label htmlFor="voucher-amount">{isRate ? 'Mức giảm (%)' : 'Mức giảm (₫)'}</label>
          <input {...aria('amount')} type="number" inputMode="numeric" value={form.amount} onChange={set('amount')} />
          {error('amount')}
        </div>
      </div>
      <div className={s.fieldPair}>
        {isRate && (
          <div className={styles.formField}>
            <label htmlFor="voucher-maxVnd">Giảm tối đa (₫)</label>
            <input {...aria('maxVnd')} type="number" inputMode="numeric" value={form.maxVnd} onChange={set('maxVnd')} />
            {error('maxVnd')}
          </div>
        )}
        <div className={styles.formField}>
          <label htmlFor="voucher-minVnd">Đơn tối thiểu (₫)</label>
          <input {...aria('minVnd')} type="number" inputMode="numeric" value={form.minVnd} onChange={set('minVnd')} />
          {error('minVnd')}
        </div>
      </div>
      <p className={s.hint} aria-live="polite">
        Khách thấy: <strong>{amountOk && draft.minVnd >= 0 ? `${draft.code || 'MÃ'} · ${voucherLabel(draft)}` : 'điền mức giảm để xem trước'}</strong>
      </p>
      <div className={styles.modalActions}>
        <button type="button" className={styles.secondaryButton} onClick={onClose}>Huỷ</button>
        <button type="submit" className={styles.primaryButton}>Tạo voucher</button>
      </div>
    </form>
  );
}

function AdminConsole({ onSignOut }) {
  const { showToast } = useCart();
  const [tab, setTab] = useState('overview');
  const [orders, setOrders] = useState(() => [...loggedOrders(), ...seedOrders()]);
  const [orderFilter, setOrderFilter] = useState({ kitchen: 'all', status: 'all' });
  const [paused, setPaused] = useState({});
  const [applications, setApplications] = useState(SEED_APPLICATIONS);
  const [hiddenDishes, setHiddenDishes] = useState(() => Object.fromEntries(products.filter((p) => !p.isAvailable).map((p) => [p.id, true])));
  const [dishKitchen, setDishKitchen] = useState('all');
  const [reviews] = useState(readReviews);
  const [hiddenReviews, setHiddenReviews] = useState({});
  const [tickets, setTickets] = useState(allTickets);
  const [handling] = useState(readTicketStatus);
  const [voucherStore, setVoucherStore] = useState(readVoucherStore);
  const [creatingVoucher, setCreatingVoucher] = useState(false);
  const [confirm, setConfirm] = useState(null);

  const live = orders.filter((o) => o.status !== 'cancelled');
  const gmv = live.reduce((sum, o) => sum + o.total, 0);
  const waiting = orders.filter((o) => o.status === 'new').length;
  const openTickets = tickets.filter((t) => !t.resolved).length;
  const openKitchens = kitchens.filter((k) => !paused[k.id]).length;
  const kitchenName = (id) => getKitchen(id)?.name ?? 'Bếp khác';
  const sellerState = (t) => handling[t.id] ?? {};

  const shownOrders = orders.filter(
    (o) => (orderFilter.kitchen === 'all' || o.kitchenId === orderFilter.kitchen) && (orderFilter.status === 'all' || o.status === orderFilter.status),
  );

  const ratingOf = (productId) => {
    const list = reviews.filter((r, i) => r.productId === productId && !hiddenReviews[i]);
    return list.length ? (list.reduce((sum, r) => sum + r.rating, 0) / list.length).toLocaleString('vi-VN', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : '';
  };

  const toggle = (setter, id, message) => {
    setter((map) => ({ ...map, [id]: !map[id] }));
    showToast(message);
  };

  const saveVouchers = (next, message) => {
    if (!saveVoucherStore(next)) return showToast('Trình duyệt không lưu được. Thử lại sau.');
    setVoucherStore(next);
    showToast(message);
  };

  const toggleVoucher = (code) => {
    const stopped = voucherStore.off.includes(code);
    saveVouchers(
      { ...voucherStore, off: stopped ? voucherStore.off.filter((c) => c !== code) : [...voucherStore.off, code] },
      stopped ? `${code} chạy lại.` : `Đã dừng ${code}. Khách không chọn được mã này nữa.`,
    );
  };

  const createVoucher = (voucher) => {
    saveVouchers({ ...voucherStore, added: [...voucherStore.added, voucher] }, `Đã tạo ${voucher.code}. Khách chọn được ở bước xác nhận đơn.`);
    setCreatingVoucher(false);
  };

  const askDeleteVoucher = (code) =>
    setConfirm({
      title: `Xoá voucher ${code}?`,
      description: 'Khách không còn thấy mã này. Không hoàn tác được.',
      confirmLabel: 'Xoá voucher',
      cancelLabel: 'Giữ voucher',
      run: () => saveVouchers(
        { added: voucherStore.added.filter((v) => v.code !== code), off: voucherStore.off.filter((c) => c !== code) },
        `Đã xoá ${code}.`,
      ),
    });

  const askCancel = (order) =>
    setConfirm({
      title: `Huỷ đơn ${order.id}?`,
      description: `${kitchenName(order.kitchenId)} và khách sẽ được báo đơn đã huỷ. Không hoàn tác được.`,
      confirmLabel: 'Huỷ đơn',
      cancelLabel: 'Giữ đơn',
      run: () => {
        setOrders((list) => list.map((o) => (o.id === order.id ? { ...o, status: 'cancelled' } : o)));
        showToast(`Đã huỷ đơn ${order.id}.`);
      },
    });

  const askReject = (app) =>
    setConfirm({
      title: `Từ chối ${app.name}?`,
      description: 'Bếp sẽ nhận tin nhắn báo hồ sơ chưa được duyệt. Không hoàn tác được.',
      confirmLabel: 'Từ chối hồ sơ',
      cancelLabel: 'Giữ hồ sơ',
      run: () => {
        setApplications((list) => list.filter((a) => a.id !== app.id));
        showToast(`Đã từ chối hồ sơ ${app.name}.`);
      },
    });

  const approve = (app) => {
    setApplications((list) => list.filter((a) => a.id !== app.id));
    showToast(`Đã duyệt ${app.name}. Bếp được báo để lên thực đơn.`);
  };

  const onTabKey = (event) => {
    const i = TABS.findIndex(([id]) => id === tab);
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const next = TABS[(i + step + TABS.length) % TABS.length][0];
    setTab(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  return (
    <div className={`${styles.page} ${s.page}`}>
      <header className={s.top}>
        <div>
          <p className={s.eyebrow}>Quản trị MÂM NHÀ · Hôm nay</p>
          <h1 className={s.title}>Toàn sàn</h1>
          <p className={s.subtitle}>{kitchens.length} bếp · {products.length} món · {orders.length} đơn</p>
        </div>
        <button type="button" className={styles.secondaryButton} onClick={onSignOut}>Đăng xuất</button>
      </header>

      <div role="tablist" aria-label="Khu vực quản trị" className={ad.tabs} onKeyDown={onTabKey}>
        {TABS.map(([id, label]) => (
          <button
            key={id}
            id={`tab-${id}`}
            type="button"
            role="tab"
            aria-selected={tab === id}
            aria-controls="admin-panel"
            tabIndex={tab === id ? 0 : -1}
            className={ad.tab}
            onClick={() => setTab(id)}
          >
            {label}
            {id === 'orders' && waiting > 0 && <span className={ad.count}>{waiting}</span>}
            {id === 'kitchens' && applications.length > 0 && <span className={ad.count}>{applications.length}</span>}
            {id === 'tickets' && openTickets > 0 && <span className={ad.count}>{openTickets}</span>}
          </button>
        ))}
      </div>

      <div id="admin-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className={ad.panel}>
        {tab === 'overview' && (
          <>
            <dl className={s.stats}>
              <div className={s.statLead}>
                <dt>Doanh thu</dt>
                <dd>{money(gmv)}</dd>
              </div>
              <div>
                <dt>Đơn hôm nay</dt>
                <dd>{live.length} đơn</dd>
              </div>
              <div>
                <dt>Bếp đang bán</dt>
                <dd>{openKitchens}/{kitchens.length}</dd>
              </div>
              <div>
                <dt>Hỗ trợ mới</dt>
                <dd>{openTickets}</dd>
              </div>
            </dl>
            <h2 className={s.sectionTitle}>Cần xử lý</h2>
            <ul className={ad.todo}>
              <li>
                <span>{waiting} đơn chờ bếp nhận</span>
                <button type="button" className={styles.textLinkBtn} onClick={() => { setOrderFilter({ kitchen: 'all', status: 'new' }); setTab('orders'); }}>Xem đơn</button>
              </li>
              <li>
                <span>{applications.length} bếp chờ duyệt</span>
                <button type="button" className={styles.textLinkBtn} onClick={() => setTab('kitchens')}>Duyệt bếp</button>
              </li>
              <li>
                <span>{openTickets} yêu cầu hỗ trợ chưa xử lý</span>
                <button type="button" className={styles.textLinkBtn} onClick={() => setTab('tickets')}>Xem yêu cầu</button>
              </li>
            </ul>
            <h2 className={s.sectionTitle}>Doanh thu theo bếp</h2>
            <div className={ad.scroll}>
              <table className={ad.table}>
                <thead>
                  <tr><th scope="col">Bếp</th><th scope="col" className={ad.num}>Đơn</th><th scope="col" className={ad.num}>Doanh thu</th></tr>
                </thead>
                <tbody>
                  {kitchens.map((k) => {
                    const mine = live.filter((o) => o.kitchenId === k.id);
                    return (
                      <tr key={k.id}>
                        <th scope="row">{k.name}</th>
                        <td className={ad.num}>{mine.length}</td>
                        <td className={ad.num}>{money(mine.reduce((sum, o) => sum + o.total, 0))}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}

        {tab === 'orders' && (
          <>
            <div className={ad.filters}>
              <label>
                Bếp
                <select value={orderFilter.kitchen} onChange={(e) => setOrderFilter((f) => ({ ...f, kitchen: e.target.value }))}>
                  <option value="all">Tất cả bếp</option>
                  {kitchens.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}
                </select>
              </label>
              <label>
                Trạng thái
                <select value={orderFilter.status} onChange={(e) => setOrderFilter((f) => ({ ...f, status: e.target.value }))}>
                  <option value="all">Tất cả trạng thái</option>
                  {Object.entries(ORDER_STATUS).map(([id, st]) => <option key={id} value={id}>{st.label}</option>)}
                </select>
              </label>
            </div>
            {shownOrders.length === 0 ? (
              <p className={s.empty}>Không có đơn nào khớp bộ lọc.</p>
            ) : (
              <div className={ad.scroll}>
                <table className={ad.table}>
                  <thead>
                    <tr>
                      <th scope="col">Mã đơn</th><th scope="col">Bếp</th><th scope="col">Khách</th><th scope="col">Giờ giao</th>
                      <th scope="col" className={ad.num}>Tổng</th><th scope="col">Trạng thái</th><th scope="col"><span className={styles.visuallyHidden}>Thao tác</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {shownOrders.map((o) => (
                      <tr key={o.id}>
                        <th scope="row">{o.id}</th>
                        <td>{kitchenName(o.kitchenId)}</td>
                        <td>{o.customer}</td>
                        <td>{o.time}</td>
                        <td className={ad.num}>{money(o.total)}</td>
                        <td><Status tone={ORDER_STATUS[o.status].tone}>{ORDER_STATUS[o.status].label}</Status></td>
                        <td>
                          {o.status !== 'done' && o.status !== 'cancelled' && (
                            <button type="button" className={`${styles.textLinkBtn} ${s.rejectLink}`} onClick={() => askCancel(o)}>Huỷ đơn</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {tab === 'kitchens' && (
          <>
            <h2 className={s.sectionTitle}>Hồ sơ chờ duyệt</h2>
            {applications.length === 0 ? (
              <p className={s.empty}>Không còn hồ sơ nào chờ duyệt.</p>
            ) : (
              <ul className={ad.todo}>
                {applications.map((app) => (
                  <li key={app.id}>
                    <span><strong>{app.name}</strong> · {app.style} · {app.area} · {app.phone}</span>
                    <span className={s.actions}>
                      <button type="button" className={`${styles.textLinkBtn} ${s.rejectLink}`} onClick={() => askReject(app)}>Từ chối</button>
                      <button type="button" className={styles.smallButton} onClick={() => approve(app)}>Duyệt bếp</button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <h2 className={s.sectionTitle}>Bếp trên sàn</h2>
            <div className={ad.scroll}>
              <table className={ad.table}>
                <thead>
                  <tr><th scope="col">Bếp</th><th scope="col">Khu vực</th><th scope="col" className={ad.num}>Món</th><th scope="col">Bán hàng</th></tr>
                </thead>
                <tbody>
                  {kitchens.map((k) => (
                    <tr key={k.id}>
                      <th scope="row"><Link to={`/bep/${k.id}`}>{k.name}</Link></th>
                      <td>{k.areaLabel}</td>
                      <td className={ad.num}>{getProductsForKitchen(k.id).length}</td>
                      <td>
                        <Switch on={!paused[k.id]} label={`${k.name}: đang bán`} onLabel="Đang bán" offLabel="Tạm dừng"
                          onToggle={() => toggle(setPaused, k.id, paused[k.id] ? `${k.name} đã mở bán lại.` : `${k.name} đã tạm dừng nhận đơn.`)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {tab === 'dishes' && (
          <>
            <div className={ad.filters}>
              <label>
                Bếp
                <select value={dishKitchen} onChange={(e) => setDishKitchen(e.target.value)}>
                  <option value="all">Tất cả bếp</option>
                  {kitchens.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}
                </select>
              </label>
            </div>
            <div className={ad.scroll}>
              <table className={ad.table}>
                <thead>
                  <tr><th scope="col">Món</th><th scope="col">Bếp</th><th scope="col" className={ad.num}>Giá</th><th scope="col" className={ad.num}>Đánh giá</th><th scope="col">Hiển thị</th></tr>
                </thead>
                <tbody>
                  {products.filter((p) => dishKitchen === 'all' || p.kitchenId === dishKitchen).map((p) => (
                    <tr key={p.id}>
                      <th scope="row"><Link to={`/mon/${p.id}`}>{p.name}</Link></th>
                      <td>{kitchenName(p.kitchenId)}</td>
                      <td className={ad.num}>{money(p.priceVnd)}</td>
                      <td className={ad.num}>{ratingOf(p.id) ? `${ratingOf(p.id)} ★` : 'Chưa có'}</td>
                      <td>
                        <Switch on={!hiddenDishes[p.id]} label={`${p.name}: hiển thị`} onLabel="Hiển thị" offLabel="Đã ẩn"
                          onToggle={() => toggle(setHiddenDishes, p.id, hiddenDishes[p.id] ? `${p.name} đã hiển thị lại.` : `Đã ẩn ${p.name}.`)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {tab === 'reviews' && (
          <ul className={ad.cards}>
            {reviews.map((r, i) => (
              <li key={`${r.productId}-${r.author}-${r.date}-${i}`} className={hiddenReviews[i] ? ad.muted : ''}>
                <div className={ad.cardHead}>
                  <strong>{r.author}</strong>
                  <span aria-label={`${r.rating} trên 5 sao`}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                </div>
                <p className={ad.meta}>{products.find((p) => p.id === r.productId)?.name ?? 'Món đã gỡ'} · {r.date}</p>
                <p>{r.text}</p>
                <PhotoStrip photos={r.photos} />
                <div className={ad.cardFoot}>
                  {hiddenReviews[i] && <Status tone="off">Đã ẩn</Status>}
                  <button type="button" className={styles.textLinkBtn}
                    onClick={() => toggle(setHiddenReviews, i, hiddenReviews[i] ? `Đã hiện lại đánh giá của ${r.author}.` : `Đã ẩn đánh giá của ${r.author}.`)}>
                    {hiddenReviews[i] ? 'Hiện lại' : 'Ẩn đánh giá'}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {tab === 'tickets' && (
          <ul className={ad.cards}>
            {tickets.map((t) => (
              <li key={t.id} className={t.resolved ? ad.muted : ''}>
                <div className={ad.cardHead}>
                  <strong>{t.id} · {t.topic}</strong>
                  <Status tone={t.resolved ? 'ok' : 'warn'}>{t.resolved ? 'Đã xử lý' : 'Mới'}</Status>
                </div>
                <p className={ad.meta}>{t.createdAt} · {t.phone}{t.orderId ? ` · Đơn ${t.orderId}` : ''}</p>
                <p>{t.message}</p>
                <PhotoStrip photos={t.photos} />
                {t.from === 'seller' && <p className={ad.meta}>Gửi từ kênh người bán: {kitchenName(t.kitchenId)}</p>}
                {t.from !== 'seller' && t.kitchenId && (
                  <p className={ad.meta}>
                    {kitchenName(t.kitchenId)}:{' '}
                    <Status tone={sellerState(t).status === 'done' ? 'ok' : sellerState(t).status ? 'warn' : 'off'}>{HANDLING[sellerState(t).status ?? 'new']}</Status>
                    {sellerState(t).reply ? ` · Bếp trả lời: “${sellerState(t).reply}”` : ''}
                  </p>
                )}
                {!t.resolved && (
                  <div className={ad.cardFoot}>
                    <button type="button" className={styles.smallButton}
                      onClick={() => { setTickets((list) => list.map((x) => (x.id === t.id ? { ...x, resolved: true } : x))); showToast(`Đã xử lý ${t.id}.`); }}>
                      Đánh dấu đã xử lý
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}

        {tab === 'vouchers' && (
          <>
          <div className={ad.panelHead}>
            <p className={ad.meta}>Mã đang chạy hiện ở bước xác nhận đơn và trang tài khoản của khách.</p>
            <button type="button" className={styles.primaryButton} onClick={() => setCreatingVoucher(true)}>Tạo voucher</button>
          </div>
          <div className={ad.scroll}>
            <table className={ad.table}>
              <thead>
                <tr><th scope="col">Mã</th><th scope="col">Điều kiện</th><th scope="col">Trạng thái</th></tr>
              </thead>
              <tbody>
                {VOUCHERS.map((v) => (
                  <tr key={v.code}>
                    <th scope="row">{v.code}</th>
                    <td>{v.label}</td>
                    <td>
                      <div className={ad.cellActions}>
                        <Switch on={!v.off} label={`${v.code}: đang chạy`} onLabel="Đang chạy" offLabel="Đã dừng" onToggle={() => toggleVoucher(v.code)} />
                        {voucherStore.added.some((x) => x.code === v.code) && (
                          <button type="button" className={styles.smallButton} onClick={() => askDeleteVoucher(v.code)} aria-label={`Xoá voucher ${v.code}`}>Xoá</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </>
        )}
      </div>

      <Dialog open={creatingVoucher} id="voucher-dialog" title="Tạo voucher" onClose={() => setCreatingVoucher(false)}>
        {creatingVoucher && <VoucherForm onSave={createVoucher} onClose={() => setCreatingVoucher(false)} />}
      </Dialog>

      <ConfirmDialog
        open={Boolean(confirm)}
        title={confirm?.title ?? ''}
        description={confirm?.description}
        confirmLabel={confirm?.confirmLabel}
        cancelLabel={confirm?.cancelLabel}
        danger
        onConfirm={() => { confirm.run(); setConfirm(null); }}
        onCancel={() => setConfirm(null)}
      />
    </div>
  );
}
