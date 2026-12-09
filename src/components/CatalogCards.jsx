import { Link } from 'react-router-dom';
import { getCategory, getKitchen, getProductsForKitchen, money } from '../data/demoData';
import { DishVisual } from './DishVisual';
import s from '../styles/Cards.module.css';

export function KitchenCard({ kitchen }) {
  const dishes = getProductsForKitchen(kitchen.id);
  const signature = dishes.find((d) => d.isAvailable) ?? dishes[0];

  return (
    <article className={s.card}>
      <Link to={`/bep/${kitchen.id}`} className={s.media} tabIndex={-1} aria-hidden="true">
        <DishVisual product={signature} />
      </Link>
      <h3 className={s.title}>
        <Link to={`/bep/${kitchen.id}`}>{kitchen.name}</Link>
      </h3>
      <p className={s.sub}>{kitchen.cuisineStyle}</p>
      <p className={s.meta}>
        {kitchen.areaLabel} · {dishes.length} món
      </p>
      <p className={s.desc}>{kitchen.summary}</p>
      <div className={s.foot}>
        <span className={s.note}>Bếp minh họa</span>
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
      <p className={s.meta}>{category?.label ?? 'Món minh họa'} · giá minh họa</p>
      <div className={s.foot}>
        <strong className={s.price}>{money(product.priceVnd)}</strong>
        <button
          type="button"
          className={s.add}
          disabled={!product.isAvailable}
          onClick={() => onAdd(product)}
          aria-label={product.isAvailable ? `Thêm ${product.name} vào mâm` : `${product.name} hiện tạm hết`}
        >
          {product.isAvailable ? 'Thêm vào mâm' : 'Tạm hết'}
        </button>
      </div>
    </article>
  );
}
