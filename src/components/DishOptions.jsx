import { useState } from 'react';
import { money, NOTE_PRESETS } from '../data/demoData';
import styles from '../styles/App.module.css';

/**
 * Portion count, taste presets and a note for one dish.
 * The dish page and the "Thêm vào mâm" dialog both use it, so buyers always get the same choices.
 */
export function DishOptions({ product, onSubmit, idPrefix = 'dish', children }) {
  const [quantity, setQuantity] = useState(1);
  const [presets, setPresets] = useState([]);
  const [note, setNote] = useState('');

  const submit = (event) => {
    event.preventDefault();
    onSubmit(quantity, [...presets, note.trim()].filter(Boolean).join(', '));
  };

  return (
    <form className={styles.detailForm} onSubmit={submit}>
      <div className={styles.detailQtyRow}>
        <span className={styles.detailQtyLabel} id={`${idPrefix}-qty-label`}>Số lượng phần</span>
        <div className={styles.quantity} role="group" aria-labelledby={`${idPrefix}-qty-label`}>
          <button type="button" aria-label="Giảm số lượng" onClick={() => setQuantity((v) => Math.max(1, v - 1))}>
            −
          </button>
          <span aria-live="polite">{quantity}</span>
          <button type="button" aria-label="Tăng số lượng" onClick={() => setQuantity((v) => Math.min(99, v + 1))}>
            +
          </button>
        </div>
      </div>

      <div className={styles.noteField}>
        <span id={`${idPrefix}-presets-label`}>Khẩu vị của bạn (chọn nhiều được)</span>
        <div className={styles.chips} role="group" aria-labelledby={`${idPrefix}-presets-label`}>
          {NOTE_PRESETS.map((preset) => {
            const on = presets.includes(preset);
            return (
              <button
                type="button"
                key={preset}
                aria-pressed={on}
                className={on ? styles.activeChip : styles.chip}
                onClick={() => setPresets((list) => (on ? list.filter((p) => p !== preset) : [...list, preset]))}
              >
                {preset}
              </button>
            );
          })}
        </div>
      </div>

      <label className={styles.noteField}>
        <span>Lưu ý thêm cho bếp (tùy chọn)</span>
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Ví dụ: dị ứng đậu phộng, cơm mềm"
          maxLength={240}
        />
      </label>

      <div className={styles.detailActionRow}>
        <button type="submit" className={styles.primaryButton}>
          Thêm vào mâm · {money(product.priceVnd * quantity)}
        </button>
        {children}
      </div>
    </form>
  );
}
