import { EmptyState } from '../components/DesignSystem';
import styles from '../styles/App.module.css';

export function NotFoundPage() {
  return (
    <section className={styles.page}>
      <EmptyState
        title="Không tìm thấy nội dung này."
        description="Đường dẫn bạn truy cập không tồn tại hoặc mã bếp/món ăn không nằm trong bộ dữ liệu minh họa."
        actionLabel="Về trang chủ"
        actionTo="/"
        secondaryLabel="Khám phá thực đơn"
        secondaryTo="/kham-pha"
      />
    </section>
  );
}
