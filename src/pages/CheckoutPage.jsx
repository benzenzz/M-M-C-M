import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { getProduct, money } from '../data/demoData';
import { useCart } from '../context/CartContext';
import { DemoBadge } from '../components/DesignSystem';
import { CartSummary } from '../components/CartComponents';
import styles from '../styles/App.module.css';

export function CheckoutPage() {
  const { cart, activeKitchen, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', address: '', note: '' });
  const [errors, setErrors] = useState({});
  const [orderCreated, setOrderCreated] = useState(false);

  if (!cart.items.length && !orderCreated) {
    return <Navigate to="/gio-hang" replace />;
  }

  const validateField = (fieldName, value) => {
    const trimmed = value.trim();
    if (fieldName === 'name') {
      return trimmed ? '' : 'Vui lòng nhập tên người nhận minh họa.';
    }
    if (fieldName === 'phone') {
      const normalized = trimmed.replace(/[\s.-]/g, '');
      return /^0\d{8,10}$/.test(normalized)
        ? ''
        : 'Nhập số điện thoại minh họa gồm 9–11 chữ số bắt đầu bằng 0.';
    }
    if (fieldName === 'address') {
      return trimmed ? '' : 'Vui lòng nhập địa chỉ minh họa.';
    }
    return '';
  };

  const handleFieldChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: validateField(key, value) }));
    }
  };

  const handleFieldBlur = (key) => {
    const message = validateField(key, form[key]);
    if (message) {
      setErrors((prev) => ({ ...prev, [key]: message }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {
      name: validateField('name', form.name),
      phone: validateField('phone', form.phone),
      address: validateField('address', form.address),
    };
    const filteredErrors = Object.fromEntries(
      Object.entries(nextErrors).filter(([, msg]) => Boolean(msg))
    );
    setErrors(filteredErrors);
    if (Object.keys(filteredErrors).length > 0) return;

    const orderItems = cart.items
      .map((item) => {
        const product = getProduct(item.productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          priceVnd: product.priceVnd,
          quantity: item.quantity,
          note: item.note,
        };
      })
      .filter(Boolean);

    const order = {
      id: `DEMO-${Date.now().toString().slice(-6)}`,
      kitchenId: cart.kitchenId,
      kitchenName: activeKitchen?.name ?? 'Căn bếp minh họa',
      items: orderItems,
      recipient: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        note: form.note.trim(),
      },
      subtotal,
      createdAt: new Date().toLocaleString('vi-VN'),
      sourceType: 'demo',
    };

    try {
      sessionStorage.setItem('mam-nha-demo-order', JSON.stringify(order));
    } catch {
      /* Proceed even if sessionStorage is restricted */
    }
    setOrderCreated(true);
    clearCart();
    navigate(`/don-minh-hoa/${order.id}`, { state: { order } });
  };

  const errorKeys = Object.keys(errors);

  return (
    <section className={styles.page} aria-labelledby="checkout-heading">
      <nav className={styles.checkoutSteps} aria-label="Tiến trình xác nhận đơn minh họa">
        <Link to="/gio-hang">1. Mâm của tôi</Link>
        <span aria-hidden="true">→</span>
        <span aria-current="step" className={styles.checkoutStepCurrent}>
          2. Thông tin minh họa
        </span>
        <span aria-hidden="true">→</span>
        <span>3. Xác nhận mô phỏng</span>
      </nav>

      <div className={styles.pageIntro}>
        <h1 id="checkout-heading">Xác nhận đơn minh họa</h1>
        <p className={styles.lead}>
          Biểu mẫu mô phỏng trên trình duyệt. Không thanh toán, không gửi đến bếp thật.
        </p>
        <div className={styles.pageMetaRow}>
          <DemoBadge />
        </div>
      </div>

      <div className={styles.checkoutLayout}>
        <form className={styles.checkoutForm} onSubmit={handleSubmit} noValidate>

          {errorKeys.length > 0 && (
            <div className={styles.errorSummary} role="alert">
              <strong>Vui lòng kiểm tra lại {errorKeys.length} thông tin còn thiếu hoặc chưa đúng định dạng:</strong>
              <ul>
                {errorKeys.map((k) => (
                  <li key={k}>{errors[k]}</li>
                ))}
              </ul>
            </div>
          )}

          <div className={styles.formField}>
            <label htmlFor="recipient-name">
              Tên người nhận minh họa <span className={styles.requiredMark}>*</span>
            </label>
            <input
              id="recipient-name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(e) => handleFieldChange('name', e.target.value)}
              onBlur={() => handleFieldBlur('name')}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'err-name' : undefined}
              placeholder="Ví dụ: Nguyễn Minh Anh"
            />
            {errors.name && (
              <span id="err-name" className={styles.fieldError}>
                {errors.name}
              </span>
            )}
          </div>

          <div className={styles.formField}>
            <label htmlFor="recipient-phone">
              Số điện thoại minh họa <span className={styles.requiredMark}>*</span>
            </label>
            <input
              id="recipient-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => handleFieldChange('phone', e.target.value)}
              onBlur={() => handleFieldBlur('phone')}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'err-phone' : undefined}
              placeholder="Ví dụ: 0900000123"
            />
            {errors.phone && (
              <span id="err-phone" className={styles.fieldError}>
                {errors.phone}
              </span>
            )}
          </div>

          <div className={styles.formField}>
            <label htmlFor="recipient-address">
              Địa chỉ minh họa <span className={styles.requiredMark}>*</span>
            </label>
            <input
              id="recipient-address"
              type="text"
              autoComplete="street-address"
              value={form.address}
              onChange={(e) => handleFieldChange('address', e.target.value)}
              onBlur={() => handleFieldBlur('address')}
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? 'err-address' : undefined}
              placeholder="Ví dụ: Tòa nhà văn phòng mẫu, Quận 1, TP. HCM"
            />
            {errors.address && (
              <span id="err-address" className={styles.fieldError}>
                {errors.address}
              </span>
            )}
          </div>

          <div className={styles.formField}>
            <label htmlFor="recipient-note">Ghi chú minh họa (tùy chọn)</label>
            <textarea
              id="recipient-note"
              value={form.note}
              onChange={(e) => handleFieldChange('note', e.target.value)}
              placeholder="Ví dụ: Gửi quầy lễ tân tầng trệt (chỉ dùng hiển thị trên trang xác nhận demo)"
              maxLength={240}
            />
          </div>

          <div className={styles.checkoutActions}>
            <Link className={styles.secondaryButton} to="/gio-hang">
              ← Quay lại mâm
            </Link>
            <button type="submit" className={styles.primaryButton}>
              Xác nhận đơn minh họa
            </button>
          </div>
        </form>

        <div className={styles.checkoutSidebar}>
          <CartSummary checkout />
          <div className={styles.checkoutItemsBox}>
            <h3>Chi tiết món trong mâm</h3>
            <ul>
              {cart.items.map((item) => {
                const product = getProduct(item.productId);
                if (!product) return null;
                return (
                  <li key={item.productId}>
                    <span>
                      {item.quantity} × {product.name}
                    </span>
                    <strong>{money(product.priceVnd * item.quantity)}</strong>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
