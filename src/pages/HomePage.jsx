import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BRAND_STORY,
  HOW_IT_WORKS_STEPS,
  TRUST_DISCLOSURES,
  categories,
  getProductsForCategory,
  kitchens,
} from '../data/demoData';
import { useAddFlow } from '../hooks/useAddFlow';
import { KitchenCard } from '../components/CatalogCards';
import { MenuSpread } from '../components/MenuSpread';
// Food photos: Wikimedia Commons, licences in docs/design/FOOD_IMAGE_ASSET_MANIFEST.md.
import heroTray from '../assets/food/hero-mam-com-tray.jpg';
import caKhoTo from '../assets/food/ca-kho-to.jpg';
import thitKhoTrung from '../assets/food/thit-kho-trung.jpg';
import tomRimThit from '../assets/food/tom-rim-thit.jpg';
import rauMuongXaoToi from '../assets/food/rau-muong-xao-toi.jpg';
import canhRongBien from '../assets/food/canh-rong-bien.jpg';
import styles from '../styles/App.module.css';
import hero from '../styles/HomeTop.module.css';

const CATEGORY_ART = [
  { id: 'mon-kho', tone: 'brick', image: thitKhoTrung, alt: 'Thịt kho trứng trong bát sứ, nước kho màu cánh gián' },
  { id: 'mon-chien', tone: 'turmeric', image: tomRimThit, alt: 'Tôm rim thịt ba rọi trong nồi, tôm đỏ au' },
  { id: 'mon-rau', tone: 'green', image: rauMuongXaoToi, alt: 'Đĩa rau muống xào tỏi xanh mướt' },
  { id: 'mon-canh', tone: 'brown', image: canhRongBien, alt: 'Bát canh rong biển đậu hũ non rắc rau mùi' },
];

