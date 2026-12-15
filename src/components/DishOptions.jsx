import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ADD_ONS, addOnsVnd, money, NOTE_PRESETS } from '../data/demoData';
import { NOTES_MAX, useAccount } from '../context/AccountContext';
import styles from '../styles/App.module.css';

/**
 * Portion count, taste presets and a note for one dish.
 * The dish page and the "Thêm vào mâm" dialog both use it, so buyers always get the same choices.
 * A signed-in buyer's saved taste notes show as chips, the first one already picked, and the
 * presets + note of this order can be saved for next time.
 */
export function DishOptions({ product, onSubmit, idPrefix = 'dish', children }) {
  const [quantity, setQuantity] = useState(1);
  const { account, saveNote } = useAccount();
  const [presets, setPresets] = useState(() => account?.tastes ?? []);
  const [note, setNote] = useState('');
  const savedNotes = account?.notes ?? [];
  const [picked, setPicked] = useState(() => savedNotes.slice(0, 1));
  const [remember, setRemember] = useState(false);
  const [addOns, setAddOns] = useState([]);
  const unitVnd = product.priceVnd + addOnsVnd(addOns);

  const submit = (event) => {
    event.preventDefault();
    const own = [...presets, note.trim()].filter(Boolean).join(', ');
    if (remember && own) saveNote(own);
    onSubmit(quantity, [...picked, own].filter(Boolean).join(', '), addOns);
  };

  const toggle = (setList, item, on) => setList((list) => (on ? list.filter((p) => p !== item) : [...list, item]));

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

      <fieldset className={styles.addOnField}>
        <legend>Món thêm (mỗi phần)</legend>
        {ADD_ONS.map((a) => (
          <label key={a.id} className={`${styles.checkboxLabel} ${styles.rememberLabel}`}>
            <input
              type="checkbox"
              checked={addOns.includes(a.id)}
              onChange={() => toggle(setAddOns, a.id, addOns.includes(a.id))}
            />
            {a.label}
            <span className={styles.addOnPrice}>+{money(a.priceVnd)}</span>
          </label>
        ))}
      </fieldset>

      {savedNotes.length > 0 && (
        <div className={styles.noteField}>
          <span id={`${idPrefix}-saved-label`}>Ghi chú khẩu vị đã lưu</span>
          <div className={styles.chips} role="group" aria-labelledby={`${idPrefix}-saved-label`}>
            {savedNotes.map((saved) => {
              const on = picked.includes(saved);
              return (
                <button
                  type="button"
                  key={saved}
                  aria-pressed={on}
                  className={on ? styles.activeChip : styles.chip}
                  onClick={() => toggle(setPicked, saved, on)}
                >
                  {saved}
                </button>
              );
            })}
          </div>
        </div>
      )}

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
                onClick={() => toggle(setPresets, preset, on)}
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

      {account && savedNotes.length >= NOTES_MAX ? (
        <p className={styles.formHint}>
          Bạn đã lưu đủ {NOTES_MAX} ghi chú khẩu vị. <Link to="/tai-khoan">Xóa bớt ở Tài khoản</Link> để lưu thêm.
        </p>
      ) : account ? (
        <label className={`${styles.checkboxLabel} ${styles.rememberLabel}`}>
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          Lưu khẩu vị và lưu ý này cho lần sau
        </label>
      ) : (
        <p className={styles.formHint}>
          <Link to="/tai-khoan">Đăng nhập</Link> để lưu ghi chú khẩu vị, lần sau khỏi gõ lại.
        </p>
      )}

      <div className={styles.detailActionRow}>
        <button type="submit" className={styles.primaryButton}>
          Thêm vào mâm · {money(unitVnd * quantity)}
        </button>
        {children}
      </div>
    </form>
  );
}
