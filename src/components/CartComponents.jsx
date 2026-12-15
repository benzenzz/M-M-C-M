import { Link } from 'react-router-dom';
import { addOnsLabel, addOnsVnd, DEMO_DELIVERY_FEE_TEXT, getKitchen, getProduct, lineKey, money } from '../data/demoData';
import { useCart } from '../context/CartContext';
import { ConfirmDialog } from './DesignSystem';
import { DishVisual } from './DishVisual';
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
    <aside className={styles.summary} aria-label={checkout ? 'Tóm tắt đơn' : 'Tóm tắt mâm'}>
      <h2>{checkout ? 'Tóm tắt đơn' : 'Mâm của tôi'}</h2>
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
          <dt>Tạm tính món</dt>
          <dd>{money(subtotal)}</dd>
        </div>
        <div>
          <dt>Phí giao hàng</dt>
          <dd>{DEMO_DELIVERY_FEE_TEXT}</dd>
        </div>
      </dl>
      <p className={styles.summaryNote}>
        Bếp gọi xác nhận món và phí giao trước khi nấu. Thanh toán khi nhận món.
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
        const key = lineKey(item);
        const extras = addOnsLabel(item.addOns);
        const lineTotal = (product.priceVnd + addOnsVnd(item.addOns)) * item.quantity;
        const href = product.days ? `/combo-tuan#${product.comboId}` : `/mon/${product.id}`;

        return (
          <article className={styles.cartLine} key={key}>
            <Link to={href} className={styles.cartLineThumb} aria-hidden="true" tabIndex={-1}>
              <DishVisual product={product} size="sm" />
            </Link>
            <div className={styles.cartLineBody}>
              <div className={styles.cartLineTop}>
                <div>
                  <Link to={href} className={styles.cartLineTitle}>
                    <h3>{product.name}</h3>
                  </Link>
                  <p className={styles.cartLineMeta}>
                    {money(product.priceVnd)} / {product.days ? `combo (${product.days.length} bữa trưa)` : 'phần'}, từ {kitchen?.name}
                  </p>
                  {product.days && (
                    <p className={styles.cartLineMeta}>
                      Giảm 10% so với đặt lẻ <s>{money(product.fullPriceVnd)}</s>
                    </p>
                  )}
                  {extras && (
                    <p className={styles.cartLineMeta}>
                      {extras}: +{money(addOnsVnd(item.addOns))} / phần
                    </p>
                  )}
                </div>
                <strong className={styles.cartLinePrice}>{money(lineTotal)}</strong>
              </div>

              {item.note && (
                <p className={styles.cartLineNote}>
                  <span>Ghi chú:</span> {item.note}
                </p>
              )}

              <div className={styles.quantityRow}>
                <div className={styles.quantity}>
                  <button
                    type="button"
                    aria-label={`Giảm số lượng ${product.name}`}
                    onClick={() => {
                      if (item.quantity === 1) {
                        updateQuantity(key, 0);
                        showToast(`Đã xóa ${product.name} khỏi mâm.`);
                      } else {
                        updateQuantity(key, item.quantity - 1);
                      }
                    }}
                  >
                    −
                  </button>
                  <span aria-live="polite">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Tăng số lượng ${product.name}`}
                    onClick={() => updateQuantity(key, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={() => {
                    updateQuantity(key, 0);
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
