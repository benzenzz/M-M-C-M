import { EmptyState } from '../components/DesignSystem';
import styles from '../styles/App.module.css';

export function NotFoundPage() {
  return (
    <section className={styles.page}>
      <EmptyState
        title="Không tìm thấy nội dung này."
        description="Đường dẫn bạn truy cập không tồn tại hoặc món, bếp này đã ngừng bán."
        actionLabel="Về trang chủ"
        actionTo="/"
        secondaryLabel="Khám phá thực đơn"
        secondaryTo="/kham-pha"
      />
    </section>
  );
}
