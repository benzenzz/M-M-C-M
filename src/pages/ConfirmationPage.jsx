import { Link, useLocation, useParams } from 'react-router-dom';
import { DEMO_DELIVERY_FEE_TEXT, getKitchen, money } from '../data/demoData';
import { DemoBadge, EmptyState } from '../components/DesignSystem';
import styles from '../styles/App.module.css';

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

  if (!order) {
    return (
      <section className={styles.page}>
        <EmptyState
          title="Không tìm thấy đơn minh họa này."
          description="Đơn minh họa chỉ lưu tạm trong phiên trình duyệt hiện tại. Bạn có thể chọn lại món để xem luồng xác nhận."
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
          <h1 id="confirm-heading">Đơn minh họa đã được tạo.</h1>
          <DemoBadge text="Đơn mô phỏng · Không gửi đi thật" />
          <p className={styles.lead}>
            Không có đơn hàng thật, thanh toán hay yêu cầu giao món nào được gửi đến căn bếp {kitchen?.name ?? order.kitchenName}.
          </p>
        </div>

        <div className={styles.orderBox}>
          <div className={styles.orderMetaGrid}>
            <div>
              <small>Mã tham chiếu minh họa</small>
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
              <small>Trạng thái mô phỏng</small>
              <strong>Chờ rà soát (Demo only)</strong>
            </div>
          </div>

          <div className={styles.orderItemsSection}>
            <h2>Các món minh họa đã chọn</h2>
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
              <h2>Thông tin minh họa đã nhập</h2>
              <p>Người nhận: {order.recipient.name}</p>
              <p>Số điện thoại: {order.recipient.phone}</p>
              <p>Địa chỉ: {order.recipient.address}</p>
              {order.recipient.note && <p>Ghi chú: {order.recipient.note}</p>}
            </div>
          )}

          <dl className={styles.orderTotals}>
            <div>
              <dt>Tạm tính món (minh họa)</dt>
              <dd>{money(order.subtotal)}</dd>
            </div>
            <div>
              <dt>Phí giao hàng</dt>
              <dd>{DEMO_DELIVERY_FEE_TEXT}</dd>
            </div>
          </dl>
        </div>

        <div className={styles.confirmActions}>
          <Link className={styles.primaryButton} to="/kham-pha">
            Khám phá thêm món
          </Link>
          <Link className={styles.secondaryButton} to="/">
            Về trang chủ
          </Link>
        </div>
      </div>
    </section>
  );
}
