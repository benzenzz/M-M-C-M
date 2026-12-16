import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { categories, money } from '../data/demoData';
import { APPLICATIONS_LOG, appendLog } from '../data/localLog';
import styles from '../styles/App.module.css';
import s from '../styles/SellerSignup.module.css';

const AREAS = ['Quận 1', 'Quận 3', 'Quận 4', 'Quận 5', 'Quận 7', 'Quận 10', 'Bình Thạnh', 'Phú Nhuận', 'Tân Bình', 'Gò Vấp', 'TP. Thủ Đức'];
const DISH_GROUPS = categories.filter((c) => c.id !== 'all');
const STEPS = [
  { title: 'Gửi hồ sơ', text: 'Kể về bếp và món ngon nhất của bạn.' },
  { title: 'Thử món, ghé bếp', text: 'MÂM NHÀ gọi lại trong 2 ngày làm việc.' },
  { title: 'Lên thực đơn', text: 'Bếp tự đặt giá và giờ nhận đơn.' },
];
const EMPTY = { kitchenName: '', area: '', style: '', groups: [], dishName: '', price: '', dishNote: '', owner: '', phone: '', agree: false };

const parsePrice = (value) => Number(value.replace(/\D/g, ''));

/** Returns '' when the field is valid. */
function validate(key, form) {
  const v = typeof form[key] === 'string' ? form[key].trim() : form[key];
  switch (key) {
    case 'kitchenName': return v ? '' : 'Đặt tên cho căn bếp của bạn.';
    case 'area': return v ? '' : 'Chọn khu vực bếp đặt.';
    case 'groups': return v.length ? '' : 'Chọn ít nhất một nhóm món.';
    case 'dishName': return v ? '' : 'Nhập tên món đầu tiên.';
    case 'price': {
      const n = parsePrice(v);
      return n >= 20000 && n <= 300000 ? '' : 'Giá một phần từ 20.000đ đến 300.000đ.';
    }
    case 'owner': return v ? '' : 'Nhập họ tên chủ bếp.';
    case 'phone': return /^0\d{8,10}$/.test(v.replace(/[\s.-]/g, '')) ? '' : 'Nhập số điện thoại gồm 9–11 chữ số bắt đầu bằng 0.';
    case 'agree': return v ? '' : 'Cần đồng ý để MÂM NHÀ ghé kiểm tra bếp.';
    default: return '';
  }
}
const REQUIRED = ['kitchenName', 'area', 'groups', 'dishName', 'price', 'owner', 'phone', 'agree'];

