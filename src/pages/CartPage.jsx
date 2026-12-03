import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Breadcrumbs, ConfirmDialog, DemoBadge, EmptyState } from '../components/DesignSystem';
import { CartLines, CartSummary } from '../components/CartComponents';
import styles from '../styles/App.module.css';

export function CartPage() {
  const { cart, activeKitchen, clearCart, reconciledNotice, dismissReconciledNotice, showToast } =
    useCart();
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const navigate = useNavigate();

  if (!cart.items.length) {
    return (
      <section className={styles.page} aria-labelledby="empty-cart-heading">
        <Breadcrumbs
          items={[
            { label: 'Trang chủ', to: '/' },
            { label: 'Mâm của tôi' },
          ]}
        />
        {reconciledNotice && (
          <div className={styles.noticeBanner} role="status">
            <span>{reconciledNotice}</span>
            <button type="button" onClick={dismissReconciledNotice} aria-label="Đóng thông báo">
              ×
            </button>
          </div>
        )}
        <EmptyState
          title="Mâm còn trống, chọn vài món cho ấm bụng nhé!"
          description="Mỗi mâm sẽ gom các món từ một căn bếp minh họa để bạn trải nghiệm trọn luồng đặt món."
          actionLabel="Khám phá thực đơn"
          actionTo="/kham-pha"
          secondaryLabel="Xem các căn bếp"
          secondaryTo="/kham-pha?view=kitchens"
        />
      </section>
    );
  }

  return (
    <section className={styles.page} aria-labelledby="cart-heading">
      <Breadcrumbs
        items={[
          { label: 'Trang chủ', to: '/' },
          { label: 'Khám phá món', to: '/kham-pha' },
          { label: 'Mâm của tôi' },
        ]}
      />

      {reconciledNotice && (
        <div className={styles.noticeBanner} role="status">
          <span>{reconciledNotice}</span>
          <button type="button" onClick={dismissReconciledNotice} aria-label="Đóng thông báo">
            ×
          </button>
        </div>
      )}

      <div className={styles.pageIntro}>
        <h1 id="cart-heading">Mâm của tôi</h1>
        <p className={styles.lead}>
          MÂM NHÀ giữ mỗi giỏ hàng cho một căn bếp duy nhất để minh bạch nguồn món và dễ kiểm tra đơn.
        </p>
        <div className={styles.pageMetaRow}>
          <DemoBadge />
        </div>
      </div>

      {activeKitchen && (
        <div className={styles.activeKitchenBanner}>
          <div>
            <small>Đang chọn món từ căn bếp</small>
            <strong>{activeKitchen.name}</strong>
          </div>
          <Link className={styles.secondaryButton} to={`/bep/${activeKitchen.id}`}>
            + Chọn thêm món từ bếp này
          </Link>
        </div>
      )}

      <div className={styles.cartLayout}>
        <div>
          <CartLines />
          <div className={styles.cartActions}>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => setConfirmClearOpen(true)}
            >
              Làm trống mâm
            </button>
            <button
              type="button"
              className={styles.primaryButton}
              onClick={() => navigate('/xac-nhan-don')}
            >
              Kiểm tra và đặt món →
            </button>
          </div>
        </div>

        <CartSummary />
      </div>

      <ConfirmDialog
        open={confirmClearOpen}
        title="Làm trống toàn bộ mâm hiện tại?"
        description={`Thao tác này sẽ xóa toàn bộ các món đã chọn từ ${activeKitchen?.name ?? 'căn bếp hiện tại'}.`}
        cancelLabel="Giữ lại mâm"
        confirmLabel="Xác nhận làm trống"
        danger
        onCancel={() => setConfirmClearOpen(false)}
        onConfirm={() => {
          clearCart();
          setConfirmClearOpen(false);
          showToast('Mâm đã được làm trống.');
        }}
      />
    </section>
  );
}
