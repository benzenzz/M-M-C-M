import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCategory, getKitchen, getProductsForKitchen, money, weeklyCombos } from '../data/demoData';
import { useAddFlow } from '../hooks/useAddFlow';
import { Breadcrumbs, EmptyState } from '../components/DesignSystem';
import { DishCard } from '../components/CatalogCards';
import { DishStage } from '../components/DishVisual';
import { ComboCard } from '../components/ComboCard';
import { NotFoundPage } from './NotFoundPage';
import styles from '../styles/App.module.css';
import c from '../styles/Combo.module.css';

export function KitchenProfilePage() {
  const { kitchenId } = useParams();
  const kitchen = getKitchen(kitchenId);
  const combo = weeklyCombos.find((item) => item.kitchenId === kitchenId);
  const { add, choose, dialog } = useAddFlow();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const allKitchenDishes = useMemo(
    () => (kitchen ? getProductsForKitchen(kitchen.id) : []),
    [kitchen]
  );

  const kitchenCategories = useMemo(() => {
    const ids = new Set(allKitchenDishes.map((d) => d.categoryId));
    return [
      { id: 'all', label: 'Tất cả' },
      ...[...ids].map((id) => {
        const cat = getCategory(id);
        return { id, label: cat?.label ?? id };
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

  // From the kitchen's own dishes, so the range never disagrees with the menu below.
  const prices = allKitchenDishes.map((d) => d.priceVnd);
  const priceRange = `${money(Math.min(...prices))} – ${money(Math.max(...prices))}`;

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
        <DishStage
          product={allKitchenDishes.find((p) => p.isAvailable) ?? allKitchenDishes[0]}
          caption="Món tiêu biểu của bếp"
        />

        <div className={styles.kitchenHeroInfo}>
          <h1 id="kitchen-heading">{kitchen.name}</h1>
          <p className={styles.kitchenStyleLarge}>{kitchen.cuisineStyle}</p>
          <p className={styles.lead}>{kitchen.summary}</p>

          <dl className={styles.kitchenFacts}>
            <div>
              <dt>Địa chỉ</dt>
              <dd>{kitchen.areaLabel}</dd>
            </div>
            <div>
              <dt>Giờ mở cửa</dt>
              <dd>{kitchen.hours}</dd>
            </div>
            <div>
              <dt>Khoảng giá món lẻ</dt>
              <dd>{priceRange}</dd>
            </div>
            <div>
              <dt>Thời gian chuẩn bị</dt>
              <dd>{kitchen.prepTime}</dd>
            </div>
          </dl>
        </div>
      </div>

      {combo && (
        <section className={styles.section} aria-labelledby="kitchen-combo-heading">
          <div className={styles.sectionHeaderRow}>
            <div className={styles.sectionHeading}>
              <h2 id="kitchen-combo-heading">Combo tuần của {kitchen.name}</h2>
            </div>
          </div>
          <ComboCard
            combo={combo}
            className={c.kitchenCombo}
            onAdd={(item, note) => add(item, 1, note)}
            labelId="kitchen-combo-heading"
          />
        </section>
      )}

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
          <div className={styles.productGrid} style={{ marginTop: '1.25rem' }}>
            {visibleDishes.map((product) => (
              <DishCard
                product={product}
                onAdd={choose}
                hideKitchenLink
                key={product.id}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Chưa có món trong nhóm lọc này."
            description="Hãy chọn lại mục Tất cả để xem toàn bộ thực đơn của căn bếp."
            actionLabel="Xem tất cả món của bếp"
            onAction={() => setSelectedCategory('all')}
          />
        )}
      </section>

      {dialog}
    </section>
  );
}