export function SellerSignupPage() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const doneHeading = useRef(null);

  useEffect(() => {
    if (!sent) return;
    window.scrollTo(0, 0);
    doneHeading.current?.focus({ preventScroll: true });
  }, [sent]);

  const set = (key, value) => {
    const next = { ...form, [key]: value };
    setForm(next);
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: validate(key, next) }));
  };
  const blur = (key) => {
    const msg = validate(key, form);
    if (msg) setErrors((prev) => ({ ...prev, [key]: msg }));
  };
  const toggleGroup = (id) =>
    set('groups', form.groups.includes(id) ? form.groups.filter((g) => g !== id) : [...form.groups, id]);

  const submit = (event) => {
    event.preventDefault();
    const found = Object.fromEntries(REQUIRED.map((k) => [k, validate(k, form)]).filter(([, m]) => m));
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`ss-${first}`)?.focus();
      return;
    }
    appendLog(APPLICATIONS_LOG, {
      id: `HS-${Date.now().toString().slice(-6)}`,
      name: form.kitchenName.trim(),
      area: form.area,
      style: form.style.trim(),
      owner: form.owner.trim(),
      phone: form.phone.trim(),
      groups: form.groups,
      dishName: form.dishName.trim(),
      price: parsePrice(form.price),
      createdAt: new Date().toLocaleString('vi-VN'),
    });
    setSent(true);
  };

  const field = (key) => ({
    id: `ss-${key}`,
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': errors[key] ? `ss-${key}-err` : undefined,
    onBlur: () => blur(key),
  });
  const error = (key) =>
    errors[key] && <span id={`ss-${key}-err`} className={styles.fieldError}>{errors[key]}</span>;

  const price = parsePrice(form.price);

  if (sent) {
    return (
      <section className={`${styles.page} ${s.page}`} aria-labelledby="ss-done">
        <div className={s.done}>
          <p className={s.eyebrow}>Đã nhận hồ sơ</p>
          <h1 id="ss-done" ref={doneHeading} tabIndex={-1} className={s.doneTitle}>
            Cảm ơn {form.owner.trim()}, {form.kitchenName.trim()} đã vào hàng chờ duyệt
          </h1>
          <p className={styles.lead}>
            MÂM NHÀ sẽ gọi số {form.phone.trim()} trong 2 ngày làm việc để hẹn thử món {form.dishName.trim()} và ghé bếp.
          </p>
          <ol className={s.steps}>
            {STEPS.map((step, i) => (
              <li key={step.title} className={i === 0 ? s.stepDone : undefined}>
                <b>{i === 0 ? '✓' : i + 1}</b>
                <div>
                  <strong>{step.title}</strong>
                  <span>{step.text}</span>
                </div>
              </li>
            ))}
          </ol>
          <div className={s.doneActions}>
            <Link className={styles.secondaryButton} to="/">Về trang chủ</Link>
            <Link className={styles.primaryButton} to="/bep-quan-ly">Xem trang bếp quản lý đơn</Link>
          </div>
        </div>
      </section>
    );
  }

  const errorKeys = Object.keys(errors).filter((k) => errors[k]);

  return (
    <section className={`${styles.page} ${s.page}`} aria-labelledby="ss-heading">
      <div className={s.intro}>
        <p className={s.eyebrow}>Dành cho bếp nhà</p>
        <h1 id="ss-heading" className={s.title}>Mở bếp trên MÂM NHÀ</h1>
        <p className={styles.lead}>
          Bán cơm trưa nhà nấu cho dân văn phòng quanh bạn. Không mất phí đăng ký.
        </p>
      </div>

      <ol className={`${s.steps} ${s.stepsRow}`} aria-label="Các bước mở bếp">
        {STEPS.map((step, i) => (
          <li key={step.title}>
            <b>{i + 1}</b>
            <div>
              <strong>{step.title}</strong>
              <span>{step.text}</span>
            </div>
          </li>
        ))}
      </ol>

      <div className={styles.checkoutLayout}>
        <form className={styles.checkoutForm} onSubmit={submit} noValidate>
          {errorKeys.length > 0 && (
            <div className={styles.errorSummary} role="alert">
              <strong>Còn {errorKeys.length} mục cần sửa trước khi gửi hồ sơ.</strong>
            </div>
          )}

          <fieldset className={s.group}>
            <legend>1. Căn bếp</legend>
            <div className={styles.formField}>
              <label htmlFor="ss-kitchenName">Tên bếp <span className={styles.requiredMark}>*</span></label>
              <input {...field('kitchenName')} type="text" maxLength={40} value={form.kitchenName}
                onChange={(e) => set('kitchenName', e.target.value)} placeholder="Ví dụ: Bếp Cô Ba" />
              {error('kitchenName')}
            </div>
            <div className={s.pair}>
              <div className={styles.formField}>
                <label htmlFor="ss-area">Khu vực bếp <span className={styles.requiredMark}>*</span></label>
                <select {...field('area')} className={s.select} value={form.area} onChange={(e) => set('area', e.target.value)}>
                  <option value="">Chọn quận…</option>
                  {AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
                {error('area')}
              </div>
              <div className={styles.formField}>
                <label htmlFor="ss-style">Phong cách nấu (tùy chọn)</label>
                <input id="ss-style" type="text" maxLength={60} value={form.style}
                  onChange={(e) => set('style', e.target.value)} placeholder="Ví dụ: Cơm nhà miền Tây" />
              </div>
            </div>
            <div className={styles.formField} role="group" aria-labelledby="ss-groups-label"
              aria-describedby={errors.groups ? 'ss-groups-err' : undefined}>
              <span id="ss-groups-label" className={s.label}>Bếp nấu nhóm món nào? <span className={styles.requiredMark}>*</span></span>
              <div className={s.chips}>
                {DISH_GROUPS.map((c, i) => (
                  <label key={c.id} className={s.chip}>
                    <input type="checkbox" id={i === 0 ? 'ss-groups' : undefined} checked={form.groups.includes(c.id)}
                      onChange={() => toggleGroup(c.id)} />
                    <span>{c.label}</span>
                  </label>
                ))}
              </div>
              {error('groups')}
            </div>
          </fieldset>

          <fieldset className={s.group}>
            <legend>2. Món đầu tiên</legend>
            <p className={s.hint}>MÂM NHÀ sẽ nếm thử món này. Thêm món khác sau.</p>
            <div className={s.pair}>
              <div className={styles.formField}>
                <label htmlFor="ss-dishName">Tên món <span className={styles.requiredMark}>*</span></label>
                <input {...field('dishName')} type="text" maxLength={60} value={form.dishName}
                  onChange={(e) => set('dishName', e.target.value)} placeholder="Ví dụ: Cá lóc kho tộ" />
                {error('dishName')}
              </div>
              <div className={styles.formField}>
                <label htmlFor="ss-price">Giá một phần (đồng) <span className={styles.requiredMark}>*</span></label>
                <input {...field('price')} type="text" inputMode="numeric" value={form.price}
                  onChange={(e) => set('price', e.target.value)} placeholder="Ví dụ: 45000" />
                {error('price')}
              </div>
            </div>
            <div className={styles.formField}>
              <label htmlFor="ss-dishNote">Mô tả món (tùy chọn)</label>
              <textarea id="ss-dishNote" maxLength={240} value={form.dishNote}
                onChange={(e) => set('dishNote', e.target.value)} placeholder="Ví dụ: Cá lóc đồng kho tiêu, nước kho sệt, ăn kèm dưa leo" />
            </div>
          </fieldset>

          <fieldset className={s.group}>
            <legend>3. Liên hệ chủ bếp</legend>
            <div className={s.pair}>
              <div className={styles.formField}>
                <label htmlFor="ss-owner">Họ tên <span className={styles.requiredMark}>*</span></label>
                <input {...field('owner')} type="text" autoComplete="name" value={form.owner}
                  onChange={(e) => set('owner', e.target.value)} placeholder="Ví dụ: Trần Thị Ba" />
                {error('owner')}
              </div>
              <div className={styles.formField}>
                <label htmlFor="ss-phone">Số điện thoại <span className={styles.requiredMark}>*</span></label>
                <input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" value={form.phone}
                  onChange={(e) => set('phone', e.target.value)} placeholder="Ví dụ: 0900000123" />
                {error('phone')}
              </div>
            </div>
            <div className={styles.formField}>
              <label className={s.check}>
                <input {...field('agree')} type="checkbox" checked={form.agree} onChange={(e) => set('agree', e.target.checked)} />
                <span>Tôi đồng ý để MÂM NHÀ ghé xem bếp và nếm món trước khi mở bán.</span>
              </label>
              {error('agree')}
            </div>
          </fieldset>

          <div className={styles.checkoutActions}>
            <Link className={styles.secondaryButton} to="/">Để sau</Link>
            <button type="submit" className={styles.primaryButton}>Gửi hồ sơ mở bếp</button>
          </div>
        </form>

        <aside className={styles.checkoutSidebar} aria-label="Xem trước trang bếp">
          <div className={s.preview}>
            <p className={s.previewLabel}>Khách sẽ thấy bếp của bạn thế này</p>
            <h2 className={s.previewName}>{form.kitchenName.trim() || 'Tên bếp của bạn'}</h2>
            <p className={s.previewMeta}>{[form.area, 'TP. HCM'].filter(Boolean).join(' · ')}</p>
            {form.style.trim() && <p className={s.previewStyle}>{form.style.trim()}</p>}
            {form.groups.length > 0 && (
              <ul className={s.previewTags}>
                {DISH_GROUPS.filter((c) => form.groups.includes(c.id)).map((c) => <li key={c.id}>{c.label}</li>)}
              </ul>
            )}
            <div className={s.previewDish}>
              <span>{form.dishName.trim() || 'Món đầu tiên'}</span>
              <strong>{price ? money(price) : '—'}</strong>
            </div>
          </div>
          <div className={s.terms}>
            <h2>Bếp cần chuẩn bị</h2>
            <ul>
              <li>Bếp sạch, có chỗ đóng hộp riêng.</li>
              <li>Giấy chứng nhận hoặc cam kết an toàn thực phẩm.</li>
              <li>Nấu kịp trước 11:00 cho các ngày mở bán.</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
