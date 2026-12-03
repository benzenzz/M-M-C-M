import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BRAND_STORY,
  HERO_DIRECTION,
  HOW_IT_WORKS_STEPS,
  TRUST_DISCLOSURES,
  categories,
  getProductsForCategory,
  kitchens,
  products,
} from '../data/demoData';
import { useAddFlow } from '../hooks/useAddFlow';
import { KitchenCard } from '../components/CatalogCards';
import { MenuSpread } from '../components/MenuSpread';
// Owner-supplied Vietnamese watercolour of a home-style mâm cơm (rice bowl, veg, braise, dipping sauce).
import heroPainting from '../assets/tranh-mam-com-watercolor.png';
import styles from '../styles/App.module.css';

export function HomePage() {
  const { add, dialog } = useAddFlow();
  const [quickQuery, setQuickQuery] = useState('');
  const navigate = useNavigate();

  // Approved headline, broken after the comma so it always sets in two lines.
  const [heroLineOne, heroLineTwo] = HERO_DIRECTION.headline.split(/(?<=,)\s/);
  const [heroLeadOne, heroLeadTwo] = HERO_DIRECTION.description.split(' - ');

  const featuredKitchens = kitchens.slice(0, 3);
  const handleQuickSearch = (event) => {
    event.preventDefault();
    const trimmed = quickQuery.trim();
    navigate(trimmed ? `/kham-pha?q=${encodeURIComponent(trimmed)}` : '/kham-pha');
  };

  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={styles.heroCopy}>
          <h1 id="hero-heading" className={styles.heroTitle}>
            <span className={styles.heroLine}>{heroLineOne}</span>
            <span className={styles.heroLine}>{heroLineTwo}</span>
          </h1>
          <div className={styles.heroActions}>
            <Link className={styles.heroButton} to="/kham-pha">
              {HERO_DIRECTION.primaryCta}
            </Link>
            <Link className={styles.heroLink} to="/kham-pha?view=kitchens">
              {HERO_DIRECTION.secondaryCta}
            </Link>
          </div>
          <div className={styles.heroFoot}>
            <p className={styles.heroLead}>
              <span className={styles.heroLeadLine}>{heroLeadOne} -{' '}</span>
              <span className={styles.heroLeadLine}>{heroLeadTwo}</span>
            </p>
          </div>
        </div>

        <figure className={styles.heroArt}>
          <div className={styles.heroArtFrame}>
            <img
              src={heroPainting}
              fetchPriority="high"
              alt="Tranh màu nước mâm cơm Việt Nam: bát cơm trắng bốc hơi, thịt kho, canh, đĩa rau xào và chén nước chấm bày quanh mâm sứ"
            />
          </div>
        </figure>
      </section>

      {/* Discovery entry strip */}
      <section className={styles.discoveryEntry} aria-label="Tìm nhanh thực đơn minh họa">
        <div className={styles.discoveryEntryInner}>
          <form className={styles.quickSearchForm} onSubmit={handleQuickSearch}>
            <label htmlFor="home-quick-search" className={styles.visuallyHidden}>
              Tìm món ăn hoặc tên căn bếp
            </label>
            <input
              id="home-quick-search"
              type="search"
              value={quickQuery}
              onChange={(event) => setQuickQuery(event.target.value)}
              placeholder="Tìm món kho, canh chua, đậu hũ hoặc tên căn bếp..."
            />
            <button type="submit" className={styles.primaryButton}>
              Tìm món
            </button>
          </form>

          <div className={styles.quickCategories} aria-label="Nhóm món nhanh">
            {categories
              .filter((cat) => cat.id !== 'all')
              .map((cat) => (
                <Link
                  key={cat.id}
                  to={`/kham-pha?category=${cat.id}`}
                  className={styles.quickCatPill}
                >
                  <span>{cat.label}</span>
                  <small>{getProductsForCategory(cat.id).length}</small>
                </Link>
              ))}
          </div>
        </div>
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

      {/* Category Discovery */}
      <section className={styles.section} aria-labelledby="category-discovery-heading">
        <div className={styles.sectionHeading}>
          <h2 id="category-discovery-heading">Mâm Kho, Mâm Chiên, Mâm Rau-Chay và Mâm Canh</h2>
          <p>
            Lọc nhanh theo nhóm món quen thuộc của bữa cơm Việt Nam; mọi danh mục đều có món minh họa sẵn sàng để trải nghiệm.
          </p>
        </div>

        <div className={styles.categoryGrid}>
          {categories
            .filter((cat) => cat.id !== 'all')
            .map((cat) => {
              const count = getProductsForCategory(cat.id).length;
              return (
                <Link
                  key={cat.id}
                  to={`/kham-pha?category=${cat.id}`}
                  className={styles.categoryCard}
                >
                  <div className={styles.categoryCardTop}>
                    <h3>{cat.label}</h3>
                    <span>{count} món</span>
                  </div>
                  <p>{cat.shortDesc}</p>
                  <span className={styles.textLink}>
                    Khám phá nhóm này <span aria-hidden="true">→</span>
                  </span>
                </Link>
              );
            })}
        </div>
      </section>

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
