import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { NOTE_PRESETS, XU_WELCOME, getKitchen, liveVouchers, money, products } from '../data/demoData';
import { NOTE_MAX, NOTES_MAX, useAccount } from '../context/AccountContext';
import { useFavorites } from '../hooks/useFavorites';
import styles from '../styles/App.module.css';
import a from '../styles/Account.module.css';

const PHONE_RE = /^0\d{8,10}$/;
const USERS_KEY = 'mam-nha-users-v1';
const cleanPhone = (value) => value.replace(/[\s.-]/g, '');

// shortcut: accounts and password hashes live in this browser only; move to a server with real auth when one exists
function readUsers() {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY));
    return users && typeof users === 'object' ? users : {};
  } catch {
    // corrupt or blocked storage reads as no saved accounts, same as a first visit
    return {};
  }
}

async function hashPassword(phone, password) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${phone}:${password}`));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function AuthForm() {
  const { signIn } = useAccount();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const signup = params.get('che-do') === 'dang-ky';
  const keys = signup ? ['name', 'phone', 'password', 'confirm'] : ['phone', 'password'];
  const [form, setForm] = useState({ name: '', phone: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});

  const check = (key, value) => {
    if (key === 'name') return value.trim() ? '' : 'Vui lòng nhập tên của bạn.';
    if (key === 'phone') return PHONE_RE.test(cleanPhone(value)) ? '' : 'Nhập số điện thoại gồm 9–11 chữ số bắt đầu bằng 0.';
    if (key === 'password') {
      if (!signup) return value ? '' : 'Vui lòng nhập mật khẩu.';
      return value.length >= 6 ? '' : 'Mật khẩu cần ít nhất 6 ký tự.';
    }
    return value === form.password ? '' : 'Mật khẩu nhập lại chưa khớp.';
  };

  const switchMode = (toSignup) => {
    setErrors({});
    const next = new URLSearchParams(params);
    if (toSignup) next.set('che-do', 'dang-ky');
    else next.delete('che-do');
    setParams(next, { replace: true });
  };

  const submit = async (event) => {
    event.preventDefault();
    const next = Object.fromEntries(keys.map((key) => [key, check(key, form[key])]));
    const phone = cleanPhone(form.phone);
    const users = readUsers();
    if (!next.phone && signup && users[phone]) next.phone = 'Số này đã có tài khoản. Chọn Đăng nhập ở trên.';
    if (!next.phone && !signup && !users[phone]) next.phone = 'Số này chưa có tài khoản. Chọn Đăng ký ở trên.';
    if (!signup && !next.phone && !next.password && (await hashPassword(phone, form.password)) !== users[phone].hash) {
      next.password = 'Mật khẩu chưa đúng.';
    }
    setErrors(next);
    const firstError = keys.find((key) => next[key]);
    if (firstError) {
      document.getElementById(`login-${firstError}`)?.focus();
      return;
    }

    let name = users[phone]?.name;
    if (signup) {
      name = form.name.trim();
      try {
        localStorage.setItem(USERS_KEY, JSON.stringify({ ...users, [phone]: { name, hash: await hashPassword(phone, form.password) } }));
      } catch {
        /* storage blocked: the account still works for this visit */
      }
    }
    signIn(name, phone);
    const back = params.get('tiep');
    // only follow in-app paths so the param cannot send people off-site
    navigate(back?.startsWith('/') && !back.startsWith('//') ? back : '/tai-khoan', { replace: true });
  };

  const field = (key, label, props) => (
    <div className={styles.formField}>
      <label htmlFor={`login-${key}`}>
        {label} <span className={styles.requiredMark}>*</span>
      </label>
      <input
        id={`login-${key}`}
        value={form[key]}
        onChange={(e) => {
          setForm((prev) => ({ ...prev, [key]: e.target.value }));
          if (errors[key]) setErrors((prev) => ({ ...prev, [key]: check(key, e.target.value) }));
        }}
        onBlur={() => setErrors((prev) => ({ ...prev, [key]: check(key, form[key]) }))}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `err-login-${key}` : undefined}
        {...props}
      />
      {errors[key] && <span id={`err-login-${key}`} className={styles.fieldError}>{errors[key]}</span>}
    </div>
  );

  return (
    <div className={a.narrow}>
      <div className={styles.pageIntro}>
        <h1 id="account-heading">{signup ? 'Tạo tài khoản' : 'Đăng nhập'}</h1>
        <p className={styles.lead}>
          {signup
            ? `Tích Mâm Xu sau mỗi đơn và viết đánh giá món. Tặng ${XU_WELCOME.toLocaleString('vi-VN')} xu khi tạo tài khoản.`
            : 'Dùng Mâm Xu, xem đơn đã đặt và viết đánh giá món.'}
        </p>
      </div>
      <form className={a.card} onSubmit={submit} noValidate key={signup ? 'signup' : 'signin'}>
        <div className={a.authTabs} role="group" aria-label="Đăng nhập hoặc tạo tài khoản">
          <button type="button" aria-pressed={!signup} onClick={() => switchMode(false)}>Đăng nhập</button>
          <button type="button" aria-pressed={signup} onClick={() => switchMode(true)}>Đăng ký</button>
        </div>
        {signup && field('name', 'Tên của bạn', { type: 'text', autoComplete: 'name', placeholder: 'Ví dụ: Nguyễn Minh Anh', maxLength: 60 })}
        {field('phone', 'Số điện thoại', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: 'Ví dụ: 0900000123' })}
        {field('password', 'Mật khẩu', { type: 'password', autoComplete: signup ? 'new-password' : 'current-password', maxLength: 64 })}
        {signup && field('confirm', 'Nhập lại mật khẩu', { type: 'password', autoComplete: 'new-password', maxLength: 64 })}
        <button type="submit" className={styles.primaryButton}>{signup ? 'Tạo tài khoản' : 'Đăng nhập'}</button>
      </form>
      <p className={a.note}>
        Đặt món không cần đăng nhập: <Link to="/kham-pha">xem thực đơn</Link>.
      </p>
    </div>
  );
}

export function AccountPage() {
  const { account, signOut } = useAccount();
  const favoriteIds = useFavorites();
  const favorites = favoriteIds.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  if (!account) {
    return (
      <section className={styles.page} aria-labelledby="account-heading">
        <AuthForm />
      </section>
    );
  }

  return (
    <section className={styles.page} aria-labelledby="account-heading">
      <div className={styles.pageIntro}>
        <h1 id="account-heading">Chào {account.name}</h1>
        <p className={styles.lead}>Số điện thoại {account.phone}. Bếp dùng số này để gọi xác nhận đơn.</p>
      </div>

      <div className={a.grid}>
        <section className={a.card} aria-labelledby="xu-heading">
          <h2 id="xu-heading">Mâm Xu</h2>
          <p className={a.xu}>
            <strong>{account.xu.toLocaleString('vi-VN')}</strong> xu
          </p>
          <ul className={a.rules}>
            <li>Mỗi đơn hoàn 1% số tiền thanh toán thành xu.</li>
            <li>1 xu = 1 ₫, trừ tối đa một nửa giá trị đơn.</li>
            <li>Chọn dùng xu ở bước xác nhận đơn.</li>
          </ul>
        </section>

        <section className={a.card} aria-labelledby="voucher-heading">
          <h2 id="voucher-heading">Voucher đang có</h2>
          <ul className={a.vouchers}>
            {liveVouchers().map((v) => (
              <li key={v.code}>
                <strong>{v.code}</strong>
                <span>{v.label}</span>
              </li>
            ))}
          </ul>
          <p className={a.note}>Chọn voucher ở bước xác nhận đơn, mỗi đơn dùng một voucher.</p>
        </section>

        <TasteNotes />

        <section className={`${a.card} ${a.wide}`} aria-labelledby="fav-heading">
          <h2 id="fav-heading">Món yêu thích</h2>
          {favorites.length ? (
            <ul className={a.orders}>
              {favorites.map((p) => (
                <li key={p.id}>
                  <div>
                    <Link to={`/mon/${p.id}`}><strong>{p.name}</strong></Link>
                    <span>{getKitchen(p.kitchenId)?.name}{p.isAvailable ? '' : ' · Tạm hết'}</span>
                  </div>
                  <span>{money(p.priceVnd)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className={a.note}>
              Bấm hình trái tim trên món để lưu vào đây. <Link to="/kham-pha">Xem thực đơn</Link>
            </p>
          )}
        </section>

        <section className={`${a.card} ${a.wide}`} aria-labelledby="orders-heading">
          <h2 id="orders-heading">Đơn đã đặt</h2>
          {account.orders.length ? (
            <ul className={a.orders}>
              {account.orders.map((o) => (
                <li key={o.id}>
                  <div>
                    <strong>{o.id}</strong>
                    <span>{o.kitchenName} · {o.createdAt}</span>
                  </div>
                  <span>{money(o.total)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className={a.note}>
              Bạn chưa có đơn nào. <Link to="/kham-pha">Chọn món trưa nay</Link>
            </p>
          )}
        </section>
      </div>

      <div className={a.actions}>
        <button type="button" className={styles.secondaryButton} onClick={signOut}>Đăng xuất</button>
        <p className={a.note}>Gặp vấn đề với đơn? <Link to="/ho-tro">Gửi yêu cầu hỗ trợ</Link></p>
      </div>
    </section>
  );
}

/** Saved taste notes: the first one is filled in whenever the buyer picks a dish. */
function TasteNotes() {
  const { account, saveNote, removeNote, makeDefaultNote, toggleTaste } = useAccount();
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const full = account.notes.length >= NOTES_MAX;

  const submit = (event) => {
    event.preventDefault();
    if (!draft.trim()) return setError('Nhập khẩu vị hoặc điều bếp cần lưu ý, ví dụ: ít cay, dị ứng tôm.');
    if (!saveNote(draft)) return setError(`Đã đủ ${NOTES_MAX} ghi chú. Xóa bớt một ghi chú để lưu thêm.`);
    setDraft('');
    setError('');
  };

  return (
    <section className={`${a.card} ${a.wide}`} aria-labelledby="notes-heading">
      <h2 id="notes-heading">Khẩu vị của tôi</h2>
      <p className={a.note}>
        Chọn bộ khẩu vị quen dùng: các lựa chọn này được chọn sẵn mỗi khi bạn đặt món, bạn vẫn đổi được cho từng đơn.
        Khẩu vị lưu theo tài khoản, đăng xuất rồi đăng nhập lại vẫn còn.
      </p>
      <div className={styles.chips} role="group" aria-label="Bộ khẩu vị">
        {NOTE_PRESETS.map((t) => {
          const on = account.tastes.includes(t);
          return (
            <button type="button" key={t} aria-pressed={on} className={on ? styles.activeChip : styles.chip} onClick={() => toggleTaste(t)}>
              {t}
            </button>
          );
        })}
      </div>
      <h3>Ghi chú riêng</h3>
      <p className={a.note}>
        Món kiêng hay dị ứng của bạn. Ghi chú đầu tiên được điền sẵn mỗi khi bạn chọn món.
      </p>
      {account.notes.length > 0 && (
        <ul className={a.orders}>
          {account.notes.map((n, i) => (
            <li key={n}>
              <div>
                <strong>{n}</strong>
                {i === 0 && <span>Điền sẵn khi chọn món</span>}
              </div>
              <span className={a.noteActions}>
                {i > 0 && (
                  <button type="button" className={`${styles.removeBtn} ${a.setDefault}`} onClick={() => makeDefaultNote(n)}>
                    Điền sẵn
                  </button>
                )}
                <button type="button" className={styles.removeBtn} onClick={() => removeNote(n)} aria-label={`Xóa ghi chú ${n}`}>
                  Xóa
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}
      {!full && (
        <form className={a.noteForm} onSubmit={submit} noValidate>
          <div className={styles.formField}>
            <label htmlFor="taste-note">Ghi chú mới</label>
            <textarea
              id="taste-note"
              value={draft}
              maxLength={NOTE_MAX}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ví dụ: không hành, dị ứng đậu phộng, cơm mềm"
              aria-invalid={error ? 'true' : undefined}
              aria-describedby={error ? 'taste-note-error' : undefined}
            />
            {error && <p id="taste-note-error" className={styles.fieldError}>{error}</p>}
          </div>
          <button type="submit" className={styles.secondaryButton}>Lưu ghi chú</button>
        </form>
      )}
    </section>
  );
}
