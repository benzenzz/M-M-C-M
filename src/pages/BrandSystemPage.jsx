import { Link } from 'react-router-dom';
import { BrandMark } from '../components/BrandMark';
import { BrandDivider } from '../components/BrandArt';
import { DISH_PHOTOS } from '../components/DishVisual';
import { products } from '../data/demoData';
import trayPhoto from '../assets/food/hero-mam-com-tray.jpg';
import { Icon } from '../components/BrandIcons';
import { getKitchen, getProduct, getProductsForKitchen, money } from '../data/demoData';
import caKhoPhoto from '../assets/food/ca-kho-to.jpg';
import s from '../styles/BrandSystem.module.css';

const COLOURS = [
  { name: 'Brick Red', hex: '#C8452F', role: 'Màu thương hiệu duy nhất: nút chính, mảng màu poster, logo', share: '≈ 15%' },
  { name: 'Rice Cream', hex: '#FAF3E3', role: 'Nền trang', share: '≈ 55%' },
  { name: 'Porcelain', hex: '#FFFDF9', role: 'Bề mặt: thẻ, header, ô nhập', share: '≈ 15%' },
  { name: 'Deep Brown', hex: '#4A2E22', role: 'Chữ và nét mực hình vẽ', share: '≈ 10%' },
  { name: 'Turmeric', hex: '#F2B544', role: 'Điểm nhấn nhỏ: số lượng giỏ, focus, nhãn', share: '≤ 5%' },
  { name: 'Vegetable Green', hex: '#5E8C4A', role: 'Chỉ dùng trong hình vẽ rau và trạng thái “còn món”', share: 'trang trí' },
];

const TYPE = [
  { cls: s.tDisplay, spec: 'Space Grotesk 700 · 76/78 · −3% · IN HOA', text: 'Ăn ngon khỏi nghĩ, gom đủ vị nhà.' },
  { cls: s.tH1, spec: 'Space Grotesk 700 · 56/64 · −1.5%', text: 'Bữa ăn tiện lợi, MÂM NHÀ chẳng vơi.' },
  { cls: s.tH2, spec: 'Space Grotesk 600 · 40/46 · −1.5%', text: 'Chọn mâm theo vị hôm nay' },
  { cls: s.tH3, spec: 'Space Grotesk 600 · 22/28', text: 'Cá kho tiêu · Bếp Nắng' },
  { cls: s.tLead, spec: 'Be Vietnam Pro 400 · 19/30', text: 'Chọn bữa cơm quen thuộc từ những căn bếp riêng, món nào cũng ghi rõ bếp nấu.' },
  { cls: s.tBody, spec: 'Be Vietnam Pro 400 · 16/26', text: 'Phần cá kho tiêu thơm nhẹ dùng kèm cơm nóng. Ỷ, ữ, ộ, ẫ, ặ — đủ dấu tiếng Việt.' },
  { cls: s.tLabel, spec: 'Be Vietnam Pro 600 · 14/20', text: '4 món · từ 46.000đ' },
];

const UI_ICONS = ['search', 'account', 'cart', 'kitchen', 'favorite', 'delivery', 'menu', 'arrow'];
const CAT_ICONS = [
  ['kho', 'Mâm Kho'],
  ['chien', 'Mâm Chiên & Rim'],
  ['rau', 'Mâm Rau & Chay'],
  ['canh', 'Mâm Canh'],
];

