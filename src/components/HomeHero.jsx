import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { categories, kitchens } from '../data/demoData';
import { SORT_OPTIONS } from '../pages/DiscoveryPage';
import { Icon } from './BrandIcons';
import trayBoard from '../assets/hero/hero-tray-board.webp';
import ornaments from '../assets/hero/hero-ornaments.png';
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

function ComboCalendar() {
  const today = new Date();
  const [offset, setOffset] = useState(0);
  const shown = new Date(today.getFullYear(), today.getMonth() + offset, 1);
  const year = shown.getFullYear();
  const month = shown.getMonth();
  const isThisMonth = offset === 0;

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
              {week.map((day, i) => (
                <td key={i} aria-current={isThisMonth && day === today.getDate() ? 'date' : undefined}>
                  {day && <span>{day}</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <Link className={s.calCta} to="/combo-tuan">
        Đặt combo tuần
      </Link>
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
    ? { kicker: picked.cuisineStyle, title: picked.name, cta: { to: `/bep/${picked.id}`, label: `Ghé ${picked.name}` } }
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

  const search = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    new FormData(event.currentTarget).forEach((value, key) => {
      const v = String(value).trim();
      if (v && v !== 'all' && v !== 'default') params.set(key, v);
    });
    const qs = params.toString();
    navigate(qs ? `/kham-pha?${qs}` : '/kham-pha');
  };

  return (
    <div className={s.scene}>
      <section className={s.hero} aria-labelledby="hero-heading">
        <h1 id="hero-heading" className={s.visuallyHidden}>
          MÂM NHÀ: ăn ngon khỏi nghĩ, gom đủ vị nhà
        </h1>

        <div className={s.stage}>
          <img className={s.ornaments} src={ornaments} alt="" aria-hidden="true" />
          <span className={s.blockRed} data-place aria-hidden="true" />
          <span className={s.blockGreen} data-place aria-hidden="true" />

          <div className={s.board} data-place ref={boardRef}>
            <img
              src={trayBoard}
              alt="Mâm cơm nhà trên nia tre: thịt kho trứng, canh rau, cơm trắng, rau muống xào và chén nước mắm"
              width="1238"
              height="1166"
              fetchPriority="high"
              decoding="async"
            />
            {picked && (
              <span className={s.pick} key={picked.id}>
                <img src={picked.image} alt={picked.imageAlt} />
              </span>
            )}
          </div>

          <form className={s.form} role="search" onSubmit={search}>
            <div className={s.filters} data-place>
              <p className={s.panelTitle}>Bộ lọc</p>
              <div className={s.pills}>
                <label className={s.pill}>
                  <span className={s.visuallyHidden}>Căn bếp</span>
                  <select name="kitchen" defaultValue="all" onChange={(e) => e.currentTarget.form.requestSubmit()}>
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
                  <select name="sort" defaultValue="default" onChange={(e) => e.currentTarget.form.requestSubmit()}>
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
                  Mâm
                  <span className={s.down}>
                    <Icon name="chevron" size={18} />
                  </span>
                </summary>
                <ul>
                  {categories
                    .filter((c) => c.id !== 'all')
                    .map((c) => (
                      <li key={c.id}>
                        <Link to={`/kham-pha?category=${c.id}`}>
                          <span className={s.catIcon}>
                            <Icon name={CATEGORY_ICONS[c.id]} size={16} />
                          </span>
                          {c.label}
                          <Icon name="chevron" size={16} />
                        </Link>
                      </li>
                    ))}
                </ul>
              </details>
            </div>
          </form>

          <span className={s.blockTall} data-place aria-hidden="true" />

          <Link className={s.allKitchens} to="/kham-pha?view=kitchens" data-place>
            Tất cả căn bếp
            <span className={s.allKitchensIcon}>
              <Icon name="filter" size={22} />
            </span>
          </Link>

          <div className={s.message} data-place>
            <div className={s.messageInner} key={kitchenId ?? 'mam'} aria-live="polite">
              <p className={s.kicker}>{card.kicker}</p>
              <h2 className={s.title}>{card.title}</h2>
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
              <span>Đặt lẻ 5 bữa</span>
            </p>
            <p className={s.bar} data-track>
              <span>Combo tuần</span>
              <b>−10%</b>
            </p>
          </div>

          <div className={s.combo} data-place>
            <h2>Combo tuần</h2>
            <p>Chọn ngày Thứ 2 – Thứ 7, rẻ hơn 10% so với đặt lẻ.</p>
          </div>

          <ComboCalendar />
        </div>
      </section>
    </div>
  );
}
