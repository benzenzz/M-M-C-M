import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  PAYMENT_METHODS, addOnsLabel, addOnsVnd, getProduct, lineKey, liveVouchers, money, voucherBlocker, voucherDiscount, xuEarned, xuUsable,
} from '../data/demoData';
import { appendLog, ORDERS_LOG } from '../data/localLog';
import { useAccount } from '../context/AccountContext';
import { useCart } from '../context/CartContext';
import { CartSummary } from '../components/CartComponents';
import styles from '../styles/App.module.css';
import c from '../styles/Combo.module.css';

const LUNCH_SLOTS = ['10:30–11:00', '11:00–11:30', '11:30–12:00', '12:00–12:30'];
const isoDay = (offset) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const viDate = (iso) => iso.split('-').reverse().join('/');

export function CheckoutPage() {
  const { cart, activeKitchen, subtotal, clearCart } = useCart();
  const { account, recordOrder } = useAccount();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: account?.name ?? '', phone: account?.phone ?? '', address: '', note: '',
    payment: 'cash', voucher: '', useXu: false,
    when: 'now', date: '', slot: LUNCH_SLOTS[2],
    isGroup: false, groupName: '', groupSize: '5',
  });
  const [errors, setErrors] = useState({});
  const [orderCreated, setOrderCreated] = useState(false);
  const hasCombo = cart.items.some((item) => getProduct(item.productId)?.days);
  const scheduled = hasCombo || form.when === 'later';
  const groupSize = form.isGroup ? Number(form.groupSize) || 0 : 1;
  const voucher = liveVouchers().find((v) => v.code === form.voucher);
  const discount = voucherDiscount(voucher, subtotal, groupSize);
  const afterVoucher = subtotal - discount;
  const usableXu = account ? xuUsable(account.xu, afterVoucher) : 0;
  const spentXu = form.useXu ? usableXu : 0;
  const total = afterVoucher - spentXu;
  const earnedXu = xuEarned(total);
  const payment = PAYMENT_METHODS.find((m) => m.id === form.payment);

  if (!cart.items.length && !orderCreated) {
    return <Navigate to="/gio-hang" replace />;
  }

  const validateField = (fieldName, value) => {
    const trimmed = value.trim();
    if (fieldName === 'name') {
      return trimmed ? '' : 'Vui lòng nhập tên người nhận.';
    }
    if (fieldName === 'phone') {
      const normalized = trimmed.replace(/[\s.-]/g, '');
      return /^0\d{8,10}$/.test(normalized)
        ? ''
        : 'Nhập số điện thoại gồm 9–11 chữ số bắt đầu bằng 0.';
    }
    if (fieldName === 'address') {
      return trimmed ? '' : 'Vui lòng nhập địa chỉ nhận món.';
    }
    if (fieldName === 'date' && scheduled) {
      // ISO yyyy-mm-dd strings compare correctly as text
      return value >= isoDay(1) && value <= isoDay(14) ? '' : 'Chọn ngày nhận trong 14 ngày tới, từ ngày mai.';
    }
    if (fieldName === 'groupSize' && form.isGroup) {
      const n = Number(value);
      return Number.isInteger(n) && n >= 2 && n <= 50 ? '' : 'Nhóm cần từ 2 đến 50 người.';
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
      date: validateField('date', form.date),
      groupSize: validateField('groupSize', form.groupSize),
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
        const extras = addOnsLabel(item.addOns);
        return {
          productId: product.id,
          name: extras ? `${product.name} (${extras})` : product.name,
          priceVnd: product.priceVnd + addOnsVnd(item.addOns),
          quantity: item.quantity,
          note: item.note,
        };
      })
      .filter(Boolean);

    const order = {
      id: `MN-${Date.now().toString().slice(-6)}`,
      kitchenId: cart.kitchenId,
      kitchenName: activeKitchen?.name ?? 'Căn bếp',
      items: orderItems,
      recipient: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        note: form.note.trim(),
      },
      subtotal,
      payment: payment.label,
      voucher: discount ? { code: voucher.code, discount } : null,
      spentXu,
      total,
      earnedXu: account ? earnedXu : 0,
      schedule: scheduled
        ? { date: viDate(form.date), slot: form.slot, weekly: hasCombo }
        : null,
      group: form.isGroup
        ? { name: form.groupName.trim(), size: Number(form.groupSize) }
        : null,
      createdAt: new Date().toLocaleString('vi-VN'),
      createdTs: Date.now(),
      sourceType: 'demo',
    };

    try {
      sessionStorage.setItem('mam-nha-demo-order', JSON.stringify(order));
    } catch {
      /* Proceed even if sessionStorage is restricted */
    }
    appendLog(ORDERS_LOG, order);
    if (account) recordOrder(order, spentXu, earnedXu);
    setOrderCreated(true);
    clearCart();
    navigate(`/don-hang/${order.id}`, { state: { order } });
  };

  const errorKeys = Object.keys(errors);

  return (
    <section className={styles.page} aria-labelledby="checkout-heading">
      <nav className={styles.checkoutSteps} aria-label="Tiến trình xác nhận đơn">
        <Link to="/gio-hang">1. Mâm của tôi</Link>
        <span aria-hidden="true">→</span>
        <span aria-current="step" className={styles.checkoutStepCurrent}>
          2. Thông tin nhận món
        </span>
        <span aria-hidden="true">→</span>
        <span>3. Xác nhận đơn</span>
      </nav>

      <div className={styles.pageIntro}>
        <h1 id="checkout-heading">Xác nhận đơn</h1>
        <p className={styles.lead}>
          Để lại thông tin nhận món, bếp sẽ gọi xác nhận trước khi nấu. Không cần nhập thông tin thẻ.
        </p>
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
              Tên người nhận <span className={styles.requiredMark}>*</span>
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
              Số điện thoại <span className={styles.requiredMark}>*</span>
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
              Địa chỉ nhận món <span className={styles.requiredMark}>*</span>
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

          <fieldset className={c.group}>
            <legend>{hasCombo ? 'Lịch giao combo tuần' : 'Thời gian nhận món'}</legend>
            {!hasCombo && (
              <div className={c.optionRow}>
                <label>
                  <input type="radio" name="when" checked={form.when === 'now'} onChange={() => handleFieldChange('when', 'now')} />
                  Giao trưa nay
                </label>
                <label>
                  <input type="radio" name="when" checked={form.when === 'later'} onChange={() => handleFieldChange('when', 'later')} />
                  Đặt trước cho ngày khác
                </label>
              </div>
            )}
            {scheduled && (
              <div className={c.inline}>
                <div className={styles.formField}>
                  <label htmlFor="order-date">
                    {hasCombo ? 'Bắt đầu từ ngày' : 'Ngày nhận'} <span className={styles.requiredMark}>*</span>
                  </label>
                  <input
                    id="order-date"
                    type="date"
                    min={isoDay(1)}
                    max={isoDay(14)}
                    value={form.date}
                    onChange={(e) => handleFieldChange('date', e.target.value)}
                    onBlur={() => handleFieldBlur('date')}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? 'err-date' : undefined}
                  />
                  {errors.date && <span id="err-date" className={styles.fieldError}>{errors.date}</span>}
                </div>
                <div className={styles.formField}>
                  <label htmlFor="order-slot">Khung giờ nhận</label>
                  <select id="order-slot" value={form.slot} onChange={(e) => handleFieldChange('slot', e.target.value)}>
                    {LUNCH_SLOTS.map((slot) => <option key={slot}>{slot}</option>)}
                  </select>
                </div>
              </div>
            )}
            {hasCombo && <p className={c.hint}>Bếp giao các bữa trưa theo ngày bạn đã chọn trong tuần, cùng khung giờ.</p>}
          </fieldset>

          <fieldset className={c.group}>
            <legend>Đơn nhóm</legend>
            <p className={c.hint}>Đồng nghiệp cùng đặt, mâm trưa thêm vui.</p>
            <div className={c.optionRow}>
              <label>
                <input type="checkbox" checked={form.isGroup} onChange={(e) => handleFieldChange('isGroup', e.target.checked)} />
                Đặt chung cho cả nhóm / phòng ban
              </label>
            </div>
            {form.isGroup && (
              <>
                <div className={c.inline}>
                  <div className={styles.formField}>
                    <label htmlFor="group-name">Tên nhóm (tùy chọn)</label>
                    <input
                      id="group-name"
                      type="text"
                      value={form.groupName}
                      onChange={(e) => handleFieldChange('groupName', e.target.value)}
                      placeholder="Ví dụ: Phòng Marketing tầng 5"
                      maxLength={60}
                    />
                  </div>
                  <div className={styles.formField}>
                    <label htmlFor="group-size">Số người <span className={styles.requiredMark}>*</span></label>
                    <input
                      id="group-size"
                      type="number"
                      inputMode="numeric"
                      min={2}
                      max={50}
                      value={form.groupSize}
                      onChange={(e) => handleFieldChange('groupSize', e.target.value)}
                      onBlur={() => handleFieldBlur('groupSize')}
                      aria-invalid={Boolean(errors.groupSize)}
                      aria-describedby={errors.groupSize ? 'err-group-size' : undefined}
                    />
                    {errors.groupSize && <span id="err-group-size" className={styles.fieldError}>{errors.groupSize}</span>}
                  </div>
                </div>
                {!errors.groupSize && Number(form.groupSize) >= 2 && (
                  <p className={c.hint}>
                    Chia đều: khoảng {money(Math.ceil(total / Number(form.groupSize) / 1000) * 1000)} / người (chưa gồm phí giao).
                  </p>
                )}
              </>
            )}
          </fieldset>

          <fieldset className={c.group}>
            <legend>Thanh toán</legend>
            <div className={c.optionRow}>
              {PAYMENT_METHODS.map((m) => (
                <label key={m.id}>
                  <input type="radio" name="payment" checked={form.payment === m.id} onChange={() => handleFieldChange('payment', m.id)} />
                  {m.label}
                </label>
              ))}
            </div>
            <p className={c.hint}>{payment.hint}</p>
          </fieldset>

          <fieldset className={c.group}>
            <legend>Voucher và Mâm Xu</legend>
            <div className={c.optionList}>
              <label>
                <input type="radio" name="voucher" checked={!form.voucher} onChange={() => handleFieldChange('voucher', '')} />
                <span>Không dùng voucher</span>
              </label>
              {liveVouchers().map((v) => {
                const blocker = voucherBlocker(v, subtotal, groupSize);
                return (
                  <label key={v.code} className={blocker ? c.blocked : undefined}>
                    <input
                      type="radio"
                      name="voucher"
                      checked={form.voucher === v.code}
                      disabled={Boolean(blocker) && form.voucher !== v.code}
                      onChange={() => handleFieldChange('voucher', v.code)}
                    />
                    <span>
                      <strong>{v.code}</strong> · {v.label}
                      {blocker && <small>{blocker}</small>}
                    </span>
                  </label>
                );
              })}
            </div>
            {account ? (
              <div className={c.optionRow}>
                <label>
                  <input
                    type="checkbox"
                    checked={form.useXu && usableXu > 0}
                    disabled={usableXu === 0}
                    onChange={(e) => handleFieldChange('useXu', e.target.checked)}
                  />
                  Dùng {usableXu.toLocaleString('vi-VN')} xu (bạn có {account.xu.toLocaleString('vi-VN')} xu)
                </label>
              </div>
            ) : (
              <p className={c.hint}>
                <Link to="/tai-khoan?tiep=/xac-nhan-don">Đăng nhập</Link> để dùng Mâm Xu và tích {earnedXu.toLocaleString('vi-VN')} xu cho đơn này. Bạn vẫn đặt được mà không cần đăng nhập.
              </p>
            )}
            <dl className={c.totals} aria-live="polite">
              <div><dt>Tạm tính món</dt><dd>{money(subtotal)}</dd></div>
              {discount > 0 && <div><dt>Voucher {voucher.code}</dt><dd>−{money(discount)}</dd></div>}
              {spentXu > 0 && <div><dt>Mâm Xu</dt><dd>−{money(spentXu)}</dd></div>}
              <div className={c.grand}><dt>Cần thanh toán (chưa gồm phí giao)</dt><dd>{money(total)}</dd></div>
              {account && <div><dt>Xu nhận sau đơn</dt><dd>+{earnedXu.toLocaleString('vi-VN')} xu</dd></div>}
            </dl>
          </fieldset>

          <div className={styles.formField}>
            <label htmlFor="recipient-note">Ghi chú cho bếp (tùy chọn)</label>
            <textarea
              id="recipient-note"
              value={form.note}
              onChange={(e) => handleFieldChange('note', e.target.value)}
              placeholder="Ví dụ: Gửi quầy lễ tân tầng trệt "
              maxLength={240}
            />
          </div>

          <div className={styles.checkoutActions}>
            <Link className={styles.secondaryButton} to="/gio-hang">
              ← Quay lại mâm
            </Link>
            <button type="submit" className={styles.primaryButton}>
              Gửi đơn đến bếp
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
                  <li key={lineKey(item)}>
                    <span>
                      {item.quantity} × {product.name}
                      {item.addOns.length > 0 && ` (${addOnsLabel(item.addOns)})`}
                    </span>
                    <strong>{money((product.priceVnd + addOnsVnd(item.addOns)) * item.quantity)}</strong>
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
