import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { COMBO_MIN_DAYS, categories, kitchens, products } from '../data/demoData';
import { SORT_OPTIONS } from '../pages/DiscoveryPage';
import { Icon } from './BrandIcons';
import trayBoard from '../assets/hero/hero-tray-board.webp';
import ornaments from '../assets/hero/hero-ornaments.png';
import cornerTl from '../assets/hero/corner-tl.png';
import cornerTr from '../assets/hero/corner-tr.png';
import cornerBl from '../assets/hero/corner-bl.png';
import cornerBr from '../assets/hero/corner-br.png';
import s from '../styles/HomeHero.module.css';

const CATEGORY_ICONS = { 'mon-kho': 'kho', 'mon-chien': 'chien', 'mon-rau': 'rau', 'mon-canh': 'canh' };
const WEEKDAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

const DEFAULT_CARD = {
  kicker: 'Nhiều bếp góp vị, một Mâm kết nối',
  title: 'Ăn ngon khỏi nghĩ, gom đủ vị nhà.',
  cta: { to: '/kham-pha', label: 'Xem thực đơn' },
};

/** Weeks of the month, Monday first; empty cells are null. */
function monthWeeks(year, month) {
  const lead = (new Date(year, month, 1).getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
}

const dayOfWeek = (t) => (new Date(t).getDay() + 6) % 7; // 0 = Thứ 2 … 6 = CN
const weekOf = (t) => {
  const d = new Date(t);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() - dayOfWeek(t)).getTime();
};

/**
 * Pick the lunch days of a weekly combo: Thứ 2 – Thứ 7 of one week, today or later (CN and past days are off).
 * A day from another week starts a new pick. At least COMBO_MIN_DAYS opens /combo-tuan with those days ticked.
 */
