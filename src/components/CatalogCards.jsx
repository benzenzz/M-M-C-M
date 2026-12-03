import { Link } from 'react-router-dom';
import { getCategory, getKitchen, getProductsForKitchen, money } from '../data/demoData';
import { AvailabilityBadge, DemoBadge } from './DesignSystem';
import { FoodIllustration } from './FoodIllustration';
import styles from '../styles/App.module.css';

export function KitchenCard({ kitchen }) {
  const dishCount = getProductsForKitchen(kitchen.id).length;

  return (
    <article className={styles.kitchenCard}>
      <Link to={`/bep/${kitchen.id}`} className={styles.cardMediaLink} tabIndex={-1} aria-hidden="true">
        <FoodIllustration
          accent={kitchen.accent}
          motif={kitchen.motif}
          label={kitchen.imageAlt}
          badgeText="Minh họa bếp"
        />
      </Link>
      <div className={styles.cardBody}>
        <div className={styles.cardMetaRow}>
          <DemoBadge />
          <span className={styles.metaText}>{dishCount} món minh họa</span>
        </div>
        <Link to={`/bep/${kitchen.id}`} className={styles.cardTitleLink}>
          <h3>{kitchen.name}</h3>
        </Link>
        <p className={styles.kitchenStyle}>{kitchen.cuisineStyle}</p>
        <p className={styles.cardDesc}>{kitchen.summary}</p>
        <div className={styles.cardFooterRow}>
          <span className={styles.areaLabel}>{kitchen.areaLabel}</span>
          <Link className={styles.textLink} to={`/bep/${kitchen.id}`}>
            Ghé thăm gian bếp <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export function DishCard({ product, onAdd, hideKitchenLink = false }) {
  const kitchen = getKitchen(product.kitchenId);
  const category = getCategory(product.categoryId);

  return (
    <article className={`${styles.productCard} ${!product.isAvailable ? styles.productCardMuted : ''}`}>
      <Link to={`/mon/${product.id}`} className={styles.cardMediaLink}>
        <FoodIllustration
          accent={kitchen?.accent}
          motif={product.motif}
          label={product.imageAlt}
          badgeText={category?.label ?? 'Món minh họa'}
        />
      </Link>
      <div className={styles.cardBody}>
        <div className={styles.cardMetaRow}>
          <DemoBadge subtle />
          <AvailabilityBadge isAvailable={product.isAvailable} />
        </div>

        <Link to={`/mon/${product.id}`} className={styles.cardTitleLink}>
          <h3>{product.name}</h3>
        </Link>

        {!hideKitchenLink && kitchen && (
          <Link className={styles.kitchenByline} to={`/bep/${kitchen.id}`}>
            Từ {kitchen.name}
          </Link>
        )}

        <p className={styles.cardDesc}>{product.description}</p>

        <div className={styles.cardAction}>
          <div className={styles.priceWrap}>
            <strong>{money(product.priceVnd)}</strong>
            <small>Giá minh họa</small>
          </div>
          <button
            type="button"
            className={styles.smallButton}
            disabled={!product.isAvailable}
            onClick={() => onAdd(product)}
            aria-label={
              product.isAvailable
                ? `Thêm ${product.name} vào mâm`
                : `${product.name} hiện tạm hết`
            }
          >
            {product.isAvailable ? 'Thêm vào mâm' : 'Tạm hết'}
          </button>
        </div>
      </div>
    </article>
  );
}