export function BrandSystemPage() {
  const dish = getProduct('ca-kho');
  const kitchen = getKitchen('bep-nang');
  const kitchenDishes = getProductsForKitchen('bep-nang');

  return (
    <div className={s.page}>
      <header className={s.intro}>
        <p className={s.kicker}>Hệ nhận diện · bản kiểm tra hệ thống</p>
        <h1>MÂM NHÀ — một mâm, nhiều bếp</h1>
        <p>
          Trang nội bộ để kiểm tra logo, màu, chữ, hoa văn, biểu tượng và hình vẽ có cùng một ngôn ngữ hay
          không. Quy tắc đầy đủ: <code>docs/design/MAM_NHA_BRAND_GUIDELINES.md</code>.
        </p>
      </header>

      <section className={s.block} aria-labelledby="bs-logo">
        <h2 id="bs-logo"><span>01</span> Logo</h2>
        <div className={s.logoGrid}>
          <figure className={s.tile}><BrandMark /><figcaption>Ngang · màu</figcaption></figure>
          <figure className={`${s.tile} ${s.onRice}`}><BrandMark variant="compact" bg="#FAF3E3" /><figcaption>Gọn · trên nền gạo</figcaption></figure>
          <figure className={s.tile}><BrandMark variant="icon" size={96} /><figcaption>Biểu tượng</figcaption></figure>
          <figure className={s.tile}><BrandMark tone="mono" /><figcaption>Một màu</figcaption></figure>
          <figure className={`${s.tile} ${s.onBrown}`}><BrandMark tone="inverted" /><figcaption>Đảo · nền nâu</figcaption></figure>
          <figure className={`${s.tile} ${s.onBrick}`}><BrandMark tone="inverted" bg="#C8452F" /><figcaption>Đảo · nền gạch</figcaption></figure>
        </div>
      </section>

      <section className={s.block} aria-labelledby="bs-colour">
        <h2 id="bs-colour"><span>02</span> Màu và vai trò</h2>
        <ul className={s.swatches}>
          {COLOURS.map((c) => (
            <li key={c.hex}>
              <span className={s.chip} style={{ backgroundColor: c.hex }} />
              <b>{c.name}</b>
              <code>{c.hex}</code>
              <span>{c.role}</span>
              <small>{c.share}</small>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.block} aria-labelledby="bs-type">
        <h2 id="bs-type"><span>03</span> Chữ</h2>
        <dl className={s.typeList}>
          {TYPE.map((t) => (
            <div key={t.spec}>
              <dt>{t.spec}</dt>
              <dd className={t.cls}>{t.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={s.block} aria-labelledby="bs-pattern">
        <h2 id="bs-pattern"><span>04</span> Hoa văn</h2>
        <div className={s.patternGrid}>
          <figure><div className={`${s.swatch} ${s.pTile}`} /><figcaption>Gạch mâm · hoa văn chính</figcaption></figure>
          <figure><div className={`${s.swatch} ${s.pTileBrick}`} /><figcaption>Gạch mâm trên mảng gạch</figcaption></figure>
          <figure><div className={`${s.swatch} ${s.pMotif}`} /><figcaption>Gạch mâm ×3 · nền section</figcaption></figure>
          <figure><div className={`${s.swatch} ${s.pGrain}`} /><figcaption>Hạt gạo · hoa văn nhỏ</figcaption></figure>
          <figure className={s.wide}><div className={s.pBorder} /><figcaption>Viền bát · đường viền</figcaption></figure>
          <figure className={s.wide}><BrandDivider /><figcaption>Đường phân cách biên tập</figcaption></figure>
        </div>
      </section>

      <section className={s.block} aria-labelledby="bs-icons">
        <h2 id="bs-icons"><span>05</span> Biểu tượng</h2>
        <ul className={s.icons}>
          {UI_ICONS.map((name) => (
            <li key={name}><Icon name={name} size={28} /><span>{name}</span></li>
          ))}
          {CAT_ICONS.map(([name, label]) => (
            <li key={name} className={s.catIcon}><Icon name={name} size={28} /><span>{label}</span></li>
          ))}
        </ul>
      </section>

      <section className={s.block} aria-labelledby="bs-food">
        <h2 id="bs-food"><span>06</span> Ảnh món</h2>
        <ul className={s.foodGrid}>
          {products.filter((p) => DISH_PHOTOS[p.id]).map((p) => (
            <li key={p.id}>
              <img src={DISH_PHOTOS[p.id].src} alt="" loading="lazy" />
              <span>
                {p.name}
                {DISH_PHOTOS[p.id].credit && ` · ${DISH_PHOTOS[p.id].credit}`}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.block} aria-labelledby="bs-apply">
        <h2 id="bs-apply"><span>07</span> Ứng dụng</h2>
        <div className={s.applyGrid}>
          <article className={s.poster} aria-label="Poster: Trưa nay ăn gì?">
            <span className={s.posterPill}>Gom đủ vị nhà</span>
            <p className={s.posterTitle}>
              <span>Trưa nay</span>
              <span>ăn gì?</span>
            </p>
            <img src={trayPhoto} alt="" className={s.posterArt} />
            <div className={s.posterFoot}>
              <BrandMark variant="compact" tone="inverted" bg="#C8452F" size={36} />
              <span>Bữa ăn tiện lợi, MÂM NHÀ chẳng vơi.</span>
            </div>
          </article>

          <div className={s.cardStack}>
            <article className={s.product}>
              <img src={caKhoPhoto} alt="Cá kho tộ trong nồi đất (ảnh: Charles Haynes, CC BY-SA 2.0)" width="560" height="420" />
              <div className={s.productBody}>
                <p className={s.productKitchen}><Icon name="kitchen" size={18} /> {kitchen.name}</p>
                <h3>{dish.name}</h3>
                <p className={s.productMeta}>{dish.tags.join(' · ')}</p>
                <div className={s.productRow}>
                  <b>{money(dish.priceVnd)}</b>
                  <Link to={`/mon/${dish.id}`} className={s.productCta}>Xem món <Icon name="arrow" size={18} /></Link>
                </div>
                <p className={s.productMeta}>Ảnh: Charles Haynes, CC BY-SA 2.0, Wikimedia Commons</p>
              </div>
            </article>

            <article className={s.kitchen}>
              <div className={s.kitchenBand}>
                <span className={s.monogram} aria-hidden="true">BN</span>
              </div>
              <div className={s.kitchenBody}>
                <h3>{kitchen.name}</h3>
                <p className={s.productMeta}>{kitchen.cuisineStyle} · {kitchen.areaLabel}</p>
                <ul>
                  {kitchenDishes.slice(0, 3).map((p) => <li key={p.id}>{p.name}</li>)}
                </ul>
                <Link to={`/bep/${kitchen.id}`} className={s.kitchenLink}>Xem bếp <Icon name="arrow" size={18} /></Link>
              </div>
            </article>
          </div>
        </div>
        <div className={s.dividerDemo}><BrandDivider /></div>
      </section>
    </div>
  );
}
