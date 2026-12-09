import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProductsForKitchen, kitchens, money } from '../data/demoData';
import { ConfirmDialog } from '../components/DesignSystem';
import { DishVisual } from '../components/DishVisual';
import styles from '../styles/App.module.css';
import s from '../styles/Seller.module.css';

/** Order flow a kitchen walks each order through. `next` is the one action shown on the card. */
const STATUSES = [
  { id: 'new', label: 'Chờ nhận', next: 'cooking', action: 'Nhận đơn', done: 'Đã nhận' },
  { id: 'cooking', label: 'Đang nấu', next: 'ready', action: 'Báo nấu xong', done: 'Đã báo nấu xong' },
  { id: 'ready', label: 'Chờ giao', next: 'done', action: 'Đã giao cho khách', done: 'Đã giao' },
  { id: 'done', label: 'Đã giao', next: null },
];

// Items are [index into the kitchen's dishes, quantity], so every kitchen gets orders from its own menu.
const ORDER_SEEDS = [
  { code: 'MN-1031', time: '11:15', customer: 'Chị Lan', place: 'Tầng 12, toà văn phòng Võ Văn Tần', items: [[0, 2], [1, 1]], status: 'new', note: 'Ít cay giúp mình nhé' },
  { code: 'MN-1030', time: '11:30', customer: 'Anh Minh', place: 'Tầng 5, văn phòng Lê Thánh Tôn', items: [[2, 1]], status: 'new' },
  { code: 'MN-1029', time: '11:30', customer: 'Chị Thảo', place: 'Sảnh B, toà nhà Nam Kỳ Khởi Nghĩa', items: [[0, 1], [2, 1], [1, 1]], status: 'cooking' },
  { code: 'MN-1027', time: '11:45', customer: 'Phòng Kế toán (4 người)', place: 'Tầng 8, toà văn phòng Võ Văn Tần', items: [[0, 4], [1, 4]], status: 'cooking', note: 'Chia 4 phần riêng' },
  { code: 'MN-1025', time: '11:00', customer: 'Anh Quân', place: 'Tầng 3, văn phòng Pasteur', items: [[1, 2]], status: 'ready' },
  { code: 'MN-1021', time: '10:45', customer: 'Chị Hà', place: 'Tầng 6, văn phòng Pasteur', items: [[2, 1], [0, 1]], status: 'done' },
];

function buildOrders(dishes) {
  return ORDER_SEEDS.map((seed) => {
    const lines = seed.items.map(([index, qty]) => ({ dish: dishes[index % dishes.length], qty }));
    return { ...seed, lines, total: lines.reduce((sum, l) => sum + l.dish.priceVnd * l.qty, 0) };
  });
}

export function SellerDashboardPage() {
  const [kitchenId, setKitchenId] = useState(kitchens[0].id);
  const kitchen = kitchens.find((k) => k.id === kitchenId);

  return (
    <div className={`${styles.page} ${s.page}`}>
      <header className={s.top}>
        <div>
          <p className={s.eyebrow}>Bếp quản lý · Hôm nay</p>
          <h1 className={s.title}>{kitchen.name}</h1>
          <p className={s.subtitle}>{kitchen.areaLabel}</p>
        </div>
        <div className={s.kitchenPick}>
          <label htmlFor="seller-kitchen">Đang quản lý bếp</label>
          <select id="seller-kitchen" value={kitchenId} onChange={(e) => setKitchenId(e.target.value)}>
            {kitchens.map((k) => (
              <option key={k.id} value={k.id}>{k.name}</option>
            ))}
          </select>
        </div>
      </header>
      {/* key resets orders and menu switches when the kitchen changes */}
      <KitchenBoard key={kitchenId} kitchen={kitchen} />
    </div>
  );
}

