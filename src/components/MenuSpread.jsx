import { Link } from 'react-router-dom';
import { getKitchen, getProductsForCategory, money } from '../data/demoData';
import { FoodIllustration } from './FoodIllustration';
import styles from '../styles/App.module.css';

function Plate({ product, className }) {
  const accent = getKitchen(product.kitchenId)?.accent;
  return (
    <Link to={`/mon/${product.id}`} className={className} tabIndex={-1} aria-hidden="true">
      <FoodIllustration accent={accent} motif={product.motif} label={product.imageAlt} ratio="1/1" compact />
    </Link>
  );
}

function AddBtn({ product, onAdd }) {
  if (!product.isAvailable) return <span className={styles.menuRowOff}>Tạm hết trong bản minh họa</span>;
  return (
    <button
      type="button"
      className={styles.menuRowAdd}
      onClick={() => onAdd(product)}
      aria-label={`Thêm ${product.name} vào mâm`}
    >
      Thêm vào mâm
    </button>
  );
}

/**
 * Printed menu spread in the gazette style:
 * - Left panel: dark forest green, featured dish prominently displayed
 * - Right panel: section title + big featured row (text left, plate right) + compact 2-col sub-grid
 */
export function MenuSpread({ categoryId, featuredId, title, subtitle, onAdd }) {
  const all = getProductsForCategory(categoryId);
  const feature = all.find((item) => item.id === featuredId) ?? all[0];
  if (!feature) return null;

  const rows = all.filter((item) => item.id !== feature.id);
  // Split rows: first → big row; rest → compact 2-col grid
  const bigRow = rows[0] ?? null;
  const smallRows = rows.slice(1);
  const headingId = `menu-${categoryId}-heading`;

  return (
    <section className={styles.menuSpread} aria-labelledby={headingId}>
      {/* Left: dark panel — featured dish */}
      <div className={styles.menuFeature}>
        <Plate product={feature} className={styles.menuFeatureArt} />
        <h3 className={styles.menuFeatureName}>{feature.name}</h3>
        <p className={styles.menuFeaturePrice}>{money(feature.priceVnd)}</p>
        <span className={styles.menuFeatureTag}>Bếp gợi ý</span>
        <p className={styles.menuFeatureNote}>
          Minh họa vector thay cho ảnh chụp · giá và mô tả chỉ dùng cho bản demo.
        </p>
      </div>

      {/* Right: newsprint panel — section title + item list */}
      <div className={styles.menuList}>
        <h2 id={headingId} className={styles.menuTitle}>{title}</h2>
        <p className={styles.menuTitleNote}>{subtitle}</p>

        <ul className={styles.menuRows}>
          {/* Big featured row: text left, large plate right */}
          {bigRow && (
            <li className={styles.menuRowBig}>
              <div>
                <Link className={styles.menuRowBigName} to={`/mon/${bigRow.id}`}>
                  {bigRow.name}
                </Link>
                <p className={styles.menuRowSub}>{bigRow.tags.join(' · ')}</p>
                <p className={styles.menuRowPrice}>{money(bigRow.priceVnd)}</p>
                <AddBtn product={bigRow} onAdd={onAdd} />
              </div>
              <Plate product={bigRow} className={styles.menuRowBigArt} />
            </li>
          )}

          {/* Compact 2-col sub-grid for remaining items */}
          {smallRows.length > 0 && (
            <li>
              <ul className={styles.menuRowsSmallGrid}>
                {smallRows.map((product) => (
                  <li key={product.id} className={styles.menuRowSmall}>
                    <Plate product={product} className={styles.menuRowSmallArt} />
                    <div>
                      <Link className={styles.menuRowSmallName} to={`/mon/${product.id}`}>
                        {product.name}
                      </Link>
                      <p className={styles.menuRowSub}>{product.tags.join(' · ')}</p>
                      <p className={styles.menuRowPrice}>{money(product.priceVnd)}</p>
                      <AddBtn product={product} onAdd={onAdd} />
                    </div>
                  </li>
                ))}
              </ul>
            </li>
          )}
        </ul>

        <Link className={styles.menuListMore} to={`/kham-pha?category=${categoryId}`}>
          Xem cả nhóm món này <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
