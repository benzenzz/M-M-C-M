import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { kitchens } from '../data/demoData';
import { buildOrders, readSeller, saveSeller } from '../data/sellerData';
import { Overview } from '../components/seller/Overview';
import { StoreInfo } from '../components/seller/StoreInfo';
import { MenuManager } from '../components/seller/MenuManager';
import { OrderManager } from '../components/seller/OrderManager';
import styles from '../styles/App.module.css';
import s from '../styles/Seller.module.css';

const SECTIONS = [
  ['tong-quan', 'Tổng quan'],
  ['don-hang', 'Đơn hàng'],
  ['thuc-don', 'Thực đơn'],
  ['gian-hang', 'Thông tin gian hàng'],
];

/** Link target for a section, with optional filters for it. */
const href = (muc, extra = {}) => `?${new URLSearchParams({ muc, ...extra })}`;

export function SellerDashboardPage() {
  const [kitchenId, setKitchenId] = useState(kitchens[0].id);
  const kitchen = kitchens.find((k) => k.id === kitchenId);

  return (
    <div className={`${styles.page} ${s.page}`}>
      {/* key resets orders and edits when the kitchen changes */}
      <SellerCenter key={kitchenId} kitchen={kitchen} onKitchen={setKitchenId} />
    </div>
  );
}

function SellerCenter({ kitchen, onKitchen }) {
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
        <div className={s.kitchenPick}>
          <label htmlFor="seller-kitchen">Đang quản lý bếp</label>
          <select id="seller-kitchen" value={kitchen.id} onChange={(e) => onKitchen(e.target.value)}>
            {kitchens.map((k) => (
              <option key={k.id} value={k.id}>{k.name}</option>
            ))}
          </select>
        </div>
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
              firstDishId={dishes[0]?.id}
              onSave={(value) => update('store', value, 'Đã lưu thông tin gian hàng.')}
            />
          )}
        </section>
      </div>
    </>
  );
}
