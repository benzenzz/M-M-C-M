import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  getCategory,
  getKitchen,
  getProduct,
  getProductsForKitchen,
  money,
} from '../data/demoData';
import { DishOptions } from '../components/DishOptions';
import { useAddFlow } from '../hooks/useAddFlow';
import { AvailabilityBadge, Breadcrumbs } from '../components/DesignSystem';
import { DishCard, FavoriteButton } from '../components/CatalogCards';
import { DishStage } from '../components/DishVisual';
import { ProductReviews, RatingBadge } from '../components/ProductReviews';
import { NotFoundPage } from './NotFoundPage';
import styles from '../styles/App.module.css';

export function ProductDetailPage() {
  const { productId } = useParams();
  const product = getProduct(productId);
  const [justAdded, setJustAdded] = useState(false);
  const { add, choose, dialog } = useAddFlow();

  useEffect(() => {
    setJustAdded(false);
  }, [productId]);

  const kitchen = product ? getKitchen(product.kitchenId) : null;
  const category = product ? getCategory(product.categoryId) : null;

  const sameKitchenDishes = useMemo(() => {
    if (!product || !kitchen) return [];
    return getProductsForKitchen(kitchen.id).filter((item) => item.id !== product.id);
  }, [product, kitchen]);

  if (!product || product.days) return <NotFoundPage />;

  return (
    <section className={styles.page} aria-labelledby="product-heading">
      <Breadcrumbs
        items={[
          { label: 'Trang chủ', to: '/' },
          { label: 'Khám phá món', to: '/kham-pha' },
          { label: kitchen?.name ?? 'Căn bếp', to: kitchen ? `/bep/${kitchen.id}` : '/kham-pha' },
          { label: product.name },
        ]}
      />

      <div className={styles.detailLayout}>
        <div className={styles.detailMediaCol}>
          <DishStage product={product} />
          <div className={styles.detailTagRow}>
            {category && <span className={styles.tagChip}>{category.label}</span>}
            {product.tags.map((tag) => (
              <span className={styles.tagChip} key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.detailBuyBox}>
          <h1 id="product-heading">{product.name}</h1>

          <div className={styles.pageMetaRow}>
            <AvailabilityBadge isAvailable={product.isAvailable} />
            <RatingBadge productId={product.id} className={styles.detailRating} />
            <FavoriteButton product={product} withLabel />
          </div>

          {kitchen && (
            <div className={styles.kitchenAttributionCard}>
              <span>Món từ căn bếp</span>
              <Link to={`/bep/${kitchen.id}`}>
                <strong>{kitchen.name}</strong> ({kitchen.cuisineStyle}) →
              </Link>
            </div>
          )}

          <div className={styles.detailPriceBlock}>
            <p className={styles.detailPrice}>{money(product.priceVnd)}</p>
            <span>/ phần</span>
          </div>

          <p className={styles.lead}>{product.description}</p>


          {product.isAvailable ? (
            <DishOptions
              key={product.id}
              product={product}
              onSubmit={(quantity, note, addOns) => setJustAdded(add(product, quantity, note, addOns))}
            >
              {justAdded && (
                <Link className={styles.secondaryButton} to="/gio-hang">
                  Xem Mâm của tôi →
                </Link>
              )}
            </DishOptions>
          ) : (
            <div className={styles.unavailableBox} role="status">
              <strong>Món này hiện tạm hết.</strong>
              <p>
                Bạn có thể chọn các món khác từ {kitchen?.name ?? 'căn bếp này'} hoặc quay lại trang khám phá.
              </p>
              {kitchen && (
                <Link className={styles.secondaryButton} to={`/bep/${kitchen.id}`}>
                  Xem món khác từ {kitchen.name}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>

      <ProductReviews product={product} />

      {sameKitchenDishes.length > 0 && (
        <section className={styles.section} aria-labelledby="same-kitchen-heading">
          <div className={styles.sectionHeaderRow}>
            <div className={styles.sectionHeading}>
              <h2 id="same-kitchen-heading">Món khác từ {kitchen?.name}</h2>
            </div>
            {kitchen && (
              <Link className={styles.sectionActionLink} to={`/bep/${kitchen.id}`}>
                Xem toàn bộ bếp này →
              </Link>
            )}
          </div>
          <div className={styles.productGrid}>
            {sameKitchenDishes.map((item) => (
              <DishCard product={item} onAdd={choose} hideKitchenLink key={item.id} />
            ))}
          </div>
        </section>
      )}

      {dialog}
    </section>
  );
}
