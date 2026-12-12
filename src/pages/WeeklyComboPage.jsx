import { Link } from 'react-router-dom';
import { getKitchen, getProduct, money, weeklyCombos } from '../data/demoData';
import { useAddFlow } from '../hooks/useAddFlow';
import { Breadcrumbs } from '../components/DesignSystem';
import { DishVisual } from '../components/DishVisual';
import styles from '../styles/App.module.css';
import c from '../styles/Combo.module.css';

export function WeeklyComboPage() {
  const { add, dialog } = useAddFlow();

  return (
    <section className={styles.page} aria-labelledby="combo-heading">
      <Breadcrumbs items={[{ label: 'Trang chủ', to: '/' }, { label: 'Combo tuần' }]} />

      <div className={styles.pageIntro}>
        <h1 id="combo-heading">Combo tuần</h1>
        <p className={styles.lead}>
          Chọn một lần, an tâm cả tuần: bếp giao cơm trưa từ Thứ 2 đến Thứ 6, rẻ hơn 10% so với đặt lẻ từng ngày.
          Chọn ngày bắt đầu ở bước xác nhận đơn.
        </p>
      </div>

      <div className={c.grid}>
        {weeklyCombos.map((combo) => {
          const kitchen = getKitchen(combo.kitchenId);
          return (
            <article className={c.card} key={combo.id} id={combo.id} aria-labelledby={`${combo.id}-title`}>
              <div className={c.head}>
                <DishVisual product={combo} size="sm" />
                <div>
                  <h2 id={`${combo.id}-title`}>{kitchen?.name}</h2>
                  <Link to={`/bep/${combo.kitchenId}`}>{kitchen?.cuisineStyle} →</Link>
                </div>
              </div>

              <ol className={c.days}>
                {combo.days.map((day) => (
                  <li key={day.label}>
                    <strong>{day.label}</strong>
                    <span>{day.productIds.map((id) => getProduct(id)?.name).join(' + ')}</span>
                  </li>
                ))}
              </ol>

              <p className={c.price}>
                <strong>{money(combo.priceVnd)}</strong>
                <s aria-label={`Giá đặt lẻ ${money(combo.fullPriceVnd)}`}>{money(combo.fullPriceVnd)}</s>
                <span>/ 5 bữa trưa</span>
              </p>

              <button type="button" className={styles.primaryButton} onClick={() => add(combo, 1, '')}>
                Đặt combo tuần này
              </button>
            </article>
          );
        })}
      </div>

      {dialog}
    </section>
  );
}