function ComboCalendar() {
  const navigate = useNavigate();
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const [offset, setOffset] = useState(0);
  const [picked, setPicked] = useState([]); // timestamps of the chosen days
  const shown = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  const year = shown.getFullYear();
  const month = shown.getMonth();

  const toggle = (t) =>
    setPicked((list) =>
      list.includes(t) ? list.filter((x) => x !== t) : list.length && weekOf(list[0]) !== weekOf(t) ? [t] : [...list, t]
    );
  const missing = COMBO_MIN_DAYS - picked.length;
  const ready = picked.length >= COMBO_MIN_DAYS;
  const order = () =>
    navigate(picked.length ? `/combo-tuan?ngay=${picked.map(dayOfWeek).sort().join('')}` : '/combo-tuan');

  return (
    <div className={s.calendar} data-place>
      <div className={s.calHead}>
        <button type="button" className={s.calNav} aria-label="Tháng trước" onClick={() => setOffset((o) => o - 1)}>
          <span className={s.flip}>
            <Icon name="chevron" size={18} />
          </span>
        </button>
        <p aria-live="polite">
          Tháng {month + 1}, {year}
        </p>
        <button type="button" className={s.calNav} aria-label="Tháng sau" onClick={() => setOffset((o) => o + 1)}>
          <Icon name="chevron" size={18} />
        </button>
      </div>
      <table className={s.calGrid}>
        <thead>
          <tr>
            {WEEKDAYS.map((d) => (
              <th key={d} scope="col">
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {monthWeeks(year, month).map((week, w) => (
            <tr key={w}>
              {week.map((day, i) => {
                const t = day && new Date(year, month, day).getTime();
                const on = picked.includes(t);
                return (
                  <td key={i}>
                    {day && (
                      <button
                        type="button"
                        className={s.calDay}
                        disabled={i === 6 || t < todayStart}
                        aria-pressed={on}
                        aria-current={t === todayStart ? 'date' : undefined}
                        aria-label={`${i === 6 ? 'Chủ nhật' : `Thứ ${i + 2}`}, ${day} tháng ${month + 1}`}
                        onClick={() => toggle(t)}
                      >
                        {day}
                      </button>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <button
        type="button"
        className={s.calCta}
        aria-disabled={picked.length > 0 && !ready}
        onClick={() => (!picked.length || ready) && order()}
      >
        {!picked.length ? 'Đặt combo tuần' : ready ? `Đặt combo ${picked.length} bữa` : `Chọn thêm ${missing} ngày`}
      </button>
    </div>
  );
}

/**
 * Homepage hero, laid out like the team's reference board: a bamboo tray on a wooden board in the
 * middle, filters on the left, the kitchen picker and the weekly combo on the right.
 * Wide screens place every piece on a 2320 × 1210 grid measured from the reference (--u = one
 * reference pixel); narrower screens stack them.
 */
export function HomeHero() {
  const navigate = useNavigate();
  const [kitchenId, setKitchenId] = useState(null);
  const boardRef = useRef(null);
  const picked = kitchens.find((k) => k.id === kitchenId);
  const card = picked
    ? { kicker: picked.cuisineStyle, cta: { to: `/bep/${picked.id}`, label: `Ghé ${picked.name}` } }
    : DEFAULT_CARD;

  // On phones the tray sits above the kitchen list: bring it into view so the tap shows its photo.
  const pickKitchen = (id) => {
    setKitchenId(id);
    const board = boardRef.current;
    const r = board?.getBoundingClientRect();
    if (id && r && (r.top < 0 || r.bottom > innerHeight)) {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      board.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
    }
  };

  // Picking a kitchen here works like tapping its row on the right: its card and tray show at once.
  // Sorting only makes sense on the full list, so that one opens Khám phá (for the kitchen picked, if any).
  const sortBy = (sort) => {
    const params = new URLSearchParams();
    if (kitchenId) params.set('kitchen', kitchenId);
    if (sort !== 'default') params.set('sort', sort);
    const qs = params.toString();
    navigate(qs ? `/kham-pha?${qs}` : '/kham-pha');
  };

  return (
    <div className={s.scene}>
      {/* the four corner frames sit on the page edge, not on the (narrower) board */}
      {[['tl', cornerTl], ['tr', cornerTr], ['bl', cornerBl], ['br', cornerBr]].map(([id, src]) => (
        <img key={id} className={`${s.corner} ${s[`corner_${id}`]}`} src={src} alt="" aria-hidden="true" />
      ))}
      <section className={s.hero} aria-labelledby="hero-heading">
        <h1 id="hero-heading" className={s.visuallyHidden}>
          MÂM NHÀ: ăn ngon khỏi nghĩ, gom đủ vị nhà
        </h1>

        <div className={s.stage}>
          <img className={s.ornaments} src={ornaments} alt="" aria-hidden="true" />
          <span className={s.blockRed} data-place aria-hidden="true" />
          <span className={s.blockYellow} data-place aria-hidden="true" />

          <div className={picked ? s.board : `${s.board} ${s.boardHome}`} data-place ref={boardRef}>
            <img
              src={trayBoard}
              alt="Mâm cơm nhà trên nia tre: thịt kho trứng, canh rau, cơm trắng, rau muống xào và chén nước mắm"
              width="1238"
              height="1166"
              fetchPriority="high"
              decoding="async"
            />
            {/* every tray stays mounted (hidden) so switching kitchens swaps photos at once instead of flashing the home tray while a new image decodes */}
            {kitchens.map((k) => (
              <span key={k.id} className={k.id === kitchenId ? `${s.pick} ${s.pickOn}` : s.pick}>
                <img src={k.image} alt={k.id === kitchenId ? k.imageAlt : ''} />
              </span>
            ))}
          </div>

          <div className={s.form}>
            <div className={s.filters} data-place>
              <p className={s.panelTitle}>Bộ lọc</p>
              <div className={s.pills}>
                <label className={s.pill}>
                  <span className={s.visuallyHidden}>Căn bếp</span>
                  <select value={kitchenId ?? 'all'} onChange={(e) => pickKitchen(e.target.value === 'all' ? null : e.target.value)}>
                    <option value="all">Tất cả bếp</option>
                    {kitchens.map((k) => (
                      <option key={k.id} value={k.id}>
                        {k.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={s.pill}>
                  <span className={s.visuallyHidden}>Sắp xếp</span>
                  <select value="default" onChange={(e) => sortBy(e.target.value)}>
                    {SORT_OPTIONS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.id === 'default' ? 'Sắp xếp' : o.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <details className={s.group} open>
                <summary>
                  {picked ? `Mâm của ${picked.name}` : 'Mâm'}
                  <span className={s.down}>
                    <Icon name="chevron" size={18} />
                  </span>
                </summary>
                <ul>
                  {categories
                    .filter((c) => c.id !== 'all')
                    .map((c) => ({
                      ...c,
                      // dishes on sale in this category, within the picked kitchen if there is one
                      count: products.filter((p) => p.categoryId === c.id && p.isAvailable && (!kitchenId || p.kitchenId === kitchenId)).length,
                    }))
                    .filter((c) => c.count > 0)
                    .map((c) => (
                      <li key={c.id}>
                        <Link to={`/kham-pha?category=${c.id}${kitchenId ? `&kitchen=${kitchenId}` : ''}`}>
                          <span className={s.catIcon}>
                            <Icon name={CATEGORY_ICONS[c.id]} size={16} />
                          </span>
                          {c.label}
                          <span className={s.count} aria-label={`${c.count} món`}>{c.count}</span>
                          <Icon name="chevron" size={16} />
                        </Link>
                      </li>
                    ))}
                </ul>
              </details>
            </div>
          </div>

          <span className={s.blockTall} data-place aria-hidden="true" />

          <Link className={s.allKitchens} to="/kham-pha?view=kitchens" data-place>
            Tất cả căn bếp
            <span className={s.allKitchensIcon}>
              <Icon name="filter" size={22} />
            </span>
          </Link>

          <div className={picked ? `${s.message} ${s.messagePicked}` : s.message} data-place>
            <div className={s.messageInner} key={kitchenId ?? 'mam'} aria-live="polite">
              <p className={s.kicker}>{card.kicker}</p>
              {card.title && <h2 className={s.title}>{card.title}</h2>}
              <Link className={s.cta} to={card.cta.to}>
                {card.cta.label}
                <Icon name="arrow" size={18} />
              </Link>
            </div>
          </div>

          <ul className={s.picker} data-place aria-label="Chọn bếp">
            {kitchens.map((k) => {
              const on = k.id === kitchenId;
              return (
                <li key={k.id}>
                  <button type="button" aria-pressed={on} onClick={() => pickKitchen(on ? null : k.id)}>
                    {k.name}
                    <Icon name={on ? 'close' : 'chevron'} size={16} />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className={s.bars} data-place>
            <p className={s.bar}>
              <span>Đặt lẻ 6 bữa</span>
            </p>
            <p className={s.bar} data-track>
              <span>Combo tuần</span>
              <b>−10%</b>
            </p>
          </div>

          <ComboCalendar />
        </div>
      </section>
    </div>
  );
}
