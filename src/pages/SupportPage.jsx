import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { appendLog, ORDERS_LOG, readLog, TICKETS_LOG } from '../data/localLog';
import { PhotoPicker } from '../components/PhotoPicker';
import { useAccount } from '../context/AccountContext';
import styles from '../styles/App.module.css';
import a from '../styles/Account.module.css';

const FAQ = [
  ['Bao lâu thì bếp gọi xác nhận đơn?', 'Thường trong 10 phút sau khi bạn gửi đơn. Bếp gọi để báo phí giao và giờ nhận trước khi nấu.'],
  ['Tôi muốn huỷ hoặc đổi đơn thì làm sao?', 'Gửi yêu cầu bên dưới kèm mã đơn trước khi bếp bắt đầu nấu. Khi trạng thái đã là "Đang nấu", bếp không nhận huỷ.'],
  ['Thanh toán thế nào?', 'Chọn tiền mặt, chuyển khoản hoặc ví MoMo/ZaloPay ở bước xác nhận đơn. Với chuyển khoản và ví, bếp gửi thông tin khi gọi xác nhận. MÂM NHÀ không bao giờ hỏi mã OTP hay thông tin thẻ.'],
  ['Mâm Xu dùng như thế nào?', 'Mỗi đơn hoàn 1% số tiền thanh toán thành xu. 1 xu = 1 ₫, dùng trừ tối đa một nửa giá trị đơn sau voucher. Cần đăng nhập để tích và dùng xu.'],
  ['Combo tuần giao ra sao?', 'Bạn chọn từ 3 đến 6 bữa trưa trong tuần (Thứ 2 đến Thứ 7), bếp giao cùng khung giờ bạn chọn. Muốn bỏ một ngày, gửi yêu cầu trước 9:00 sáng hôm đó.'],
  ['Món giao tới không đúng hoặc có vấn đề?', 'Chụp ảnh món và gửi yêu cầu chủ đề "Món có vấn đề" kèm mã đơn. Bếp sẽ đổi món hoặc hoàn tiền trong ngày.'],
];

const TOPICS = ['Đơn hàng đang giao', 'Huỷ hoặc đổi đơn', 'Món có vấn đề', 'Thanh toán, Mâm Xu, voucher', 'Tài khoản', 'Khác'];

export function SupportPage() {
  const { account } = useAccount();
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    topic: params.get('don') ? TOPICS[0] : TOPICS[5],
    orderId: params.get('don') ?? '',
    phone: account?.phone ?? '',
    message: '',
  });
  const [photos, setPhotos] = useState([]);
  const [errors, setErrors] = useState({});
  const [ticket, setTicket] = useState(null);
  const successRef = useRef(null);

  useEffect(() => {
    if (ticket) successRef.current?.focus();
  }, [ticket]);

  const check = (key, value) => {
    if (key === 'phone') return /^0\d{8,10}$/.test(value.replace(/[\s.-]/g, '')) ? '' : 'Nhập số điện thoại gồm 9–11 chữ số bắt đầu bằng 0.';
    if (key === 'message') return value.trim().length >= 10 ? '' : 'Mô tả vấn đề ít nhất 10 ký tự để bếp hiểu rõ.';
    return '';
  };

  const set = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: check(key, value) }));
  };

  const submit = (event) => {
    event.preventDefault();
    const next = { phone: check('phone', form.phone), message: check('message', form.message) };
    setErrors(next);
    if (next.phone || next.message) {
      document.getElementById(next.phone ? 'support-phone' : 'support-message')?.focus();
      return;
    }
    const id = `HT-${Date.now().toString().slice(-5)}`;
    const orderId = form.orderId.trim();
    // an order placed in this browser routes the request to its kitchen's seller channel
    const kitchenId = readLog(ORDERS_LOG).find((o) => o.id.toLowerCase() === orderId.toLowerCase())?.kitchenId;
    appendLog(TICKETS_LOG, {
      id, topic: form.topic, orderId, phone: form.phone.trim(), message: form.message.trim(), createdAt: new Date().toLocaleString('vi-VN'),
      ...(kitchenId && { kitchenId }), ...(photos.length && { photos }),
    });
    setTicket({ id, phone: form.phone.trim() });
  };

  return (
    <section className={styles.page} aria-labelledby="support-heading">
      <div className={styles.pageIntro}>
        <h1 id="support-heading">Hỗ trợ khách hàng</h1>
        <p className={styles.lead}>Xem câu trả lời nhanh, hoặc gửi yêu cầu để được gọi lại.</p>
      </div>

      <div className={a.grid}>
        <section className={a.card} aria-labelledby="faq-heading">
          <h2 id="faq-heading">Câu hỏi thường gặp</h2>
          <div className={a.faq}>
            {FAQ.map(([q, ans]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{ans}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={a.card} aria-labelledby="request-heading">
          <h2 id="request-heading">Gửi yêu cầu hỗ trợ</h2>
          {ticket ? (
            <div className={a.success} ref={successRef} tabIndex={-1} role="status">
              <p>
                <strong>Đã nhận yêu cầu {ticket.id}.</strong> Đội hỗ trợ sẽ gọi số {ticket.phone} trong 15 phút (7:00–20:00 hằng ngày).
              </p>
              <button type="button" className={styles.secondaryButton} onClick={() => { setTicket(null); setPhotos([]); setForm((p) => ({ ...p, message: '' })); }}>
                Gửi yêu cầu khác
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className={a.faq}>
              <div className={styles.formField}>
                <label htmlFor="support-topic">Chủ đề</label>
                <select id="support-topic" value={form.topic} onChange={(e) => set('topic', e.target.value)}>
                  {TOPICS.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className={styles.formField}>
                <label htmlFor="support-order">Mã đơn (tùy chọn)</label>
                <input id="support-order" type="text" value={form.orderId} onChange={(e) => set('orderId', e.target.value)} placeholder="Ví dụ: MN-123456" maxLength={20} />
              </div>
              <div className={styles.formField}>
                <label htmlFor="support-phone">Số điện thoại để gọi lại <span className={styles.requiredMark}>*</span></label>
                <input
                  id="support-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => set('phone', e.target.value)}
                  onBlur={() => setErrors((p) => ({ ...p, phone: check('phone', form.phone) }))}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'err-support-phone' : undefined}
                />
                {errors.phone && <span id="err-support-phone" className={styles.fieldError}>{errors.phone}</span>}
              </div>
              <div className={styles.formField}>
                <label htmlFor="support-message">Nội dung <span className={styles.requiredMark}>*</span></label>
                <textarea
                  id="support-message"
                  value={form.message}
                  onChange={(e) => set('message', e.target.value)}
                  onBlur={() => setErrors((p) => ({ ...p, message: check('message', form.message) }))}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'err-support-message' : undefined}
                  placeholder="Ví dụ: Đơn giao thiếu một phần canh."
                  maxLength={500}
                />
                {errors.message && <span id="err-support-message" className={styles.fieldError}>{errors.message}</span>}
              </div>
              <PhotoPicker id="support-photos" photos={photos} onChange={setPhotos} max={3} />
              <button type="submit" className={styles.primaryButton}>Gửi yêu cầu</button>
            </form>
          )}
        </section>
      </div>
    </section>
  );
}
