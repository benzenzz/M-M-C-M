import { useState } from 'react';
import { readPhoto } from '../data/photo';
import styles from '../styles/App.module.css';
import p from '../styles/PhotoPicker.module.css';

/** Up to `max` photos for a form (support request, review). `photos` are data URLs held by the parent. */
export function PhotoPicker({ id, photos, onChange, max = 3, label = 'Ảnh đính kèm (tùy chọn)' }) {
  const [error, setError] = useState('');

  const pick = async (event) => {
    const files = [...event.target.files].slice(0, max - photos.length);
    event.target.value = '';
    const added = [];
    for (const file of files) {
      const { photo, error: bad } = await readPhoto(file, 800);
      if (bad) return setError(bad);
      added.push(photo);
    }
    setError('');
    onChange([...photos, ...added]);
  };

  return (
    <div className={styles.formField}>
      <span id={`${id}-label`}>{label}</span>
      <div className={p.row}>
        {photos.map((src, i) => (
          <figure key={i} className={p.thumb}>
            <img src={src} alt={`Ảnh ${i + 1}`} />
            <button type="button" aria-label={`Bỏ ảnh ${i + 1}`} onClick={() => onChange(photos.filter((_, j) => j !== i))}>×</button>
          </figure>
        ))}
        {photos.length < max && (
          <>
            <input id={id} type="file" accept="image/jpeg,image/png,image/webp" multiple className={styles.visuallyHidden} onChange={pick} aria-labelledby={`${id}-label`} aria-describedby={`${id}-hint`} />
            <label htmlFor={id} className={styles.secondaryButton}>Thêm ảnh</label>
          </>
        )}
      </div>
      <span id={`${id}-hint`} className={p.hint}>Tối đa {max} ảnh JPG, PNG hoặc WebP.</span>
      {error && <span role="alert" className={styles.fieldError}>{error}</span>}
    </div>
  );
}

/** Thumbnails of photos already sent (read-only). */
export function PhotoStrip({ photos }) {
  if (!Array.isArray(photos) || !photos.length) return null;
  return (
    <div className={p.row}>
      {photos.map((src, i) => (
        <a key={i} className={p.thumb} href={src} target="_blank" rel="noreferrer" aria-label={`Mở ảnh ${i + 1}`}>
          <img src={src} alt={`Ảnh đính kèm ${i + 1}`} loading="lazy" />
        </a>
      ))}
    </div>
  );
}
