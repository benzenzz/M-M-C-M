import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BRAND_STORY,
  COMBO_DEFAULT_DAYS,
  categories,
  getKitchen,
  getProductsForCategory,
  kitchens,
  money,
  products,
  weeklyCombos,
} from '../data/demoData';
import { useAddFlow } from '../hooks/useAddFlow';
import { useReveal } from '../hooks/useReveal';
import { FavoriteButton, KitchenCard } from '../components/CatalogCards';
import { getRating, RatingBadge } from '../components/ProductReviews';
import { DISH_PHOTOS, DishVisual } from '../components/DishVisual';
import { Icon } from '../components/BrandIcons';
import { HomeHero } from '../components/HomeHero';
import { FoodArt } from '../components/BrandArt';
// Photos: team folder 04-WEBSITE-MATERIALS + Wikimedia Commons; sources in docs/design/ASSET_MANIFEST.md.
import aboutPhoto from '../assets/food/thit-kho-trung.jpg';
import aboutSide from '../assets/food/ca-kho-to.jpg';
import bandPhoto from '../assets/kv-mam-nha-chieu.jpg';
import h from '../styles/Home.module.css';

const FEATURES = [
  {
    icon: 'kitchen',
    title: 'Biết rõ bếp nấu',
    text: 'Món nào cũng ghi tên bếp đã nấu.',
  },
  {
    icon: 'cart',
    title: 'Một mâm, một bếp',
    text: 'Mỗi mâm chỉ gồm món của một bếp.',
  },
  {
    icon: 'canh',
    title: 'Chọn theo vị mâm',
    text: 'Kho, chiên, rau hay canh, đủ một bữa trưa.',
  },
];

// Edge decor: a few big, faint line drawings peeking in from the page edges (top as % of the page below the hero).
const EDGE_DECOR = [
  { dish: 'rau-luoc', side: 'left', top: '2%', turn: '-12deg' },
  { dish: 'ga-chien', side: 'right', top: '50%', turn: '14deg' },
  { dish: 'dau-hu', side: 'right', top: '64%', turn: '-8deg' },
  { dish: 'cha-trung', side: 'left', top: '80%', turn: '-16deg' },
];

const MENU_TABS = categories.filter((c) => c.id !== 'all');

