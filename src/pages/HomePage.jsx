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
  money,
  products,
} from '../data/demoData';
import { useAddFlow } from '../hooks/useAddFlow';
import { DemoBadge } from '../components/DesignSystem';
import { DishCard, KitchenCard } from '../components/CatalogCards';
import { FoodIllustration } from '../components/FoodIllustration';
import styles from '../styles/App.module.css';

export function HomePage() {
  const { add, dialog } = useAddFlow();
  const [quickQuery, setQuickQuery] = useState('');
  const navigate = useNavigate();

  const featuredKitchens = kitchens.slice(0, 3);
  const featuredDishes = [
    products.find((p) => p.id === 'ca-kho-demo'),
    products.find((p) => p.id === 'dau-hu-demo'),
    products.find((p) => p.id === 'ga-rim-demo'),
    products.find((p) => p.id === 'thit-kho-trung-demo'),
    products.find((p) => p.id === 'canh-chua-demo'),
    products.find((p) => p.id === 'ca-loc-kho-to-hue-demo'),
  ].filter(Boolean);

  const handleQuickSearch = (event) => {
    event.preventDefault();
    const trimmed = quickQuery.trim();
    navigate(trimmed ? `/kham-pha?q=${encodeURIComponent(trimmed)}` : '/kham-pha');
  };

  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={styles.heroCopy}>
          <h1 id="hero-heading">{HERO_DIRECTION.headline}</h1>
          <p className={styles.heroLead}>{HERO_DIRECTION.description}</p>
          <div className={styles.heroMeta}>
            <DemoBadge />
            <span className={styles.microcopy}>Bản dựng thử nghiệm, không phát sinh đơn thật</span>
          </div>
          <div className={styles.heroActions}>
            <Link className={styles.primaryButton} to="/kham-pha">
              {HERO_DIRECTION.primaryCta}
            </Link>
            <Link className={styles.secondaryButton} to="/kham-pha?view=kitchens">
              {HERO_DIRECTION.secondaryCta}
            </Link>
          </div>
        </div>

        {/* Multi-kitchen showcase composition beside copy (never overlaid behind text) */}
        <div className={styles.heroVisual} aria-hidden="true">
          <div className={styles.heroTrayCard}>
            <div className={styles.heroTrayHeader}>
              <span>Chiếc Mâm Kết Nối</span>
              <span className={styles.heroTrayCount}>5 bếp mẫu · 16 món</span>
            </div>
            <div className={styles.heroTrayGrid}>
              <div className={styles.heroMiniCard}>
                <FoodIllustration
                  accent="terracotta"
                  motif="ca-kho"
                  label="Minh họa Cá kho tiêu"
                  compact
                />
                <div>
                  <small>Bếp Nắng</small>
                  <strong>Cá kho tiêu</strong>
                  <span>{money(54000)}</span>
                </div>
              </div>
              <div className={styles.heroMiniCard}>
                <FoodIllustration
                  accent="green"
                  motif="dau-hu"
                  label="Minh họa Đậu hũ sốt nấm"
                  compact
                />
                <div>
                  <small>Bếp Xanh</small>
                  <strong>Đậu hũ sốt nấm</strong>
                  <span>{money(48000)}</span>
                </div>
              </div>
              <div className={styles.heroMiniCard}>
                <FoodIllustration
                  accent="yellow"
                  motif="ga-rim"
                  label="Minh họa Gà rim gừng"
                  compact
                />
                <div>
                  <small>Bếp Phố</small>
                  <strong>Gà rim gừng</strong>
                  <span>{money(59000)}</span>
                </div>
              </div>
            </div>
            <p className={styles.heroTrayCaption}>
              Minh họa đồ họa nhiều căn bếp trên cùng một sàn · Chưa dùng ảnh chụp món thật
            </p>
          </div>
        </div>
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

      {/* Featured Dishes */}
      <section className={styles.section} aria-labelledby="featured-dishes-heading">
        <div className={styles.sectionHeaderRow}>
          <div className={styles.sectionHeading}>
            <h2 id="featured-dishes-heading">Dọn một mâm hợp vị bạn.</h2>
            <p>
              Chọn món chính, thêm rau và canh từ căn bếp bạn thích trong bộ thực đơn minh họa dưới đây.
            </p>
          </div>
          <Link className={styles.sectionActionLink} to="/kham-pha">
            Xem tất cả {products.length} món <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className={styles.productGrid}>
          {featuredDishes.map((product) => (
            <DishCard product={product} onAdd={add} key={product.id} />
          ))}
        </div>
      </section>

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
