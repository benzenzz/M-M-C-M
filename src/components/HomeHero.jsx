import { useState } from 'react';
import { Link } from 'react-router-dom';
import { kitchens, money, products } from '../data/demoData';
import { DISH_PHOTOS } from './DishVisual';
import { Icon } from './BrandIcons';
// Wikimedia Commons, credits in the footer and docs/design/ASSET_MANIFEST.md.
import heroTray from '../assets/food/hero-mam-com-tray.jpg';
import s from '../styles/HomeHero.module.css';

const byId = (id) => products.find((p) => p.id === id);
const openCount = products.filter((p) => p.isAvailable).length;

// Each kitchen's suggested tray: one main dish and two sides.
const KITCHEN_TRAYS = {
  'bep-nang-demo': ['ca-kho-demo', 'canh-chua-demo', 'cai-thia-nam-demo'],
  'bep-xanh-demo': ['dau-hu-demo', 'canh-rong-bien-demo', 'nam-kho-tieu-demo'],
  'bep-pho-demo': ['ga-rim-demo', 'cha-trung-hap-demo', 'canh-bi-demo'],
  'bep-ma-nau-demo': ['thit-kho-trung-demo', 'rau-luoc-kho-quet-demo', 'suon-ram-man-demo'],
  'bep-hue-demo': ['ca-loc-kho-to-hue-demo', 'canh-rau-tap-tang-demo', 'tom-rim-thit-demo'],
};

const TRAYS = [
  {
    id: 'mam',
    label: 'Mâm Nhà',
    thumb: heroTray,
    kicker: `Cơm trưa văn phòng · ${openCount} món đang mở`,
    title: 'Trưa nay, ăn mâm nhà.',
    text: `${kitchens.length} căn bếp nhà ở TP. HCM, nấu trong ngày, mỗi bếp một vị.`,
    primary: { to: '/kham-pha', label: 'Xem thực đơn hôm nay' },
    secondary: { to: '/kham-pha?view=kitchens', label: 'Các căn bếp' },
  },
  ...kitchens.map((k) => {
    const dishes = KITCHEN_TRAYS[k.id].map(byId);
    return {
      id: k.id,
      label: k.name,
      thumb: DISH_PHOTOS[dishes[0].id].src,
      kicker: `${k.cuisineStyle} · ${k.areaLabel}`,
      title: k.name,
      text: k.summary,
      dishes,
      primary: { to: `/bep/${k.id}`, label: `Ghé ${k.name}` },
      secondary: { to: `/kham-pha?kitchen=${k.id}`, label: 'Thực đơn của bếp' },
    };
  }),
];

/** Homepage hero: one screen. The kitchen picker under the copy swaps the tray and its copy in place. */
export function HomeHero() {
  const [activeId, setActiveId] = useState('mam');
  const tray = TRAYS.find((t) => t.id === activeId);
  const total = tray.dishes?.reduce((sum, d) => sum + d.priceVnd, 0);

  return (
    <div className={s.mat}>
    <section className={s.hero} aria-labelledby="hero-heading">
      <h1 id="hero-heading" className={s.visuallyHidden}>
        MÂM NHÀ: cơm trưa từ nhiều căn bếp nhà
      </h1>
      <div className={s.ground} aria-hidden="true">
        <span className={s.sun} />
      </div>

      <div className={s.main}>
        <div className={s.copy} key={tray.id} aria-live="polite">
          <p className={s.kicker}>
            <span className={s.seal} aria-hidden="true" />
            {tray.kicker}
          </p>
          <h2 className={s.title}>{tray.title}</h2>
          <p className={s.text}>{tray.text}</p>
          {tray.dishes && (
            <div className={s.menu}>
              <p className={s.menuHead}>
                Mâm gợi ý · {tray.dishes.length} món · <b>{money(total)}</b>
              </p>
              <ul>
                {tray.dishes.map((d) => (
                  <li key={d.id}>
                    <Link to={`/mon/${d.id}`}>{d.name}</Link>
                    <span>{money(d.priceVnd)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className={s.actions}>
            <Link className={s.primary} to={tray.primary.to}>
              {tray.primary.label}
              <Icon name="arrow" size={18} />
            </Link>
            <Link className={s.secondary} to={tray.secondary.to}>
              {tray.secondary.label}
            </Link>
          </div>
        </div>

        <div className={s.stage} aria-hidden="true">
          <span className={s.waves} />
          <div className={s.tray} key={tray.id} data-kind={tray.dishes ? 'kitchen' : 'photo'}>
            {tray.dishes ? (
              tray.dishes.map((d, n) => (
                <img
                  key={d.id}
                  className={[s.main1, s.side1, s.side2][n]}
                  src={DISH_PHOTOS[d.id].src}
                  alt=""
                  decoding="async"
                />
              ))
            ) : (
              <img className={s.photo} src={heroTray} alt="" width="900" height="900" fetchPriority="high" decoding="async" />
            )}
          </div>
        </div>
      </div>

      <div className={s.picker} role="group" aria-labelledby="picker-label">
        <p id="picker-label" className={s.pickerLabel}>
          Chọn bếp nấu mâm hôm nay
        </p>
        <ul>
          {TRAYS.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                className={s.pick}
                aria-pressed={t.id === activeId}
                onClick={() => setActiveId(t.id)}
              >
                <img src={t.thumb} alt="" loading="lazy" decoding="async" />
                <span>{t.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
    </div>
  );
}
