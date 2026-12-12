import { Link } from 'react-router-dom';
import { SEED_REVIEWS, money } from '../../data/demoData';
import { dayDate, dayLabel, earns, shortDate, WEEKDAY } from '../../data/sellerData';
import { getRating, formatRating } from '../ProductReviews';
import { DishVisual } from '../DishVisual';
import s from '../../styles/Seller.module.css';

const shortMoney = (v) =>
  v >= 1e6 ? `${(v / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} tr` : `${Math.round(v / 1000)}k`;

/** Seven bars, oldest first. Only today and the best day carry a value label; every bar shows its figure on hover or focus. */
function RevenueChart({ days }) {
  const max = Math.max(...days.map((d) => d.value), 1);
  const best = days.reduce((a, b) => (b.value > a.value ? b : a));
  const step = max > 1e6 ? 500000 : 200000;
  const top = Math.ceil(max / step) * step;
  return (
    <figure className={s.chart}>
      <div className={s.chartPlot}>
        <ol className={s.chartGrid} aria-hidden="true">
          {[top, top / 2, 0].map((v) => (
            <li key={v}>{v ? shortMoney(v) : '0'}</li>
          ))}
        </ol>
        <ol className={s.bars} aria-label="Doanh thu từng ngày">
          {days.map((d) => (
            <li key={d.offset} tabIndex={0} aria-label={`${d.long}: ${money(d.value)}, ${d.orders} đơn`} className={d.offset === 0 ? s.barToday : undefined}>
              <span className={s.bar} style={{ '--h': `${(d.value / top) * 100}%` }}>
                {(d.offset === 0 || d === best) && <span className={s.barValue}>{shortMoney(d.value)}</span>}
                <span className={s.barTip} aria-hidden="true">
                  <strong>{money(d.value)}</strong> {d.orders} đơn
                </span>
              </span>
              <span className={s.barLabel} aria-hidden="true">
                {d.short}
                <small>{d.date}</small>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <details className={s.chartTable}>
        <summary>Xem dạng bảng</summary>
        <table>
          <thead>
            <tr><th scope="col">Ngày</th><th scope="col">Đơn</th><th scope="col">Doanh thu</th></tr>
          </thead>
          <tbody>
            {days.map((d) => (
              <tr key={d.offset}><th scope="row">{d.long}</th><td>{d.orders}</td><td>{money(d.value)}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

export function Overview({ kitchenId, orders, dishes, href }) {
  const days = [-6, -5, -4, -3, -2, -1, 0].map((offset) => {
    const mine = orders.filter((o) => o.day === offset && earns(o));
    const date = dayDate(offset);
    return {
      offset,
      short: offset === 0 ? 'Hôm nay' : WEEKDAY[date.getDay()],
      date: shortDate(date),
      long: dayLabel(offset),
      orders: mine.length,
      value: mine.reduce((sum, o) => sum + o.total, 0),
    };
  });
  const week = days.reduce((sum, d) => sum + d.value, 0);
  const today = days[6];
  const waiting = orders.filter((o) => o.status === 'new');

  const sold = {};
  orders.filter((o) => o.status !== 'cancelled').forEach((o) => o.lines.forEach((l) => { sold[l.productId] = (sold[l.productId] ?? 0) + l.qty; }));
  const best = dishes.filter((d) => sold[d.id]).sort((a, b) => sold[b.id] - sold[a.id]).slice(0, 3);

  const ratings = dishes.map((d) => getRating(d.id));
  const reviewCount = ratings.reduce((sum, r) => sum + r.count, 0);
  const average = reviewCount ? ratings.reduce((sum, r) => sum + r.average * r.count, 0) / reviewCount : 0;

  const soldOut = dishes.filter((d) => !d.isAvailable);
  const byDate = (r) => r.date.split('/').reverse().join('');
  const latestReview = SEED_REVIEWS.filter((r) => dishes.some((d) => d.id === r.productId)).sort((a, b) => byDate(b).localeCompare(byDate(a)))[0];
  const notices = [
    waiting.length > 0 && {
      kind: 'Đơn mới',
      text: `${waiting.length} đơn đang chờ bếp nhận, sớm nhất giao ${waiting.map((o) => o.time).sort()[0]}.`,
      action: <Link className={s.noticeAction} to={href('don-hang', { tt: 'new' })}>Xem đơn chờ nhận</Link>,
      urgent: true,
    },
    soldOut.length > 0 && {
      kind: 'Thực đơn',
      text: `${soldOut.map((d) => d.name).join(', ')} đang tắt bán. Khách không đặt được món này.`,
      action: <Link className={s.noticeAction} to={href('thuc-don', { ban: 'off' })}>Mở bán lại</Link>,
    },
    latestReview && {
      kind: 'Đánh giá mới',
      text: `${latestReview.author} chấm ${latestReview.rating} sao cho ${dishes.find((d) => d.id === latestReview.productId)?.name}: “${latestReview.text}”`,
      action: <Link className={s.noticeAction} to={`/mon/${latestReview.productId}`}>Xem trên trang món</Link>,
    },
    {
      kind: 'MÂM NHÀ',
      text: 'Khách đặt Combo tuần từ Chủ nhật. Cập nhật thực đơn tuần sau trước 18:00 thứ Bảy.',
      action: <Link className={s.noticeAction} to={href('thuc-don')}>Mở thực đơn</Link>,
    },
  ].filter(Boolean);

  return (
    <>
      <dl className={s.stats}>
        <div className={waiting.length ? s.statLead : undefined}>
          <dt>Chờ bếp nhận</dt>
          <dd>{waiting.length} đơn</dd>
        </div>
        <div>
          <dt>Doanh thu hôm nay</dt>
          <dd>{money(today.value)}</dd>
        </div>
        <div>
          <dt>Đơn 7 ngày</dt>
          <dd>{days.reduce((sum, d) => sum + d.orders, 0)} đơn</dd>
        </div>
        <div>
          <dt>Đánh giá trung bình</dt>
          <dd>{reviewCount ? <>★ {formatRating(average)} <small>({reviewCount})</small></> : 'Chưa có'}</dd>
        </div>
      </dl>

      <div className={s.overviewGrid}>
        <section className={s.panel} aria-labelledby="chart-title">
          <div className={s.panelHead}>
            <h3 id="chart-title" className={s.panelTitle}>Doanh thu 7 ngày qua</h3>
            <p className={s.panelFigure}>{money(week)}</p>
          </div>
          <RevenueChart days={days} />
        </section>

        <section className={s.panel} aria-labelledby="notice-title">
          <h3 id="notice-title" className={s.panelTitle}>Thông báo</h3>
          <ul className={s.notices}>
            {notices.map((n) => (
              <li key={n.kind} className={n.urgent ? s.noticeUrgent : undefined}>
                <span className={s.noticeKind}>{n.kind}</span>
                <p>{n.text}</p>
                {n.action}
              </li>
            ))}
          </ul>
        </section>

        <section className={s.panel} aria-labelledby="best-title">
          <h3 id="best-title" className={s.panelTitle}>Món bán chạy 7 ngày</h3>
          {best.length === 0 ? (
            <p className={s.empty}>Chưa có đơn nào trong 7 ngày qua.</p>
          ) : (
            <ol className={s.best}>
              {best.map((d) => {
                const r = getRating(d.id);
                return (
                  <li key={d.id}>
                    <DishVisual product={d} size="sm" />
                    <span className={s.bestText}>
                      <Link to={`/mon/${d.id}`} className={s.dishName}>{d.name}</Link>
                      <span className={s.dishPrice}>{r.count ? `★ ${formatRating(r.average)} · ` : ''}{money(d.priceVnd)}</span>
                    </span>
                    <span className={s.bestSold}>{sold[d.id]} phần</span>
                  </li>
                );
              })}
            </ol>
          )}
          <Link to={`/bep/${kitchenId}`} className={s.panelLink}>Xem gian hàng như khách thấy</Link>
        </section>
      </div>
    </>
  );
}
