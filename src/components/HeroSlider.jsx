import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { kitchens, products } from '../data/demoData';
import { DISH_PHOTOS } from './DishVisual';
import { Icon } from './BrandIcons';
// Wikimedia Commons, credits in the footer and docs/design/ASSET_MANIFEST.md.
import heroTray from '../assets/food/hero-mam-com-tray.jpg';
import s from '../styles/HeroSlider.module.css';

const byId = (id) => products.find((p) => p.id === id);

// Per kitchen: the short word set huge behind the plate, its signature dish, two side dishes and its colour.
const KITCHEN_SLIDES = {
  'bep-nang-demo': {
    word: 'BẾP NẮNG',
    dish: 'ca-kho-demo',
    side: ['canh-chua-demo', 'cai-thia-nam-demo'],
    tone: s.toneNang,
  },
  'bep-xanh-demo': {
    word: 'BẾP XANH',
    dish: 'dau-hu-demo',
    side: ['canh-rong-bien-demo', 'nam-kho-tieu-demo'],
    tone: s.toneXanh,
  },
  'bep-pho-demo': {
    word: 'BẾP PHỐ',
    dish: 'ga-rim-demo',
    side: ['cha-trung-hap-demo', 'canh-bi-demo'],
    tone: s.tonePho,
  },
  'bep-ma-nau-demo': {
    word: 'MÁ NẤU',
    dish: 'thit-kho-trung-demo',
    side: ['rau-luoc-kho-quet-demo', 'suon-ram-man-demo'],
    tone: s.toneMaNau,
  },
  'bep-hue-demo': {
    word: 'XỨ HUẾ',
    dish: 'ca-loc-kho-to-hue-demo',
    side: ['canh-rau-tap-tang-demo', 'tom-rim-thit-demo'],
    tone: s.toneHue,
  },
};

const SLIDES = [
  {
    id: 'mam',
    word: 'MÂM NHÀ',
    tone: s.toneMam,
    kicker: `Cơm trưa văn phòng · ${products.filter((p) => p.isAvailable).length} món đang mở`,
    title: 'Trưa nay, ăn mâm nhà!',
    text: `Một mâm trưa, nhiều căn bếp nhà góp vị. Bấm mũi tên để ghé từng bếp trong ${kitchens.length} bếp minh họa.`,
    to: '/kham-pha',
    cta: 'Khám phá món hôm nay',
    img: heroTray,
    alt: 'Ảnh minh họa (Wikimedia Commons): mâm cơm gia đình Việt nhìn từ trên xuống: sườn rim, đậu sốt cà chua, su hào xào và canh rau',
    side: ['canh-rong-bien-demo', 'thit-kho-trung-demo'],
  },
  ...kitchens.map((k) => {
    const cfg = KITCHEN_SLIDES[k.id];
    const dish = byId(cfg.dish);
    return {
      id: k.id,
      word: cfg.word,
      tone: cfg.tone,
      kicker: `${k.cuisineStyle} · bếp minh họa`,
      title: k.name,
      text: k.summary,
      to: `/bep/${k.id}`,
      cta: `Ghé ${k.name}`,
      img: DISH_PHOTOS[dish.id].src,
      alt: `Ảnh minh họa loại món ${dish.name} (Wikimedia Commons)`,
      side: cfg.side,
    };
  }),
];

/** Homepage hero: the family tray first, then one kitchen per slide. Manual only (no autoplay), swipe on touch. */
export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const startX = useRef(null);
  const count = SLIDES.length;
  const go = (delta) => setIndex((i) => (i + delta + count) % count);
  const current = SLIDES[index];

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') go(1);
    if (event.key === 'ArrowLeft') go(-1);
  };
  const onPointerDown = (event) => {
    if (event.pointerType !== 'mouse') startX.current = event.clientX;
  };
  const onPointerUp = (event) => {
    if (startX.current == null) return;
    const dx = event.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1);
  };

  return (
    <section
      className={s.hero}
      data-tone={current.id === 'mam' ? 'light' : undefined}
      aria-roledescription="carousel"
      aria-labelledby="hero-heading"
      onKeyDown={onKeyDown}
    >
      <h1 id="hero-heading" className={s.visuallyHidden}>
        MÂM NHÀ: cơm trưa từ nhiều căn bếp nhà
      </h1>

      {/* Colour fields cross-fade; one per slide */}
      {SLIDES.map((slide, i) => (
        <div key={slide.id} className={`${s.field} ${slide.tone}`} data-on={i === index || undefined} aria-hidden="true" />
      ))}

      <div className={s.stage} onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
        {SLIDES.map((slide, i) => {
          // Circular offset, so wrapping from the last slide to the first still rolls in from the right.
          const offset = (i - index + count) % count;
          const state = offset === 0 ? 'on' : offset <= count / 2 ? 'after' : 'before';
          return (
            <div key={slide.id} className={s.plateSet} data-state={state} aria-hidden={i !== index}>
              {/* Two words pushed apart, one each side of the plate, so neither hides behind it */}
              <span className={s.word}>
                {slide.word.split(' ').map((part) => (
                  <span key={part}>{part}</span>
                ))}
              </span>
              {slide.side.map((id, n) => (
                <img key={id} className={n === 0 ? s.sideA : s.sideB} src={DISH_PHOTOS[id].src} alt="" loading="lazy" decoding="async" />
              ))}
              <img
                className={s.plate}
                src={slide.img}
                alt={i === index ? slide.alt : ''}
                width="900"
                height="900"
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchPriority={i === 0 ? 'high' : undefined}
                decoding="async"
              />
            </div>
          );
        })}
      </div>

      <div className={s.bar}>
        <div className={s.copy} key={current.id} aria-live="polite">
          <p className={s.kicker}>{current.kicker}</p>
          <h2 className={s.title}>{current.title}</h2>
          <p className={s.text}>{current.text}</p>
          <div className={s.actions}>
            <Link className={s.cta} to={current.to}>
              {current.cta}
              <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>

        <div className={s.nav}>
          <button type="button" className={s.navBtn} onClick={() => go(-1)} aria-label="Slide trước">
            <span className={s.flip}>
              <Icon name="arrow" size={20} />
            </span>
          </button>
          <span className={s.counter} aria-label={`Slide ${index + 1} trên ${count}`}>
            <b>{String(index + 1).padStart(2, '0')}</b> / {String(count).padStart(2, '0')}
          </span>
          <button type="button" className={s.navBtn} onClick={() => go(1)} aria-label="Slide tiếp theo">
            <Icon name="arrow" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
