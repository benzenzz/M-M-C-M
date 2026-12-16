import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { money } from '../../data/demoData';
import { ORDER_STATUS, dayLabel, saveOrderStatus } from '../../data/sellerData';
import { ConfirmDialog, Dialog } from '../DesignSystem';
import styles from '../../styles/App.module.css';
import s from '../../styles/Seller.module.css';
import ad from '../../styles/Admin.module.css';

const fold = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();

export function StatusTag({ status }) {
  const st = ORDER_STATUS[status];
  return <span className={`${ad.status} ${ad[st.tone]}`}>{st.label}</span>;
}

function NextAction({ order, onAdvance, className = styles.smallButton }) {
  const st = ORDER_STATUS[order.status];
  if (!st.next) return null;
  return (
    <button type="button" className={className} onClick={() => onAdvance(order)}>
      {st.action}
    </button>
  );
}

function OrderDetail({ order, onAdvance, onReject }) {
  const items = order.lines.reduce((sum, l) => sum + l.qty, 0);
  return (
    <div className={s.detail}>
      <p className={s.detailMeta}>
        <StatusTag status={order.status} /> · Giao {dayLabel(order.day).toLowerCase()} {order.time}
      </p>
      <dl className={s.detailList}>
        <div><dt>Khách</dt><dd>{order.customer}{order.phone && <> · <a href={`tel:${order.phone.replace(/\s/g, '')}`}>{order.phone}</a></>}</dd></div>
        {order.place && <div><dt>Giao đến</dt><dd>{order.place}</dd></div>}
        <div><dt>Thanh toán</dt><dd>{order.payment}</dd></div>
      </dl>
      <ul className={s.lines}>
        {order.lines.map((l) => (
          <li key={l.productId}>
            <span>{l.qty}× {l.name}</span>
            <span>{money(l.priceVnd * l.qty)}</span>
          </li>
        ))}
      </ul>
      {order.note && <p className={s.note}>Ghi chú: {order.note}</p>}
      <p className={s.detailTotal}>
        <span>{items} phần</span>
        <strong>{money(order.total)}</strong>
      </p>
      {ORDER_STATUS[order.status].next && (
        <div className={styles.modalActions}>
          {order.status === 'new' && (
            <button type="button" className={styles.secondaryButton} onClick={() => onReject(order)}>Từ chối đơn</button>
          )}
          <NextAction order={order} onAdvance={onAdvance} className={styles.primaryButton} />
        </div>
      )}
    </div>
  );
}

export function OrderManager({ orders, setOrders, showToast }) {
  const [params, setParams] = useSearchParams();
  const [openId, setOpenId] = useState(null);
  const [rejecting, setRejecting] = useState(null);
  const status = params.get('tt') ?? 'all';
  const range = params.get('ngay') ?? '7';
  const q = params.get('q') ?? '';

  const setParam = (key, value, fallback) =>
    setParams((p) => {
      const next = new URLSearchParams(p);
      if (value === fallback) next.delete(key);
      else next.set(key, value);
      return next;
    }, { replace: true });

  const inRange = orders.filter((o) => range === '7' || o.day === 0);
  const shown = inRange.filter(
    (o) => (status === 'all' || o.status === status) && (!q || fold(`${o.id} ${o.customer} ${o.phone}`).includes(fold(q))),
  );
  const open = orders.find((o) => o.id === openId);

  const advance = (order) => {
    const st = ORDER_STATUS[order.status];
    setOrders((list) => list.map((o) => (o.id === order.id ? { ...o, status: st.next } : o)));
    saveOrderStatus(order.id, st.next);
    showToast(`${st.done} đơn ${order.id}.`);
  };

  const reject = () => {
    setOrders((list) => list.map((o) => (o.id === rejecting.id ? { ...o, status: 'cancelled' } : o)));
    saveOrderStatus(rejecting.id, 'cancelled');
    showToast(`Đã từ chối đơn ${rejecting.id}. Khách được báo ngay.`);
    setRejecting(null);
  };

  return (
    <>
      <div className={s.chips} role="group" aria-label="Lọc theo trạng thái">
        {[['all', 'Tất cả'], ...Object.entries(ORDER_STATUS).map(([id, st]) => [id, st.label])].map(([id, label]) => (
          <button key={id} type="button" className={s.chip} aria-pressed={status === id} onClick={() => setParam('tt', id, 'all')}>
            {label} <span>{id === 'all' ? inRange.length : inRange.filter((o) => o.status === id).length}</span>
          </button>
        ))}
      </div>
      <div className={ad.filters}>
        <label>
          Thời gian
          <select value={range} onChange={(e) => setParam('ngay', e.target.value, '7')}>
            <option value="7">7 ngày qua</option>
            <option value="0">Hôm nay</option>
          </select>
        </label>
        <label>
          Tìm đơn
          <input type="search" value={q} onChange={(e) => setParam('q', e.target.value, '')} placeholder="Mã đơn, tên khách, số điện thoại" />
        </label>
      </div>

      <p className={s.count} aria-live="polite">{shown.length} đơn</p>

      {shown.length === 0 ? (
        <p className={s.empty}>Không có đơn nào khớp bộ lọc.</p>
      ) : (
        <div className={ad.scroll} tabIndex={0} role="region" aria-label="Danh sách đơn hàng">
          <table className={ad.table}>
            <thead>
              <tr>
                <th scope="col">Mã đơn</th>
                <th scope="col">Giao lúc</th>
                <th scope="col">Khách</th>
                <th scope="col" className={ad.num}>Tổng</th>
                <th scope="col">Trạng thái</th>
                <th scope="col"><span className={styles.visuallyHidden}>Thao tác</span></th>
              </tr>
            </thead>
            <tbody>
              {shown.map((o) => (
                <tr key={o.id} className={o.status === 'new' ? s.rowNew : undefined}>
                  <th scope="row">
                    <button type="button" className={`${styles.textLinkBtn} ${s.orderLink}`} onClick={() => setOpenId(o.id)} aria-label={`${o.id}, xem chi tiết`}>{o.id}</button>
                  </th>
                  <td>{dayLabel(o.day)} · {o.time}</td>
                  <td>{o.customer}</td>
                  <td className={ad.num}>{money(o.total)}</td>
                  <td><StatusTag status={o.status} /></td>
                  <td className={s.rowActions}>
                    <NextAction order={o} onAdvance={advance} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Dialog open={Boolean(open)} id="order-dialog" title={`Đơn ${open?.id ?? ''}`} onClose={() => setOpenId(null)}>
        {open && <OrderDetail order={open} onAdvance={advance} onReject={(o) => { setOpenId(null); setRejecting(o); }} />}
      </Dialog>
      <ConfirmDialog
        open={Boolean(rejecting)}
        title={`Từ chối đơn ${rejecting?.id ?? ''}?`}
        description="Khách được báo bếp không nhận đơn này. Không hoàn tác được."
        confirmLabel="Từ chối đơn"
        cancelLabel="Giữ đơn"
        danger
        onConfirm={reject}
        onCancel={() => setRejecting(null)}
      />
    </>
  );
}