function KitchenBoard({ kitchen }) {
  const { showToast } = useCart();
  const dishes = getProductsForKitchen(kitchen.id);
  const [orders, setOrders] = useState(() => buildOrders(dishes));
  const [available, setAvailable] = useState(() => Object.fromEntries(dishes.map((d) => [d.id, d.isAvailable])));
  const [rejecting, setRejecting] = useState(null);

  const count = (status) => orders.filter((o) => o.status === status).length;
  const revenue = orders.filter((o) => o.status !== 'new').reduce((sum, o) => sum + o.total, 0);

  const advance = (order) => {
    const step = STATUSES.find((st) => st.id === order.status);
    setOrders((list) => list.map((o) => (o.code === order.code ? { ...o, status: step.next } : o)));
    showToast(`${step.done} đơn ${order.code}.`);
  };

  const reject = () => {
    setOrders((list) => list.filter((o) => o.code !== rejecting.code));
    showToast(`Đã từ chối đơn ${rejecting.code}. Khách sẽ được báo ngay.`);
    setRejecting(null);
  };

  const toggleDish = (dish) => {
    const nowOn = !available[dish.id];
    setAvailable((map) => ({ ...map, [dish.id]: nowOn }));
    showToast(nowOn ? `${dish.name} đã mở bán lại.` : `${dish.name} đã chuyển sang hết món.`);
  };

  return (
    <>
      <dl className={s.stats}>
        <div className={s.statLead}>
          <dt>Chờ bếp nhận</dt>
          <dd>{count('new')} đơn</dd>
        </div>
        <div>
          <dt>Đang nấu</dt>
          <dd>{count('cooking')} đơn</dd>
        </div>
        <div>
          <dt>Chờ giao</dt>
          <dd>{count('ready')} đơn</dd>
        </div>
        <div>
          <dt>Doanh thu</dt>
          <dd>{money(revenue)}</dd>
        </div>
      </dl>

      <div className={s.board}>
        <section aria-labelledby="orders-title">
          <h2 id="orders-title" className={s.sectionTitle}>Đơn hôm nay</h2>
          {STATUSES.map((st) => {
            const group = orders.filter((o) => o.status === st.id);
            return (
              <div key={st.id} className={s.group}>
                <h3 className={s.groupTitle}>
                  {st.label} <span className={s.groupCount}>{group.length}</span>
                </h3>
                {group.length === 0 ? (
                  <p className={s.empty}>Không có đơn nào.</p>
                ) : (
                  <ul className={s.orderList}>
                    {group.map((order) => (
                      <li key={order.code} className={`${s.order} ${st.id === 'new' ? s.orderNew : ''}`}>
                        <div className={s.orderHead}>
                          <strong className={s.orderTime}>Giao {order.time}</strong>
                          <span className={s.orderCode}>{order.code}</span>
                        </div>
                        <p className={s.customer}>
                          {order.customer} <span>· {order.place}</span>
                        </p>
                        <ul className={s.lines}>
                          {order.lines.map((l) => (
                            <li key={l.dish.id}>
                              <span>{l.qty}× {l.dish.name}</span>
                              <span>{money(l.dish.priceVnd * l.qty)}</span>
                            </li>
                          ))}
                        </ul>
                        {order.note && <p className={s.note}>Ghi chú: {order.note}</p>}
                        <div className={s.orderFoot}>
                          <span className={s.total}>{money(order.total)}</span>
                          <div className={s.actions}>
                            {st.id === 'new' && (
                              <button type="button" className={`${styles.textLinkBtn} ${s.rejectLink}`} onClick={() => setRejecting(order)}>
                                Từ chối
                              </button>
                            )}
                            {st.next && (
                              <button type="button" className={styles.smallButton} onClick={() => advance(order)}>
                                {st.action}
                              </button>
                            )}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </section>

        <section aria-labelledby="menu-title" className={s.menu}>
          <h2 id="menu-title" className={s.sectionTitle}>Thực đơn hôm nay</h2>
          <ul className={s.dishList}>
            {dishes.map((dish) => {
              const on = available[dish.id];
              return (
                <li key={dish.id} className={s.dish}>
                  <DishVisual product={dish} size="sm" />
                  <div className={s.dishText}>
                    <Link to={`/mon/${dish.id}`} className={s.dishName}>{dish.name}</Link>
                    <span className={s.dishPrice}>{money(dish.priceVnd)}</span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={on}
                    aria-label={`${dish.name}: còn món`}
                    className={s.switch}
                    onClick={() => toggleDish(dish)}
                  >
                    <span className={s.switchTrack} aria-hidden="true" />
                    <span className={s.switchLabel}>{on ? 'Còn món' : 'Hết món'}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <ConfirmDialog
        open={Boolean(rejecting)}
        title={`Từ chối đơn ${rejecting?.code ?? ''}?`}
        description="Khách sẽ được báo bếp không nhận đơn này. Không hoàn tác được."
        confirmLabel="Từ chối đơn"
        cancelLabel="Giữ đơn"
        danger
        onConfirm={reject}
        onCancel={() => setRejecting(null)}
      />
    </>
  );
}
