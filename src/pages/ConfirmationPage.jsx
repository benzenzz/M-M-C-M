import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { DEMO_DELIVERY_FEE_TEXT, getKitchen, money } from '../data/demoData';
import { EmptyState } from '../components/DesignSystem';
import styles from '../styles/App.module.css';
import c from '../styles/Combo.module.css';

// shortcut: stages advance on a compressed clock (seconds after ordering), replace with real order events once there is a backend
const STAGES = [
  { at: 0, label: 'Đã gửi đơn', detail: () => 'Đơn đã đến bếp, đang chờ bếp xem.' },
  { at: 10, label: 'Bếp đã nhận đơn', detail: (o) => `${o.kitchenName} đã nhận đơn và chuẩn bị nguyên liệu.` },
  { at: 25, label: 'Đang nấu', detail: (o) => `Bếp đang nấu ${o.items?.[0]?.name ?? 'món của bạn'}${o.items?.length > 1 ? ` và ${o.items.length - 1} món khác` : ''}.` },
  { at: 45, label: 'Đã đóng hộp', detail: () => 'Món đã nấu xong và đóng hộp, chờ shipper đến lấy.' },
  { at: 60, label: 'Đang giao', detail: (o) => `Shipper đã lấy món, đang trên đường tới ${o.recipient?.address || 'địa chỉ của bạn'}.` },
  { at: 100, label: 'Đã giao', detail: () => 'Món đã tới nơi. Chúc bạn ăn ngon!' },
];

const clock = (ts) => new Date(ts).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

