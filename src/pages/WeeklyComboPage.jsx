import { Link } from 'react-router-dom';
import { getKitchen, weeklyCombos } from '../data/demoData';
import { ComboCard } from '../components/ComboCard';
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
          Chọn từ 3 đến 6 bữa trưa trong tuần, từ Thứ 2 đến Thứ 7: bạn chọn ngày và món chính, bếp lo rau và canh.
          Rẻ hơn 10% so với đặt lẻ từng ngày. Chọn ngày bắt đầu ở bước xác nhận đơn.
        </p>
      </div>

      <div className={c.grid}>
        {weeklyCombos.map((combo) => {
          const kitchen = getKitchen(combo.kitchenId);
          return (
            <ComboCard
              key={combo.id}
              combo={combo}
              onAdd={(item, note) => add(item, 1, note)}
              head={
                <div className={c.head}>
                  <DishVisual product={combo} size="sm" />
                  <div>
                    <h2 id={`${combo.id}-title`}>{kitchen?.name}</h2>
                    <Link to={`/bep/${combo.kitchenId}`}>{kitchen?.cuisineStyle}&nbsp;→</Link>
                  </div>
                </div>
              }
            />
          );
        })}
      </div>

      {dialog}
    </section>
  );
}
