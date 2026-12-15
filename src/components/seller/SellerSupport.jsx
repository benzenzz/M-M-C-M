import { useState } from 'react';
import { appendLog, allTickets, HANDLING, readTicketStatus, saveTicketStatus, TICKETS_LOG } from '../../data/localLog';
import { PhotoPicker, PhotoStrip } from '../PhotoPicker';
import styles from '../../styles/App.module.css';
import s from '../../styles/Seller.module.css';
import ad from '../../styles/Admin.module.css';

const SELLER_TOPICS = ['Đối soát và thanh toán', 'Thực đơn và hiển thị món', 'Đơn hàng', 'Tài khoản gian hàng', 'Khác'];
const TONE = { new: 'off', handling: 'warn', done: 'ok' };

/** One customer request: the kitchen takes it, answers and closes it. The admin sees the same state. */
function TicketCard({ ticket, entry, onSave }) {
  const [reply, setReply] = useState(entry.reply ?? '');
  const status = entry.status ?? 'new';
  const save = (next) => onSave(ticket.id, { status: next, reply: reply.trim().slice(0, 300), at: new Date().toLocaleString('vi-VN') });

  return (
    <li className={status === 'done' ? ad.muted : ''}>
      <div className={ad.cardHead}>
        <strong>{ticket.id} · {ticket.topic}</strong>
        <span className={`${ad.status} ${ad[TONE[status]]}`}>{HANDLING[status]}</span>
      </div>
      <p className={ad.meta}>{ticket.createdAt} · {ticket.phone}{ticket.orderId ? ` · Đơn ${ticket.orderId}` : ''}</p>
      <p>{ticket.message}</p>
      <PhotoStrip photos={ticket.photos} />
      <div className={styles.formField}>
        <label htmlFor={`reply-${ticket.id}`}>Trả lời khách (tùy chọn)</label>
        <textarea id={`reply-${ticket.id}`} value={reply} onChange={(e) => setReply(e.target.value)} maxLength={300} disabled={status === 'done'} />
      </div>
      {status !== 'done' && (
        <div className={ad.cardFoot}>
          {status === 'new' && <button type="button" className={styles.smallButton} onClick={() => save('handling')}>Nhận xử lý</button>}
          <button type="button" className={styles.smallButton} onClick={() => save('done')}>Đã xử lý xong</button>
        </div>
      )}
    </li>
  );
}

export function SellerSupport({ kitchen, phone, showToast }) {
  const [status, setStatus] = useState(readTicketStatus);
  const [tickets, setTickets] = useState(allTickets);
  const [form, setForm] = useState({ topic: SELLER_TOPICS[0], message: '' });
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState('');

  const customer = tickets.filter((t) => t.kitchenId === kitchen.id && t.from !== 'seller');
  const sent = tickets.filter((t) => t.kitchenId === kitchen.id && t.from === 'seller');

  const save = (id, entry) => {
    const next = saveTicketStatus(id, entry);
    if (!next) return showToast('Trình duyệt không lưu được. Thử lại sau.');
    setStatus(next);
    showToast(entry.status === 'done' ? `Đã đóng ${id}. MÂM NHÀ thấy trạng thái này.` : `Đã nhận xử lý ${id}.`);
  };

  const send = (event) => {
    event.preventDefault();
    if (form.message.trim().length < 10) return setError('Mô tả ít nhất 10 ký tự để MÂM NHÀ hiểu rõ.');
    setError('');
    appendLog(TICKETS_LOG, {
      id: `HT-${Date.now().toString().slice(-5)}`, from: 'seller', kitchenId: kitchen.id, topic: form.topic, orderId: '', phone,
      message: form.message.trim(), createdAt: new Date().toLocaleString('vi-VN'), ...(photos.length && { photos }),
    });
    setTickets(allTickets());
    setForm((f) => ({ ...f, message: '' }));
    setPhotos([]);
    showToast('Đã gửi yêu cầu tới MÂM NHÀ.');
  };

  return (
    <>
      <section className={s.panel} aria-labelledby="cust-support">
        <h3 id="cust-support" className={s.panelTitle}>Yêu cầu từ khách ({customer.filter((t) => status[t.id]?.status !== 'done').length} đang mở)</h3>
        {customer.length === 0 ? (
          <p className={s.empty}>Chưa có yêu cầu nào từ khách của {kitchen.name}.</p>
        ) : (
          <ul className={ad.cards}>
            {customer.map((t) => <TicketCard key={t.id} ticket={t} entry={status[t.id] ?? {}} onSave={save} />)}
          </ul>
        )}
      </section>

      <form className={s.panel} onSubmit={send} noValidate aria-labelledby="platform-support">
        <h3 id="platform-support" className={s.panelTitle}>Cần MÂM NHÀ hỗ trợ?</h3>
        <div className={styles.formField}>
          <label htmlFor="seller-topic">Chủ đề</label>
          <select id="seller-topic" value={form.topic} onChange={(e) => setForm((f) => ({ ...f, topic: e.target.value }))}>
            {SELLER_TOPICS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className={styles.formField}>
          <label htmlFor="seller-message">Nội dung <span className={styles.requiredMark}>*</span></label>
          <textarea id="seller-message" value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} maxLength={500}
            aria-invalid={Boolean(error)} aria-describedby={error ? 'err-seller-message' : undefined} placeholder="Ví dụ: Món mới thêm chưa hiện trên trang bếp." />
          {error && <span id="err-seller-message" className={styles.fieldError} role="alert">{error}</span>}
        </div>
        <PhotoPicker id="seller-photos" photos={photos} onChange={setPhotos} max={3} />
        <div className={s.formBar}>
          <button type="submit" className={styles.primaryButton}>Gửi yêu cầu</button>
        </div>
        {sent.length > 0 && (
          <ul className={ad.cards} aria-label="Yêu cầu đã gửi">
            {sent.map((t) => (
              <li key={t.id}>
                <div className={ad.cardHead}><strong>{t.id} · {t.topic}</strong><span className={`${ad.status} ${ad.info}`}>Đã gửi</span></div>
                <p className={ad.meta}>{t.createdAt}</p>
                <p>{t.message}</p>
                <PhotoStrip photos={t.photos} />
              </li>
            ))}
          </ul>
        )}
      </form>
    </>
  );
}