export function HomePage() {
  const { choose, dialog } = useAddFlow();
  const [tab, setTab] = useState('all');
  const [storyIndex, setStoryIndex] = useState(0);
  useReveal([tab]);

  // Open dishes first, then the best rated
  const menu = getProductsForCategory(tab)
    .slice()
    .sort(
      (a, b) =>
        Number(b.isAvailable) - Number(a.isAvailable) || getRating(b.id).average - getRating(a.id).average
    )
    .slice(0, 4);
  const story = kitchens[storyIndex];
  const stepStory = (delta) => setStoryIndex((i) => (i + delta + kitchens.length) % kitchens.length);

  return (
    <>
      <HomeHero />

      <div className={h.decorWrap}>
        {EDGE_DECOR.map((d) => (
          <FoodArt
            key={d.dish}
            dish={d.dish}
            className={d.side === 'left' ? h.decorLeft : h.decorRight}
            style={{ top: d.top, '--turn': d.turn }}
          />
        ))}

        {/* About */}
        <section className={h.section} aria-labelledby="about-heading">
          <div className={h.about}>
            <div className={h.aboutArt} aria-hidden="true">
              <div className={h.blobSoft} />
              <img className={h.aboutMain} src={aboutPhoto} alt="" loading="lazy" width="560" height="560" />
              <img className={h.aboutSide} src={aboutSide} alt="" loading="lazy" width="200" height="200" />
            </div>
            <div className={h.aboutCopy} data-reveal>
              <p className={h.pill}>Về MÂM NHÀ</p>
              <h2 id="about-heading" className={h.h2Left}>
                {BRAND_STORY.bigIdea}
              </h2>
              <p className={h.body}>{BRAND_STORY.body}</p>
              <h3 className={h.meaningsTitle}>Ý nghĩa của MÂM</h3>
              <ul className={h.meanings}>
                {BRAND_STORY.meanings.map((m) => (
                  <li key={m.title} tabIndex={0}>
                    <strong>{m.title}</strong>
                    <p>{m.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Why */}
        <section className={h.section} aria-labelledby="why-heading">
          <header className={h.head} data-reveal>
                        <h2 id="why-heading" className={h.h2}>
              Vì sao chọn MÂM NHÀ?
            </h2>
          </header>
          <ul className={h.features}>
            {FEATURES.map((f, i) => (
              <li key={f.title} className={h.feature} data-reveal style={{ '--d': `${i * 90}ms` }}>
                <span className={h.featureIcon}>
                  <Icon name={f.icon} size={30} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Menu: dishes hung like old paintings on a plaster wall */}
        {/* Full-bleed photo band: copy sits on the empty tablecloth side, the scrim fades toward the tray */}
        <section className={h.band} aria-labelledby="band-heading">
          <img className={h.bandPhoto} src={bandPhoto} alt="Mâm cơm nhà trên chiếu: cơm, tôm xào, sườn kho, canh rau, rau muống xào" loading="lazy" decoding="async" width="736" height="920" />
          <div className={h.bandCopy} data-reveal>
            <h2 id="band-heading" className={h.bandTitle}>
              Mang mâm cơm nhà đến bàn làm việc.
            </h2>
          </div>
        </section>

        <section className={h.wall} aria-labelledby="menu-heading">
          <div className={h.inner}>
            <header className={h.head} data-reveal>
              <p className={h.pill}>Thực đơn</p>
              <h2 id="menu-heading" className={h.h2}>
                Món ngon hôm nay từ nhiều bếp
              </h2>
            </header>
            <div className={h.tabs} role="group" aria-label="Lọc món theo mâm">
              {[{ id: 'all', label: 'Tất cả' }, ...MENU_TABS].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={tab === c.id ? h.tabActive : h.tab}
                  aria-pressed={tab === c.id}
                  onClick={() => setTab(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <ul className={h.gallery} aria-live="polite">
              {menu.map((product, i) => (
                <li key={product.id} data-reveal style={{ '--d': `${i * 80}ms` }}>
                  <FramedDish product={product} onAdd={choose} />
                </li>
              ))}
            </ul>
            <div className={h.center}>
              <Link className={h.outline} to={tab === 'all' ? '/kham-pha' : `/kham-pha?category=${tab}`}>
                Khám phá món hôm nay <Icon name="arrow" size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Kitchens */}
        <section className={h.section} aria-labelledby="kitchens-heading">
          <header className={h.head} data-reveal>
            <p className={h.pill}>Các căn bếp</p>
            <h2 id="kitchens-heading" className={h.h2}>
              Mỗi căn bếp, một vị nhà
            </h2>
          </header>
          <ul className={h.kitchenGrid}>
            {kitchens.slice(0, 3).map((kitchen, i) => (
              <li key={kitchen.id} data-reveal style={{ '--d': `${i * 90}ms` }}>
                <KitchenCard kitchen={kitchen} />
              </li>
            ))}
          </ul>
          <div className={h.center}>
            <Link className={h.outline} to="/kham-pha?view=kitchens">
              Xem các căn bếp <Icon name="arrow" size={18} />
            </Link>
          </div>
        </section>

        {/* Weekly combo: order once, lunch Mon–Sat */}
        <section className={h.sectionTint} aria-labelledby="combo-heading">
          <div className={h.inner}>
            <header className={h.head} data-reveal>
              <p className={h.pill}>Combo tuần</p>
              <h2 id="combo-heading" className={h.h2}>
                Chọn một lần, an tâm cả tuần
              </h2>
              <p className={h.lead}>
                Tự chọn ngày từ Thứ 2 – Thứ 7, rẻ hơn 10% so với đặt lẻ.
              </p>
            </header>
            <ul className={h.kitchenGrid}>
              {weeklyCombos.slice(0, 3).map((combo, i) => (
                <li key={combo.id} data-reveal style={{ '--d': `${i * 90}ms` }}>
                  <ComboCard combo={combo} />
                </li>
              ))}
            </ul>
            <div className={h.center}>
              <Link className={h.primaryDark} to="/combo-tuan">
                Xem các combo tuần
                <span className={h.primaryIcon}>
                  <Icon name="arrow" size={18} />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Kitchen voices (replaces the ref's testimonial; no invented customers) */}
        <section className={h.section} aria-labelledby="voice-heading">
          <header className={h.head} data-reveal>
            <p className={h.pill}>Lời của bếp</p>
            <h2 id="voice-heading" className={h.h2}>
              Chuyện từ những gian bếp
            </h2>
          </header>
          <div className={h.voice}>
            <div className={h.voiceArt} aria-hidden="true">
              <div className={h.blob} />
              <DishVisual product={{ photo: story.image }} size="lg" />
            </div>
            <figure className={h.voiceCopy} aria-live="polite">
              <svg className={h.quoteMark} width="48" height="36" viewBox="0 0 48 36" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M0 36V22C0 9 7 2 19 0l2 6c-7 2-10 6-10 12h9v18zm27 0V22C27 9 34 2 46 0l2 6c-7 2-10 6-10 12h9v18z"
                />
              </svg>
              <blockquote>
                <p>{story.summary}</p>
              </blockquote>
              <figcaption>
                <b>{story.name}</b>
                <span>
                  {story.cuisineStyle}
                </span>
              </figcaption>
              <div className={h.voiceNav}>
                <button type="button" className={h.roundBtn} onClick={() => stepStory(-1)} aria-label="Câu chuyện trước">
                  <span className={h.flip}>
                    <Icon name="arrow" size={20} />
                  </span>
                </button>
                <span className={h.counter}>
                  {storyIndex + 1} / {kitchens.length}
                </span>
                <button type="button" className={h.roundBtnOn} onClick={() => stepStory(1)} aria-label="Câu chuyện tiếp theo">
                  <Icon name="arrow" size={20} />
                </button>
              </div>
            </figure>
          </div>
        </section>

        {/* Closing call to action (replaces the ref's email offer; collects nothing) */}
        <section className={h.section} aria-labelledby="cta-heading">
          <div className={h.cta} data-reveal>
            <div>
              <h2 id="cta-heading">Trưa nay, ăn cơm nhà!</h2>
            </div>
            <Link className={h.primaryDark} to="/kham-pha">
              Khám phá món hôm nay
              <span className={h.primaryIcon}>
                <Icon name="arrow" size={18} />
              </span>
            </Link>
          </div>
        </section>
      </div>

      {dialog}
    </>
  );
}

/** A weekly combo: kitchen, Monday's dishes as a taste of the week, price against ordering day by day. */
function ComboCard({ combo }) {
  const kitchen = getKitchen(combo.kitchenId);
  return (
    <article className={h.combo}>
      <DishVisual product={combo} />
      <h3>{kitchen?.name}</h3>
      <p className={h.comboWeek}>{COMBO_DEFAULT_DAYS.length} bữa trưa · Thứ 2 – Thứ 7</p>
      <p className={h.comboPrice}>
        <strong>{money(combo.priceVnd)}</strong>
        <s aria-label={`Giá đặt lẻ ${money(combo.fullPriceVnd)}`}>{money(combo.fullPriceVnd)}</s>
      </p>
    </article>
  );
}

/** One dish as a framed painting with a museum label under it. */
function FramedDish({ product, onAdd }) {
  const kitchen = getKitchen(product.kitchenId);
  return (
    <article className={h.artwork}>
      <Link to={`/mon/${product.id}`} className={h.frame} tabIndex={-1} aria-hidden="true">
        <span className={h.mat}>
          <img src={product.photo || DISH_PHOTOS[product.id]?.src} alt="" loading="lazy" decoding="async" />
        </span>
      </Link>
      <div className={h.plaque}>
        <h3>
          <Link to={`/mon/${product.id}`}>{product.name}</Link>
        </h3>
        <p>
          {kitchen?.name} · <b>{money(product.priceVnd)}</b>
        </p>
        <RatingBadge productId={product.id} className={h.plaqueRating} />
        <FavoriteButton product={product} className={h.plaqueFav} />
        <button
          type="button"
          className={h.plaqueBtn}
          disabled={!product.isAvailable}
          onClick={() => onAdd(product)}
          aria-label={product.isAvailable ? `Thêm ${product.name} vào mâm` : `${product.name} hiện tạm hết`}
        >
          {product.isAvailable ? 'Thêm vào mâm' : 'Tạm hết'}
        </button>
      </div>
    </article>
  );
}
