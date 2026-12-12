import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { VOUCHERS, XU_WELCOME, getKitchen, money, products } from '../data/demoData';
import { useAccount } from '../context/AccountContext';
import { useFavorites } from '../hooks/useFavorites';
import styles from '../styles/App.module.css';
import a from '../styles/Account.module.css';

const PHONE_RE = /^0\d{8,10}$/;

function SignInForm() {
  const { signIn } = useAccount();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [form, setForm] = useState({ name: '', phone: '' });
  const [errors, setErrors] = useState({});

  const check = (key, value) => {
    if (key === 'name') return value.trim() ? '' : 'Vui lòng nhập tên của bạn.';
    return PHONE_RE.test(value.replace(/[\s.-]/g, '')) ? '' : 'Nhập số điện thoại gồm 9–11 chữ số bắt đầu bằng 0.';
  };

  const submit = (event) => {
    event.preventDefault();
    const next = { name: check('name', form.name), phone: check('phone', form.phone) };
    setErrors(next);
    if (next.name || next.phone) {
      document.getElementById(next.name ? 'login-name' : 'login-phone')?.focus();
      return;
    }
    signIn(form.name.trim(), form.phone.replace(/[\s.-]/g, ''));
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
        <h1 id="account-heading">Đăng nhập</h1>
        <p className={styles.lead}>
          Tích Mâm Xu sau mỗi đơn và viết đánh giá món. Tặng {XU_WELCOME.toLocaleString('vi-VN')} xu lần đầu.
        </p>
      </div>
      <form className={a.card} onSubmit={submit} noValidate>
        {field('name', 'Tên của bạn', { type: 'text', autoComplete: 'name', placeholder: 'Ví dụ: Nguyễn Minh Anh', maxLength: 60 })}
        {field('phone', 'Số điện thoại', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: 'Ví dụ: 0900000123' })}
        <p className={a.note}>Không cần mật khẩu.</p>
        <button type="submit" className={styles.primaryButton}>Đăng nhập</button>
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
        <SignInForm />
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
            {VOUCHERS.map((v) => (
              <li key={v.code}>
                <strong>{v.code}</strong>
                <span>{v.label}</span>
              </li>
            ))}
          </ul>
          <p className={a.note}>Chọn voucher ở bước xác nhận đơn, mỗi đơn dùng một voucher.</p>
        </section>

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
