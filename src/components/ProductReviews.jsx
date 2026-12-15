import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEED_REVIEWS } from '../data/demoData';
import { useAccount } from '../context/AccountContext';
import { PhotoPicker, PhotoStrip } from './PhotoPicker';
import styles from '../styles/App.module.css';
import c from '../styles/Combo.module.css';
import r from '../styles/Reviews.module.css';

const STORAGE_KEY = 'mam-nha-reviews-v1';
const RATING_LABELS = { 5: 'Rất ngon', 4: 'Ngon', 3: 'Tạm được', 2: 'Chưa ngon', 1: 'Không ổn' };

function readSaved() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(parsed) ? parsed.filter((x) => x && typeof x.text === 'string' && x.rating >= 1 && x.rating <= 5) : [];
  } catch {
    // unreadable storage: show only the built-in reviews
    return [];
  }
}

const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);

/** Average and count of a dish's reviews (built-in + written in this browser); average 0 when none. */
export function getRating(productId) {
  const list = [...readSaved(), ...SEED_REVIEWS].filter((x) => x.productId === productId);
  return { average: list.length ? list.reduce((sum, x) => sum + x.rating, 0) / list.length : 0, count: list.length };
}

export const formatRating = (average) =>
  average.toLocaleString('vi-VN', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** "★ 4,7 (3 đánh giá)", or nothing before the first review. */
export function RatingBadge({ productId, className }) {
  const { average, count } = getRating(productId);
  if (!count) return null;
  return (
    <span className={className} aria-label={`${formatRating(average)} trên 5 sao, ${count} đánh giá`}>
      <span aria-hidden="true">★ {formatRating(average)} ({count})</span>
    </span>
  );
}

export function ProductReviews({ product }) {
  const { account } = useAccount();
  const [saved, setSaved] = useState(readSaved);
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    setRating(0);
    setText('');
    setPhotos([]);
    setError('');
  }, [product.id]);

  const reviews = [...saved, ...SEED_REVIEWS].filter((x) => x.productId === product.id);
  const average = reviews.length ? reviews.reduce((sum, x) => sum + x.rating, 0) / reviews.length : 0;

  const submit = (event) => {
    event.preventDefault();
    if (!rating) return setError('Chọn số sao cho món này.');
    if (text.trim().length < 10) return setError('Viết ít nhất 10 ký tự để người khác dễ chọn món.');
    const next = [
      { productId: product.id, author: account.name, rating, text: text.trim(), date: new Date().toLocaleDateString('vi-VN'), ...(photos.length && { photos }) },
      ...saved,
    ];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // storage blocked: the review still shows until the page reloads
    }
    setSaved(next);
    setRating(0);
    setText('');
    setPhotos([]);
    setError('');
  };

  return (
    <section className={styles.section} aria-labelledby="reviews-heading">
      <div className={r.head}>
        <h2 id="reviews-heading">Đánh giá món</h2>
        {reviews.length > 0 && (
          <p>
            <span className={r.stars} aria-hidden="true">{stars(Math.round(average))}</span>{' '}
            <strong>{average.toLocaleString('vi-VN', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</strong>/5 từ {reviews.length} đánh giá
          </p>
        )}
      </div>

      <div className={r.layout}>
        {reviews.length ? (
          <ul className={r.list}>
            {reviews.map((x, i) => (
              <li key={`${x.author}-${x.date}-${i}`}>
                <p className={r.meta}>
                  <span className={r.stars} aria-label={`${x.rating} trên 5 sao`}>{stars(x.rating)}</span>
                  <strong>{x.author}</strong>
                  <span>{x.date}</span>
                </p>
                <p>{x.text}</p>
                <PhotoStrip photos={x.photos} />
              </li>
            ))}
          </ul>
        ) : (
          <p className={c.hint}>Món này chưa có đánh giá. Bạn đã ăn thử thì viết đánh giá đầu tiên nhé.</p>
        )}

        {account ? (
          <form className={r.form} onSubmit={submit} noValidate>
            <fieldset className={c.group}>
              <legend>Bạn thấy món này thế nào?</legend>
              <div className={c.optionList}>
                {[5, 4, 3, 2, 1].map((n) => (
                  <label key={n}>
                    <input type="radio" name="rating" checked={rating === n} onChange={() => setRating(n)} />
                    <span>
                      <span className={r.stars} aria-hidden="true">{stars(n)}</span> {RATING_LABELS[n]}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className={styles.formField}>
              <label htmlFor="review-text">Nhận xét của bạn</label>
              <textarea
                id="review-text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={400}
                placeholder="Ví dụ: Vị vừa, cơm còn nóng khi tới."
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'err-review' : undefined}
              />
              {error && <span id="err-review" className={styles.fieldError} role="alert">{error}</span>}
            </div>
            <PhotoPicker id="review-photos" photos={photos} onChange={setPhotos} max={3} label="Ảnh món bạn nhận được (tùy chọn)" />
            <button type="submit" className={styles.primaryButton}>Gửi đánh giá</button>
          </form>
        ) : (
          <p className={c.hint}>
            <Link to={`/tai-khoan?tiep=/mon/${product.id}`}>Đăng nhập</Link> để viết đánh giá cho món này.
          </p>
        )}
      </div>
    </section>
  );
}
