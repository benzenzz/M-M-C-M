import { useState } from 'react';
import { comboNote, money } from '../data/demoData';
import styles from '../styles/App.module.css';
import c from '../styles/Combo.module.css';

/**
 * A weekly combo the buyer fills in: one main per day out of three, the day's vegetable and soup come with it.
 * `head` is the card's top (kitchen name, photo) holding the `labelId` heading; `onAdd(combo, note)` puts it in the cart.
 */
export function ComboCard({ combo, head = null, onAdd, className = '', labelId = `${combo.id}-title` }) {
  const [picks, setPicks] = useState(() => combo.days.map(() => 0));

  return (
    <article className={`${c.card} ${className}`} id={combo.id} aria-labelledby={labelId}>
      {head}

      <fieldset className={c.days}>
        <legend>Chọn món chính mỗi ngày</legend>
        {combo.days.map((day, i) => (
          <div className={c.day} key={day.label}>
            <label htmlFor={`${combo.id}-d${i}`}>{day.label}</label>
            <div className={styles.formField}>
              <select
                id={`${combo.id}-d${i}`}
                value={picks[i]}
                onChange={(e) => setPicks((list) => list.map((p, j) => (j === i ? Number(e.target.value) : p)))}
              >
                {day.mains.map((main, k) => (
                  <option key={main} value={k}>
                    {main}
                  </option>
                ))}
              </select>
            </div>
            <span className={c.sides}>
              kèm {day.side} · {day.soup}
            </span>
          </div>
        ))}
      </fieldset>

      <p className={c.price}>
        <strong>{money(combo.priceVnd)}</strong>
        <s aria-label={`Giá đặt lẻ ${money(combo.fullPriceVnd)}`}>{money(combo.fullPriceVnd)}</s>
        <span>/ 5 bữa trưa · suất lẻ {money(combo.mealVnd)}</span>
      </p>

      <button type="button" className={styles.primaryButton} onClick={() => onAdd(combo, comboNote(combo, picks))}>
        Đặt combo tuần này
      </button>
    </article>
  );
}
