import { useState } from 'react';
import { COMBO_DEFAULT_DAYS, COMBO_MIN_DAYS, comboNote, comboPrice, comboTotal, comboVariantId, getProduct, money } from '../data/demoData';
import styles from '../styles/App.module.css';
import c from '../styles/Combo.module.css';

/**
 * A weekly combo the buyer fills in: tick the days (Thứ 2 – Thứ 7, at least COMBO_MIN_DAYS), pick one main per day
 * out of three; the day's vegetable and soup come with it, and the price follows the number of days.
 * `head` is the card's top (kitchen name, photo) holding the `labelId` heading; `onAdd(product, note)` puts it in the cart.
 */
export function ComboCard({ combo, head = null, onAdd, className = '', labelId = `${combo.id}-title`, initialDays = COMBO_DEFAULT_DAYS }) {
  const [picks, setPicks] = useState(() => combo.days.map(() => 0));
  const [chosen, setChosen] = useState(initialDays);
  const full = comboTotal(combo, chosen, picks);
  const atMin = chosen.length <= COMBO_MIN_DAYS;

  const toggle = (i) =>
    setChosen((list) => (list.includes(i) ? (atMin ? list : list.filter((d) => d !== i)) : [...list, i].sort()));

  return (
    <article className={`${c.card} ${className}`} id={combo.id} aria-labelledby={labelId}>
      {head}

      <fieldset className={c.days}>
        <legend>
          Chọn ngày và món chính
          <span className={c.legendHint}>Tối thiểu {COMBO_MIN_DAYS} bữa, đang chọn {chosen.length}.</span>
        </legend>
        {combo.days.map((day, i) => {
          const on = chosen.includes(i);
          return (
            <div className={`${c.day} ${on ? '' : c.dayOff}`} key={day.label}>
              <label className={c.dayTick}>
                <input type="checkbox" checked={on} disabled={on && atMin} onChange={() => toggle(i)} />
                {day.label}
              </label>
              <div className={styles.formField}>
                <select
                  id={`${combo.id}-d${i}`}
                  aria-label={`Món chính ${day.label}`}
                  value={picks[i]}
                  disabled={!on}
                  onChange={(e) => setPicks((list) => list.map((p, j) => (j === i ? Number(e.target.value) : p)))}
                >
                  {day.mains.map((main, k) => (
                    <option key={main} value={k}>
                      {main}{day.prices[k] !== combo.mealVnd && ` (${day.prices[k] > combo.mealVnd ? '+' : '−'}${money(Math.abs(day.prices[k] - combo.mealVnd))})`}
                    </option>
                  ))}
                </select>
              </div>
              <span className={c.sides}>
                kèm {day.side} · {day.soup}
              </span>
            </div>
          );
        })}
      </fieldset>

      <p className={c.price} aria-live="polite">
        <strong>{money(comboPrice(full))}</strong>
        <s aria-label={`Giá đặt lẻ ${money(full)}`}>{money(full)}</s>
        <span>/ {chosen.length} bữa trưa · suất {money(combo.mealVnd)}, giảm 10%</span>
      </p>

      <button
        type="button"
        className={styles.primaryButton}
        onClick={() => onAdd(getProduct(comboVariantId(combo, chosen, picks)), comboNote(combo, picks, chosen))}
      >
        Đặt combo tuần này
      </button>
    </article>
  );
}
