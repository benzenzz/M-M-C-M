import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { categories as allCategories, money } from '../../data/demoData';
import { Dialog } from '../DesignSystem';
import { DISH_PHOTOS, DishVisual } from '../DishVisual';
import styles from '../../styles/App.module.css';
import s from '../../styles/Seller.module.css';
import ad from '../../styles/Admin.module.css';

const categories = allCategories.filter((c) => c.id !== 'all');
const categoryLabel = (id) => categories.find((c) => c.id === id)?.label ?? 'Chưa phân loại';
const MAX_PHOTO = 5 * 1024 * 1024;
const PHOTO_EDGE = 480;

/** Shrinks a picked photo to a 480 px JPEG data URL (~50 KB), so several dishes fit in browser storage. */
async function shrinkPhoto(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, PHOTO_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL('image/jpeg', 0.85);
}

const fold = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();

function DishForm({ dish, onSave, onClose }) {
  const [form, setForm] = useState({
    name: dish?.name ?? '',
    description: dish?.description ?? '',
    price: dish ? String(dish.priceVnd) : '',
    categoryId: dish?.categoryId ?? categories[0].id,
    photo: dish?.photo ?? '',
  });
  const [errors, setErrors] = useState({});
  const [photoError, setPhotoError] = useState('');
  const set = (key) => (event) => setForm((f) => ({ ...f, [key]: event.target.value }));

  const pickPhoto = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) return setPhotoError('Chọn tệp ảnh JPG, PNG hoặc WebP.');
    if (file.size > MAX_PHOTO) return setPhotoError('Ảnh lớn hơn 5 MB. Chọn ảnh nhỏ hơn.');
    try {
      const photo = await shrinkPhoto(file);
      setPhotoError('');
      setForm((f) => ({ ...f, photo }));
    } catch {
      setPhotoError('Không đọc được ảnh này. Thử ảnh khác.');
    }
  };

  const submit = (event) => {
    event.preventDefault();
    const price = Number(form.price);
    const found = {};
    if (!form.name.trim()) found.name = 'Nhập tên món.';
    if (!Number.isInteger(price) || price < 10000 || price > 500000) found.price = 'Giá từ 10.000 ₫ đến 500.000 ₫, không có số lẻ.';
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`dish-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    onSave({ name: form.name.trim(), description: form.description.trim(), priceVnd: price, categoryId: form.categoryId, photo: form.photo });
  };

  const aria = (key) => ({ id: `dish-${key}`, 'aria-invalid': Boolean(errors[key]), 'aria-describedby': errors[key] ? `dish-${key}-error` : undefined });

  return (
    <form className={s.dialogForm} onSubmit={submit} noValidate>
      <div className={s.coverRow}>
        <DishVisual product={{ id: dish?.id ?? '', photo: form.photo }} size="sm" />
        <div className={s.coverPick}>
          <input id="dish-photo" type="file" accept="image/jpeg,image/png,image/webp" className={styles.visuallyHidden} onChange={pickPhoto} aria-describedby="dish-photo-hint" />
          <label htmlFor="dish-photo" className={styles.secondaryButton}>{form.photo || DISH_PHOTOS[dish?.id] ? 'Đổi hình món' : 'Tải hình món'}</label>
          <p id="dish-photo-hint" className={s.hint}>Ảnh JPG, PNG hoặc WebP, tối đa 5 MB. Khách thấy hình này trên thẻ món.</p>
          {photoError && <p role="alert" className={styles.fieldError}>{photoError}</p>}
        </div>
      </div>
      <div className={styles.formField}>
        <label htmlFor="dish-name">Tên món</label>
        <input {...aria('name')} value={form.name} onChange={set('name')} maxLength={60} />
        {errors.name && <p id="dish-name-error" className={styles.fieldError}>{errors.name}</p>}
      </div>
      <div className={styles.formField}>
        <label htmlFor="dish-description">Mô tả</label>
        <textarea id="dish-description" value={form.description} onChange={set('description')} maxLength={240} />
      </div>
      <div className={s.fieldPair}>
        <div className={styles.formField}>
          <label htmlFor="dish-price">Giá (₫)</label>
          <input {...aria('price')} type="number" inputMode="numeric" min={10000} max={500000} step={1000} value={form.price} onChange={set('price')} />
          {errors.price && <p id="dish-price-error" className={styles.fieldError}>{errors.price}</p>}
        </div>
        <div className={styles.formField}>
          <label htmlFor="dish-category">Danh mục</label>
          <select id="dish-category" value={form.categoryId} onChange={set('categoryId')}>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </div>
      </div>
      <div className={styles.modalActions}>
        <button type="button" className={styles.secondaryButton} onClick={onClose}>Huỷ</button>
        <button type="submit" className={styles.primaryButton}>{dish ? 'Lưu món' : 'Thêm vào thực đơn'}</button>
      </div>
    </form>
  );
}

export function MenuManager({ kitchenId, dishes, onChange, showToast }) {
  const [params, setParams] = useSearchParams();
  const [editing, setEditing] = useState(null); // a dish, 'new', or null
  const q = params.get('q') ?? '';
  const cat = params.get('loai') ?? 'all';
  const sale = params.get('ban') ?? 'all';

  const setParam = (key, value, fallback) =>
    setParams((p) => {
      const next = new URLSearchParams(p);
      if (value === fallback) next.delete(key);
      else next.set(key, value);
      return next;
    }, { replace: true });

  const shown = dishes.filter(
    (d) =>
      (!q || fold(`${d.name} ${d.description ?? ''}`).includes(fold(q))) &&
      (cat === 'all' || d.categoryId === cat) &&
      (sale === 'all' || (sale === 'on') === d.isAvailable),
  );

  const toggle = (dish) => {
    onChange(dishes.map((d) => (d.id === dish.id ? { ...d, isAvailable: !d.isAvailable } : d)));
    showToast(dish.isAvailable ? `${dish.name} đã tắt bán.` : `${dish.name} đã mở bán lại.`);
  };

  const save = (values) => {
    if (editing === 'new') {
      onChange([{ id: `mon-${Date.now().toString(36)}`, kitchenId, isAvailable: true, tags: [], ...values }, ...dishes]);
      showToast(`Đã thêm ${values.name} vào thực đơn.`);
    } else {
      onChange(dishes.map((d) => (d.id === editing.id ? { ...d, ...values } : d)));
      showToast(`Đã lưu ${values.name}.`);
    }
    setEditing(null);
  };

  return (
    <>
      <div className={s.toolbar}>
        <div className={ad.filters}>
          <label>
            Tìm món
            <input type="search" value={q} onChange={(e) => setParam('q', e.target.value, '')} placeholder="Tên hoặc mô tả" />
          </label>
          <label>
            Danh mục
            <select value={cat} onChange={(e) => setParam('loai', e.target.value, 'all')}>
              <option value="all">Tất cả danh mục</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </label>
          <label>
            Trạng thái
            <select value={sale} onChange={(e) => setParam('ban', e.target.value, 'all')}>
              <option value="all">Tất cả</option>
              <option value="on">Đang bán</option>
              <option value="off">Tắt bán</option>
            </select>
          </label>
        </div>
        <button type="button" className={styles.primaryButton} onClick={() => setEditing('new')}>Thêm món</button>
      </div>

      <p className={s.count} aria-live="polite">
        {shown.length === dishes.length ? `${dishes.length} món` : `${shown.length} / ${dishes.length} món khớp bộ lọc`}
      </p>

      {shown.length === 0 ? (
        <p className={s.empty}>
          Không có món nào khớp.{' '}
          <button type="button" className={styles.textLinkBtn} onClick={() => setParams({ muc: 'thuc-don' }, { replace: true })}>Xoá bộ lọc</button>
        </p>
      ) : (
        <ul className={s.menuList}>
          {shown.map((dish) => (
            <li key={dish.id} className={dish.isAvailable ? undefined : s.menuOff}>
              <DishVisual product={dish} size="sm" />
              <div className={s.menuText}>
                <Link to={`/mon/${dish.id}`} className={s.dishName}>{dish.name}</Link>
                <span className={s.dishPrice}>{categoryLabel(dish.categoryId)} · {money(dish.priceVnd)}</span>
              </div>
              <button type="button" role="switch" aria-checked={dish.isAvailable} aria-label={`Bán ${dish.name}`} className={s.switch} onClick={() => toggle(dish)}>
                <span className={s.switchTrack} aria-hidden="true" />
                <span className={s.switchLabel}>{dish.isAvailable ? 'Đang bán' : 'Tắt bán'}</span>
              </button>
              <button type="button" className={`${styles.textLinkBtn} ${s.rowAction}`} onClick={() => setEditing(dish)} aria-label={`Sửa ${dish.name}`}>
                Sửa
              </button>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={Boolean(editing)} id="dish-dialog" title={editing === 'new' ? 'Thêm món' : `Sửa ${editing?.name ?? ''}`} onClose={() => setEditing(null)}>
        {editing && <DishForm key={editing === 'new' ? 'new' : editing.id} dish={editing === 'new' ? null : editing} onSave={save} onClose={() => setEditing(null)} />}
      </Dialog>
    </>
  );
}