function useStage(order) {
  const [start] = useState(() => order?.createdTs ?? Date.now());
  const [now, setNow] = useState(Date.now);
  const scheduled = Boolean(order?.schedule);
  const elapsed = (now - start) / 1000;
  const index = scheduled ? 0 : STAGES.findLastIndex((stage) => elapsed >= stage.at);
  const done = index === STAGES.length - 1;
  useEffect(() => {
    if (scheduled || done) return undefined;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [scheduled, done]);
  return { index, start, scheduled };
}

function OrderTracking({ order, stage }) {
  const { index, start, scheduled } = stage;
  const current = STAGES[index];
  return (
    <section className={c.track} aria-labelledby="track-heading">
      <h2 id="track-heading">Theo dõi đơn</h2>
      <p className={c.trackNow} aria-live="polite">
        <strong>{scheduled ? 'Đã lên lịch' : current.label}.</strong>{' '}
        {scheduled
          ? `Bếp bắt đầu nấu sáng ${order.schedule.date}. Trạng thái nấu và giao sẽ cập nhật tại đây vào ngày nhận.`
          : current.detail(order)}
      </p>
      <ol className={c.steps}>
        {STAGES.map((step, i) => {
          const state = i < index ? 'done' : i === index && !scheduled ? 'current' : i === 0 ? 'done' : 'todo';
          return (
            <li key={step.label} className={c[state]} aria-current={state === 'current' ? 'step' : undefined}>
              <span className={c.dot} aria-hidden="true" />
              <span>{step.label}</span>
              <small>{state === 'todo' ? 'Chưa tới' : clock(start + step.at * 1000)}</small>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function loadSavedOrder(orderId, locationState) {
  if (locationState?.order && locationState.order.id === orderId) {
    return locationState.order;
  }
  try {
    const raw = sessionStorage.getItem('mam-nha-demo-order');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.id === orderId ? parsed : null;
  } catch {
    return null;
  }
}

export function ConfirmationPage() {
  const { orderId } = useParams();
  const location = useLocation();
  const order = loadSavedOrder(orderId, location.state);
  const stage = useStage(order);

  if (!order) {
    return (
      <section className={styles.page}>
        <EmptyState
          title="Không tìm thấy đơn này."
          description="Đơn chỉ được lưu trong phiên trình duyệt hiện tại. Bạn có thể chọn lại món và đặt lại."
          actionLabel="Khám phá thực đơn"
          actionTo="/kham-pha"
          secondaryLabel="Về trang chủ"
          secondaryTo="/"
        />
      </section>
    );
  }

  const kitchen = getKitchen(order.kitchenId);

  return (
    <section className={styles.confirmationPage} aria-labelledby="confirm-heading">
      <div className={styles.confirmCard}>
        <div className={styles.confirmTop}>
          <div className={styles.confirmMark} aria-hidden="true">
            ✓
          </div>
          <h1 id="confirm-heading">Đã gửi đơn đến bếp.</h1>
          <p className={styles.lead}>
            {kitchen?.name ?? order.kitchenName} sẽ gọi cho bạn để xác nhận món và phí giao trước khi nấu.
          </p>
        </div>

        <div className={styles.orderBox}>
          <div className={styles.orderMetaGrid}>
            <div>
              <small>Mã đơn</small>
              <strong>{order.id}</strong>
            </div>
            <div>
              <small>Thời điểm tạo</small>
              <strong>{order.createdAt}</strong>
            </div>
            <div>
              <small>Căn bếp đã chọn</small>
              <strong>
                {kitchen ? (
                  <Link to={`/bep/${kitchen.id}`}>{kitchen.name}</Link>
                ) : (
                  order.kitchenName
                )}
              </strong>
            </div>
            <div>
              <small>Trạng thái</small>
              <strong>{stage.scheduled ? 'Đã lên lịch' : STAGES[stage.index].label}</strong>
            </div>
            <div>
              <small>{order.schedule?.weekly ? 'Lịch giao combo' : 'Giao lúc'}</small>
              <strong>
                {order.schedule
                  ? `${order.schedule.weekly ? '5 trưa từ ' : ''}${order.schedule.date}, ${order.schedule.slot}`
                  : 'Trưa nay'}
              </strong>
            </div>
            {order.payment && (
              <div>
                <small>Thanh toán</small>
                <strong>{order.payment}</strong>
              </div>
            )}
            {order.group && (
              <div>
                <small>Đơn nhóm</small>
                <strong>
                  {order.group.name || 'Nhóm'} · {order.group.size} người · ~
                  {money(Math.ceil((order.total ?? order.subtotal) / order.group.size / 1000) * 1000)}/người
                </strong>
              </div>
            )}
          </div>

          <OrderTracking order={order} stage={stage} />

          <div className={styles.orderItemsSection}>
            <h2>Các món đã chọn</h2>
            <ul className={styles.orderItemsList}>
              {order.items?.map((item) => (
                <li key={item.productId}>
                  <div>
                    <strong>
                      {item.quantity} × {item.name}
                    </strong>
                    {item.note && <small>Ghi chú: {item.note}</small>}
                  </div>
                  <span>{money(item.priceVnd * item.quantity)}</span>
                </li>
              ))}
            </ul>
          </div>

          {order.recipient && (
            <div className={styles.orderRecipientSection}>
              <h2>Thông tin nhận món</h2>
              <p>Người nhận: {order.recipient.name}</p>
              <p>Số điện thoại: {order.recipient.phone}</p>
              <p>Địa chỉ: {order.recipient.address}</p>
              {order.recipient.note && <p>Ghi chú: {order.recipient.note}</p>}
            </div>
          )}

          <dl className={styles.orderTotals}>
            <div>
              <dt>Tạm tính món</dt>
              <dd>{money(order.subtotal)}</dd>
            </div>
            {order.voucher && (
              <div>
                <dt>Voucher {order.voucher.code}</dt>
                <dd>−{money(order.voucher.discount)}</dd>
              </div>
            )}
            {order.spentXu > 0 && (
              <div>
                <dt>Mâm Xu</dt>
                <dd>−{money(order.spentXu)}</dd>
              </div>
            )}
            {order.total !== undefined && (
              <div>
                <dt>Cần thanh toán</dt>
                <dd>{money(order.total)}</dd>
              </div>
            )}
            <div>
              <dt>Phí giao hàng</dt>
              <dd>{DEMO_DELIVERY_FEE_TEXT}</dd>
            </div>
            {order.earnedXu > 0 && (
              <div>
                <dt>Xu nhận sau đơn</dt>
                <dd>+{order.earnedXu.toLocaleString('vi-VN')} xu</dd>
              </div>
            )}
          </dl>
        </div>

        <div className={styles.confirmActions}>
          <Link className={styles.primaryButton} to="/kham-pha">
            Khám phá thêm món
          </Link>
          <Link className={styles.secondaryButton} to={`/ho-tro?don=${order.id}`}>
            Cần hỗ trợ đơn này
          </Link>
        </div>
      </div>
    </section>
  );
}
