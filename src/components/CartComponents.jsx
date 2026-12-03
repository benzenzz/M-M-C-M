import { Link } from 'react-router-dom';
import { DEMO_DELIVERY_FEE_TEXT, getKitchen, getProduct, money } from '../data/demoData';
import { useCart } from '../context/CartContext';
import { ConfirmDialog, DemoBadge } from './DesignSystem';
import { FoodIllustration } from './FoodIllustration';
import styles from '../styles/App.module.css';

/**
 * Confirmation modal shown when user adds a dish from a different kitchen.
 * Preserves current cart until user explicitly confirms replacement.
 */
export function CartConflictDialog({ product, onClose, onReplace }) {
  const { activeKitchen } = useCart();
  const newKitchen = product ? getKitchen(product.kitchenId) : null;

  return (
    <ConfirmDialog
      open={Boolean(product)}
      title="Mỗi mâm dành cho một căn bếp"
      description={
        product
          ? `Mâm của bạn hiện có món từ ${activeKitchen?.name ?? 'căn bếp trước'}. Nếu bắt đầu mâm mới với ${newKitchen?.name ?? 'căn bếp này'} (${product.name}), các món hiện tại trong mâm sẽ bị xóa.`
          : ''
      }
      cancelLabel="Giữ mâm hiện tại"
      confirmLabel={`Bắt đầu mâm mới (${newKitchen?.name ?? 'Bếp mới'})`}
      danger
      onCancel={onClose}
      onConfirm={onReplace}
    />
  );
}

export function CartSummary({ checkout = false }) {
  const { activeKitchen, itemCount, subtotal } = useCart();

  return (
    <aside className={styles.summary} aria-label={checkout ? 'Tóm tắt đơn minh họa' : 'Tóm tắt mâm'}>
      <DemoBadge />
      <h2>{checkout ? 'Tóm tắt đơn minh họa' : 'Mâm của tôi'}</h2>
      {activeKitchen && (
        <p className={styles.summaryKitchen}>
          Thuộc căn bếp: <Link to={`/bep/${activeKitchen.id}`}>{activeKitchen.name}</Link>
        </p>
      )}
      <dl className={styles.summaryList}>
        <div>
          <dt>Số phần đã chọn</dt>
          <dd>{itemCount} phần</dd>
        </div>
        <div>
          <dt>Tạm tính món (demo)</dt>
          <dd>{money(subtotal)}</dd>
        </div>
        <div>
          <dt>Phí giao hàng</dt>
          <dd>{DEMO_DELIVERY_FEE_TEXT}</dd>
        </div>
      </dl>
      <p className={styles.summaryNote}>
        Bản prototype không tính phí vận chuyển, không tích hợp cổng thanh toán và không gửi đơn đến bếp thật.
      </p>
    </aside>
  );
}

export function CartLines() {
  const { cart, updateQuantity, showToast } = useCart();

  return (
    <div className={styles.cartLines}>
      {cart.items.map((item) => {
        const product = getProduct(item.productId);
        if (!product) return null;
        const kitchen = getKitchen(product.kitchenId);
        const lineTotal = product.priceVnd * item.quantity;

        return (
          <article className={styles.cartLine} key={item.productId}>
            <Link to={`/mon/${product.id}`} className={styles.cartLineThumb} aria-hidden="true" tabIndex={-1}>
              <FoodIllustration
                accent={kitchen?.accent}
                motif={product.motif}
                label={product.imageAlt}
                ratio="1/1"
                compact
              />
            </Link>
            <div className={styles.cartLineBody}>
              <div className={styles.cartLineTop}>
                <div>
                  <Link to={`/mon/${product.id}`} className={styles.cartLineTitle}>
                    <h3>{product.name}</h3>
                  </Link>
                  <p className={styles.cartLineMeta}>
                    {money(product.priceVnd)} / phần, từ {kitchen?.name} (minh họa)
                  </p>
                </div>
                <strong className={styles.cartLinePrice}>{money(lineTotal)}</strong>
              </div>

              {item.note && (
                <p className={styles.cartLineNote}>
                  <span>Ghi chú minh họa:</span> {item.note}
                </p>
              )}

              <div className={styles.quantityRow}>
                <div className={styles.quantity}>
                  <button
                    type="button"
                    aria-label={`Giảm số lượng ${product.name}`}
                    onClick={() => {
                      if (item.quantity === 1) {
                        updateQuantity(product.id, 0);
                        showToast(`Đã xóa ${product.name} khỏi mâm.`);
                      } else {
                        updateQuantity(product.id, item.quantity - 1);
                      }
                    }}
                  >
                    −
                  </button>
                  <span aria-live="polite">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Tăng số lượng ${product.name}`}
                    onClick={() => updateQuantity(product.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={() => {
                    updateQuantity(product.id, 0);
                    showToast(`Đã xóa ${product.name} khỏi mâm.`);
                  }}
                >
                  Xóa món
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
