import { Link } from 'react-router-dom';
import { getCategory, getKitchen, getProductsForKitchen, money } from '../data/demoData';
import { DISH_PHOTOS, DishVisual } from './DishVisual';
import s from '../styles/Cards.module.css';

export function KitchenCard({ kitchen, poster = false }) {
  const dishes = getProductsForKitchen(kitchen.id);
  const signature = dishes.find((d) => d.isAvailable) ?? dishes[0];

  if (poster) {
    const photo = signature && DISH_PHOTOS[signature.id];
    return (
      <article className={s.poster}>
        <h3 className={s.posterTitle}>
          <Link to={`/bep/${kitchen.id}`}>{kitchen.name}</Link>
        </h3>
        <p className={s.sub}>{kitchen.cuisineStyle}</p>
        <span className={s.posterArt} aria-hidden="true">
          {photo && <img src={photo.src} alt="" loading="lazy" decoding="async" />}
        </span>
        <p className={s.desc}>{kitchen.summary}</p>
        <div className={s.posterFoot}>
          <span className={s.posterMeta}>
            <span>{kitchen.areaLabel}</span>
            <strong className={s.price}>{dishes.length} món</strong>
          </span>
          <Link className={s.visit} to={`/bep/${kitchen.id}`} aria-label={`Ghé ${kitchen.name}`}>
            Ghé bếp <span aria-hidden="true">→</span>
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className={s.card}>
      <Link to={`/bep/${kitchen.id}`} className={s.media} tabIndex={-1} aria-hidden="true">
        <DishVisual product={signature} />
      </Link>
      <h3 className={s.title}>
        <Link to={`/bep/${kitchen.id}`}>{kitchen.name}</Link>
      </h3>
      <p className={s.sub}>{kitchen.cuisineStyle}</p>
      <p className={s.meta}>{dishes.length} món trong thực đơn</p>
      <p className={s.desc}>{kitchen.summary}</p>
      <div className={s.foot}>
        <span className={s.note}>{kitchen.areaLabel}</span>
        <Link className={s.visit} to={`/bep/${kitchen.id}`} aria-label={`Ghé ${kitchen.name}`}>
          Ghé bếp <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export function DishCard({ product, onAdd, hideKitchenLink = false, highlight = false }) {
  const kitchen = getKitchen(product.kitchenId);
  const category = getCategory(product.categoryId);

  const addButton = (
    <button
      type="button"
      className={s.add}
      disabled={!product.isAvailable}
      onClick={() => onAdd(product)}
      aria-label={product.isAvailable ? `Thêm ${product.name} vào mâm` : `${product.name} hiện tạm hết`}
    >
      {product.isAvailable ? 'Thêm vào mâm' : 'Tạm hết'}
    </button>
  );

  return (
    <article
      className={`${s.card} ${highlight ? s.highlight : ''} ${!product.isAvailable ? s.muted : ''}`}
    >
      <Link to={`/mon/${product.id}`} className={s.media} tabIndex={-1} aria-hidden="true">
        <DishVisual product={product} />
      </Link>
      {!product.isAvailable && <span className={s.soldOut}>Tạm hết</span>}
      <h3 className={s.title}>
        <Link to={`/mon/${product.id}`}>{product.name}</Link>
      </h3>
      {!hideKitchenLink && kitchen ? (
        <p className={s.sub}>
          Từ <Link to={`/bep/${kitchen.id}`}>{kitchen.name}</Link>
        </p>
      ) : (
        <p className={s.sub}>{product.description}</p>
      )}
      <p className={s.meta}>{category?.label ?? 'Món nhà'}</p>
      <div className={s.foot}>
        <strong className={s.price}>{money(product.priceVnd)}</strong>
        {addButton}
      </div>
    </article>
  );
}