export function HomePage() {
  const { add, dialog } = useAddFlow();
  const [quickQuery, setQuickQuery] = useState('');
  const navigate = useNavigate();

  const featuredKitchens = kitchens.slice(0, 3);
  const handleQuickSearch = (event) => {
    event.preventDefault();
    const trimmed = quickQuery.trim();
    navigate(trimmed ? `/kham-pha?q=${encodeURIComponent(trimmed)}` : '/kham-pha');
  };

  return (
    <>
      <section className={hero.hero} aria-labelledby="hero-heading">
        <div className={hero.inner}>
          <div className={hero.copy}>
            <p className={hero.eyebrow}>Sàn cơm nhà cho dân văn phòng</p>
            <h1 id="hero-heading" className={hero.title}>
              Trưa nay, <span className={hero.titleAccent}>muốn ăn mâm gì?</span>
            </h1>
            <p className={hero.lead}>
              Nhiều bếp góp vị, một Mâm kết nối. Cơm nhà từ nhiều căn bếp, món nào cũng ghi rõ
              bếp nấu.
            </p>

            <form className={hero.search} role="search" onSubmit={handleQuickSearch}>
              <label htmlFor="home-quick-search" className={hero.visuallyHidden}>
                Tìm món ăn hoặc tên căn bếp
              </label>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16l4.5 4.5" />
              </svg>
              <input
                id="home-quick-search"
                type="search"
                value={quickQuery}
                onChange={(event) => setQuickQuery(event.target.value)}
                placeholder="Cá kho, canh chua…"
              />
              <button type="submit" className={hero.searchSubmit}>
                Tìm món
              </button>
            </form>

            <div className={hero.actions}>
              <Link className={hero.primary} to="/kham-pha">
                Khám phá món hôm nay <span aria-hidden="true">→</span>
              </Link>
              <Link className={hero.secondary} to="/kham-pha?view=kitchens">
                Xem {kitchens.length} căn bếp
              </Link>
            </div>

            <div className={hero.roster}>
              <p>{kitchens.length} căn bếp đang góp vị</p>
              <ul>
                {kitchens.map((kitchen) => (
                  <li key={kitchen.id}>
                    <Link to={`/bep/${kitchen.id}`}>{kitchen.name}</Link>
                  </li>
                ))}
              </ul>
              <small>Dữ liệu minh họa · không có đơn hàng thật</small>
            </div>
          </div>

          <figure className={hero.art}>
            <div className={hero.tile} aria-hidden="true" />
            <svg className={hero.seal} viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="seal-ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
              </defs>
              <circle cx="60" cy="60" r="58" fill="#C8452F" />
              <circle cx="60" cy="60" r="31" fill="none" stroke="#FFFDF9" strokeWidth="1.5" strokeDasharray="2 3" />
              <text fill="#FFFDF9" fontSize="9.6" fontWeight="700" letterSpacing="0.9">
                <textPath href="#seal-ring">NHIỀU BẾP GÓP VỊ · MỘT MÂM KẾT NỐI ·</textPath>
              </text>
              <path d="M44 62h32a16 16 0 0 1-32 0z" fill="#FFFDF9" />
              <path d="M52 76h16" stroke="#FFFDF9" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M60 56c-3.5-2.4-3.5-5 0-7.4s3.5-5 0-7.4" stroke="#F2B544" strokeWidth="2.8" fill="none" strokeLinecap="round" />
            </svg>
            <div className={hero.tray}>
              <img
                src={heroTray}
                width="1040"
                height="1040"
                fetchPriority="high"
                alt="Nhìn từ trên xuống một mâm cơm gia đình Việt: sườn rim, đậu phụ sốt cà chua, su hào xào, canh rau và chén nước mắm trên mâm nhôm"
              />
            </div>
            <Link className={hero.dish} to="/mon/ca-kho-demo">
              <img
                src={caKhoTo}
                width="560"
                height="560"
                loading="lazy"
                alt="Cá kho trong nồi đất, nước kho sánh màu cánh gián"
              />
              <span className={hero.dishTag}>
                <b>Cá kho tiêu</b>
                <span>Bếp Nắng · 54.000đ</span>
              </span>
            </Link>
            <svg className={hero.chopsticks} viewBox="0 0 220 60" aria-hidden="true">
              <path d="M6 40L214 8M10 52L216 22" stroke="#4A2E22" strokeWidth="5" strokeLinecap="round" />
              <path d="M160 16.5L214 8M163 29.5L216 22" stroke="#C8452F" strokeWidth="5" strokeLinecap="round" />
            </svg>
            <figcaption className={hero.credit}>
              Ảnh: Hoangkid (mâm cơm, CC BY-SA 4.0), Charles Haynes (cá kho, CC BY-SA 2.0) · Wikimedia Commons
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={hero.categories} aria-labelledby="category-nav-heading">
        <div className={hero.catHead}>
          <p className={hero.eyebrow}>Thực đơn theo mâm</p>
          <h2 id="category-nav-heading">Chọn mâm theo vị hôm nay</h2>
        </div>
        <ul className={hero.catGrid}>
          {CATEGORY_ART.map((art, index) => {
            const cat = categories.find((item) => item.id === art.id);
            const dishes = getProductsForCategory(art.id);
            const fromPrice = Math.min(...dishes.filter((d) => d.isAvailable).map((d) => d.priceVnd));
            return (
              <li key={art.id}>
                <Link className={hero.catCard} data-tone={art.tone} to={`/kham-pha?category=${art.id}`}>
                  <span className={hero.plate}>
                    <img src={art.image} width="560" height="560" loading="lazy" alt={art.alt} />
                  </span>
                  <span className={hero.catText}>
                    <b>{cat.label}</b>
                    <span>{cat.shortDesc}</span>
                    <small>
                      {dishes.length} món · từ {fromPrice.toLocaleString('vi-VN')}đ
                      <span aria-hidden="true"> →</span>
                    </small>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Featured Kitchens */}
      <section className={styles.section} aria-labelledby="featured-kitchens-heading">
        <div className={styles.sectionHeaderRow}>
          <div className={styles.sectionHeading}>
            <h2 id="featured-kitchens-heading">Mỗi căn bếp, một vị nhà.</h2>
            <p>
              MÂM NHÀ không phải một quán ăn đơn lẻ. Mỗi món ăn luôn gắn rõ căn bếp đã nấu nên nó để bạn dễ chọn đúng khẩu vị.
            </p>
          </div>
          <Link className={styles.sectionActionLink} to="/kham-pha?view=kitchens">
            Xem cả {kitchens.length} căn bếp <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className={styles.kitchenGrid}>
          {featuredKitchens.map((kitchen) => (
            <KitchenCard kitchen={kitchen} key={kitchen.id} />
          ))}
        </div>
      </section>

      {/* Menu spread — printed menu page */}
      <MenuSpread
        categoryId="mon-rau"
        featuredId="rau-luoc-kho-quet-demo"
        title="Món rau"
        subtitle="Mâm Rau & Chay · thực đơn minh họa"
        onAdd={add}
      />

      {/* Menu spread — MÓN CANH */}
      <MenuSpread
        categoryId="mon-canh"
        featuredId="canh-chua-demo"
        title="Món canh"
        subtitle="Mâm Canh · thực đơn minh họa"
        onAdd={add}
      />

      {/* Brand Storytelling */}
      <section className={styles.storySection} aria-labelledby="brand-story-heading">
        <div className={styles.storyCard}>
          <div className={styles.storyContent}>
            <h2 id="brand-story-heading">{BRAND_STORY.headline}</h2>
            <p>{BRAND_STORY.body}</p>
          </div>
          <div className={styles.storyCompare}>
            <div className={styles.compareBox}>
              <h3>Sàn nhiều bếp kết nối</h3>
              <p>
                Tập hợp nhiều căn bếp cơm nhà độc lập để bạn so sánh khẩu vị và đổi món mỗi ngày trên một giao diện thống nhất.
              </p>
            </div>
            <div className={styles.compareBox}>
              <h3>Mỗi mâm thuộc một bếp</h3>
              <p>
                Giỏ hàng giữ rạch ròi món từ một căn bếp duy nhất trong mỗi lượt đặt thử, giúp minh bạch nguồn món và dễ kiểm tra đơn.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How MÂM NHÀ works */}
      <section className={styles.section} aria-labelledby="how-it-works-heading">
        <div className={styles.sectionHeading}>
          <h2 id="how-it-works-heading">Cách MÂM NHÀ hoạt động</h2>
        </div>

        <div className={styles.stepsGrid}>
          {HOW_IT_WORKS_STEPS.map((item) => (
            <article className={styles.stepCard} key={item.step}>
              <span className={styles.stepNumber}>{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Trust & Transparency */}
      <section className={styles.section} aria-labelledby="trust-heading">
        <div className={styles.trustPanel}>
          <div className={styles.sectionHeading}>
            <h2 id="trust-heading">Những điều được minh họa và ranh giới của bản demo</h2>
            <p>Mọi dữ liệu mẫu đều công khai ranh giới để đội ngũ rà soát rõ ràng.</p>
          </div>

          <div className={styles.trustGrid}>
            {TRUST_DISCLOSURES.map((item) => (
              <article className={styles.trustItem} key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {dialog}
    </>
  );
}
