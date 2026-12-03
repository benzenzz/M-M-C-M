import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCategory, getKitchen, getProductsForKitchen } from '../data/demoData';
import { useAddFlow } from '../hooks/useAddFlow';
import { Breadcrumbs, DemoBadge, EmptyState } from '../components/DesignSystem';
import { DishCard } from '../components/CatalogCards';
import { FoodIllustration } from '../components/FoodIllustration';
import { NotFoundPage } from './NotFoundPage';
import styles from '../styles/App.module.css';

export function KitchenProfilePage() {
  const { kitchenId } = useParams();
  const kitchen = getKitchen(kitchenId);
  const { add, dialog } = useAddFlow();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const allKitchenDishes = useMemo(
    () => (kitchen ? getProductsForKitchen(kitchen.id) : []),
    [kitchen]
  );

  const kitchenCategories = useMemo(() => {
    const ids = new Set(allKitchenDishes.map((d) => d.categoryId));
    return [
      { id: 'all', label: `Tất cả (${allKitchenDishes.length})` },
      ...[...ids].map((id) => {
        const cat = getCategory(id);
        const count = allKitchenDishes.filter((d) => d.categoryId === id).length;
        return { id, label: `${cat?.label ?? id} (${count})` };
      }),
    ];
  }, [allKitchenDishes]);

  const visibleDishes = useMemo(
    () =>
      selectedCategory === 'all'
        ? allKitchenDishes
        : allKitchenDishes.filter((d) => d.categoryId === selectedCategory),
    [allKitchenDishes, selectedCategory]
  );

  if (!kitchen) return <NotFoundPage />;

  return (
    <section className={styles.page} aria-labelledby="kitchen-heading">
      <Breadcrumbs
        items={[
          { label: 'Trang chủ', to: '/' },
          { label: 'Các căn bếp', to: '/kham-pha?view=kitchens' },
          { label: kitchen.name },
        ]}
      />

      {/* Kitchen-level identity (strictly distinct from dish list) */}
      <div className={styles.kitchenHero}>
        <FoodIllustration
          accent={kitchen.accent}
          motif={kitchen.motif}
          label={kitchen.imageAlt}
          badgeText="Minh họa căn bếp"
        />

        <div className={styles.kitchenHeroInfo}>
          <h1 id="kitchen-heading">{kitchen.name}</h1>
          <p className={styles.kitchenStyleLarge}>{kitchen.cuisineStyle}</p>
          <div className={styles.pageMetaRow}>
            <DemoBadge />
          </div>
          <p className={styles.lead}>{kitchen.summary}</p>

          <div className={styles.kitchenStoryBox}>
            <h2>Câu chuyện gian bếp</h2>
            <p>{kitchen.story}</p>
          </div>

          <dl className={styles.kitchenFacts}>
            <div>
              <dt>Khu vực tham chiếu</dt>
              <dd>{kitchen.areaLabel}</dd>
            </div>
            <div>
              <dt>Số món minh họa</dt>
              <dd>{allKitchenDishes.length} món</dd>
            </div>
            <div>
              <dt>Quy tắc đặt món</dt>
              <dd>1 mâm / 1 căn bếp trong bản demo</dd>
            </div>
          </dl>

          <p className={styles.microcopy}>
            {kitchen.demoDisclosure}. Không hiển thị giờ mở cửa, đánh giá sao hay thông tin liên hệ thương mại chưa xác thực.
          </p>

          <div className={styles.kitchenBackRow}>
            <Link className={styles.secondaryButton} to="/kham-pha?view=kitchens">
              ← Quay lại danh sách căn bếp
            </Link>
          </div>
        </div>
      </div>

      {/* Dish-level section */}
      <section className={styles.section} aria-labelledby="kitchen-menu-heading">
        <div className={styles.sectionHeaderRow}>
          <div className={styles.sectionHeading}>
            <h2 id="kitchen-menu-heading">Các món từ {kitchen.name}</h2>
          </div>
        </div>

        {kitchenCategories.length > 2 && (
          <div className={styles.chips} role="group" aria-label={`Lọc thực đơn của ${kitchen.name}`}>
            {kitchenCategories.map((cat) => (
              <button
                type="button"
                key={cat.id}
                aria-pressed={selectedCategory === cat.id}
                className={selectedCategory === cat.id ? styles.activeChip : styles.chip}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {visibleDishes.length ? (
          <div className={styles.productGrid} style={{ marginTop: '20px' }}>
            {visibleDishes.map((product) => (
              <DishCard
                product={product}
                onAdd={add}
                hideKitchenLink
                key={product.id}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Chưa có món trong nhóm lọc này."
            description="Hãy chọn lại mục Tất cả để xem toàn bộ thực đơn minh họa của căn bếp."
            actionLabel="Xem tất cả món của bếp"
            onAction={() => setSelectedCategory('all')}
          />
        )}
      </section>

      {dialog}
    </section>
  );
}
