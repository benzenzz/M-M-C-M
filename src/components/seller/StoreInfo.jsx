import { useState } from 'react';
import { Link } from 'react-router-dom';
import { OPEN_DAYS } from '../../data/sellerData';
import { DISH_PHOTOS } from '../DishVisual';
import styles from '../../styles/App.module.css';
import s from '../../styles/Seller.module.css';

const MAX_PHOTO = 1024 * 1024;

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Nhập tên gian hàng.';
  if (form.summary.trim().length < 20) errors.summary = 'Viết ít nhất 20 ký tự để khách biết bếp nấu gì.';
  if (!form.address.trim()) errors.address = 'Nhập địa chỉ bếp để tài xế đến lấy món.';
  if (!/^0\d{9,10}$/.test(form.phone.replace(/\s/g, ''))) errors.phone = 'Số điện thoại gồm 10 hoặc 11 số, bắt đầu bằng 0.';
  if (form.opensAt >= form.closesAt) errors.hours = 'Giờ đóng cửa phải sau giờ mở cửa.';
  if (form.days.length === 0) errors.days = 'Chọn ít nhất một ngày bán.';
  return errors;
}

export function StoreInfo({ kitchenId, store, firstDishId, onSave }) {
  const [form, setForm] = useState(store);
  const [errors, setErrors] = useState({});
  const [photoError, setPhotoError] = useState('');
  const dirty = JSON.stringify(form) !== JSON.stringify(store);
  const cover = form.cover || DISH_PHOTOS[firstDishId]?.src;

  const set = (key) => (event) => setForm((f) => ({ ...f, [key]: event.target.value }));
  const toggleDay = (day) =>
    setForm((f) => ({ ...f, days: f.days.includes(day) ? f.days.filter((d) => d !== day) : OPEN_DAYS.filter((d) => d === day || f.days.includes(d)) }));

  const pickPhoto = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) return setPhotoError('Chọn tệp ảnh JPG, PNG hoặc WebP.');
    if (file.size > MAX_PHOTO) return setPhotoError('Ảnh lớn hơn 1 MB. Chọn ảnh nhỏ hơn.');
    const reader = new FileReader();
    reader.onload = () => {
      setPhotoError('');
      setForm((f) => ({ ...f, cover: String(reader.result) }));
    };
    reader.onerror = () => setPhotoError('Không đọc được ảnh này. Thử ảnh khác.');
    reader.readAsDataURL(file);
  };

  const submit = (event) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`store-${first}`)?.focus();
      return;
    }
    onSave(form);
  };

  const field = (key, label, input) => (
    <div className={styles.formField}>
      <label htmlFor={`store-${key}`}>{label}</label>
      {input}
      {errors[key] && <p id={`store-${key}-error`} className={styles.fieldError}>{errors[key]}</p>}
    </div>
  );
  const aria = (key) => ({ id: `store-${key}`, 'aria-invalid': Boolean(errors[key]), 'aria-describedby': errors[key] ? `store-${key}-error` : undefined });

  return (
    <form className={s.storeForm} onSubmit={submit} noValidate>
      <section className={s.panel} aria-labelledby="store-profile">
        <h3 id="store-profile" className={s.panelTitle}>Hồ sơ gian hàng</h3>
        <div className={s.coverRow}>
          {cover && <img src={cover} alt="Ảnh bìa gian hàng" className={s.cover} />}
          <div className={s.coverPick}>
            <input id="store-cover" type="file" accept="image/jpeg,image/png,image/webp" className={styles.visuallyHidden} onChange={pickPhoto} aria-describedby="store-cover-hint" />
            <label htmlFor="store-cover" className={styles.secondaryButton}>Đổi ảnh bìa</label>
            <p id="store-cover-hint" className={s.hint}>Ảnh ngang, tối đa 1 MB. Khách thấy ảnh này đầu trang bếp.</p>
            {photoError && <p role="alert" className={styles.fieldError}>{photoError}</p>}
          </div>
        </div>
        {field('name', 'Tên gian hàng', <input {...aria('name')} value={form.name} onChange={set('name')} maxLength={40} autoComplete="organization" />)}
        {field('summary', 'Mô tả ngắn', <textarea {...aria('summary')} value={form.summary} onChange={set('summary')} maxLength={240} />)}
      </section>

      <section className={s.panel} aria-labelledby="store-contact">
        <h3 id="store-contact" className={s.panelTitle}>Liên hệ và giờ bán</h3>
        {field('address', 'Địa chỉ bếp', <input {...aria('address')} value={form.address} onChange={set('address')} autoComplete="street-address" />)}
        {field('phone', 'Số điện thoại', <input {...aria('phone')} type="tel" inputMode="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />)}
        <fieldset className={s.hours} aria-describedby={errors.hours ? 'store-hours-error' : undefined}>
          <legend>Giờ nhận đơn</legend>
          <label>
            Mở <input id="store-hours" type="time" value={form.opensAt} onChange={set('opensAt')} aria-invalid={Boolean(errors.hours)} />
          </label>
          <label>
            Đóng <input type="time" value={form.closesAt} onChange={set('closesAt')} aria-invalid={Boolean(errors.hours)} />
          </label>
          {errors.hours && <p id="store-hours-error" className={styles.fieldError}>{errors.hours}</p>}
        </fieldset>
        <fieldset className={s.days} aria-describedby={errors.days ? 'store-days-error' : undefined}>
          <legend>Ngày bán</legend>
          <div>
            {OPEN_DAYS.map((day, i) => (
              <label key={day} className={s.dayChip}>
                <input id={i === 0 ? 'store-days' : undefined} type="checkbox" checked={form.days.includes(day)} onChange={() => toggleDay(day)} />
                {day}
              </label>
            ))}
          </div>
          {errors.days && <p id="store-days-error" className={styles.fieldError}>{errors.days}</p>}
        </fieldset>
      </section>

      <div className={s.formBar}>
        <Link to={`/bep/${kitchenId}`} className={s.panelLink}>Xem trang bếp</Link>
        <div className={s.formBarActions}>
          {dirty && (
            <button type="button" className={styles.secondaryButton} onClick={() => { setForm(store); setErrors({}); }}>
              Bỏ thay đổi
            </button>
          )}
          <button type="submit" className={styles.primaryButton} disabled={!dirty}>
            Lưu thông tin
          </button>
        </div>
      </div>
    </form>
  );
}
