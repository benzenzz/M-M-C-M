import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { getKitchen, getProduct, money } from '../data/demoData';
import { useCart } from '../context/CartContext';
import styles from '../styles/App.module.css';

export function DemoLabel() { return <span className={styles.demoLabel}>Dữ liệu minh họa</span>; }
export function FoodArt({ accent = 'terracotta', label }) { return <div className={`${styles.foodArt} ${styles[accent]}`} aria-label={`Minh họa món ${label}`} role="img"><span>◒</span><small>minh họa món</small></div>; }
export function Header() {
  const { cart } = useCart();
  const count = cart.items.reduce((total, item) => total + item.quantity, 0);
  return <header className={styles.header}><Link className={styles.brand} to="/"><span className={styles.brandMark}>◒</span><span>MÂM NHÀ<small>Nhiều bếp góp vị</small></span></Link><nav aria-label="Điều hướng chính"><Link to="/kham-pha">Khám phá món</Link><Link to="/kham-pha?view=kitchens">Các căn bếp</Link><Link className={styles.cartLink} to="/gio-hang">Mâm của tôi <b>{count}</b></Link></nav></header>;
}
export function Footer() { return <footer className={styles.footer}><strong>MÂM NHÀ</strong><p>Nhiều bếp góp vị, một Mâm kết nối.</p><p>Bản prototype dùng dữ liệu minh họa, không nhận đơn hàng thật.</p></footer>; }
export function KitchenCard({ kitchen }) { return <article className={styles.kitchenCard}><FoodArt accent={kitchen.accent} label={kitchen.name} /><DemoLabel /><h3>{kitchen.name}</h3><p>{kitchen.summary}</p><Link className={styles.textLink} to={`/bep/${kitchen.id}`}>Ghé thăm căn bếp <span>→</span></Link></article>; }
export function ProductCard({ product, onAdd }) {
  const kitchen = getKitchen(product.kitchenId);
  return <article className={styles.productCard}><Link to={`/mon/${product.id}`}><FoodArt accent={kitchen?.accent} label={product.name} /></Link><div className={styles.cardBody}><DemoLabel /><Link to={`/mon/${product.id}`}><h3>{product.name}</h3></Link><Link className={styles.kitchenByline} to={`/bep/${product.kitchenId}`}>Từ {kitchen?.name}</Link><p>{product.description}</p><div className={styles.cardAction}><strong>{money(product.priceVnd)}</strong><button className={styles.smallButton} disabled={!product.isAvailable} onClick={() => onAdd(product)}>{product.isAvailable ? 'Thêm' : 'Tạm hết'}</button></div></div></article>;
}
export function CartConflict({ product, onClose, onReplace }) {
  const oldKitchen = getKitchen(useCart().cart.kitchenId);
  const newKitchen = getKitchen(product.kitchenId);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
  }, []);

  const closeDialog = (action) => {
    if (dialogRef.current?.open) dialogRef.current.close();
    action();
  };

  return <dialog ref={dialogRef} className={styles.modal} aria-labelledby="cart-conflict-title" onKeyDown={(event) => { if (event.key === 'Escape') { event.preventDefault(); closeDialog(onClose); } }} onCancel={(event) => { event.preventDefault(); closeDialog(onClose); }}>
    <DemoLabel />
    <h2 id="cart-conflict-title">Mỗi mâm dành cho một căn bếp</h2>
    <p>Mâm hiện có món từ <b>{oldKitchen?.name}</b>. Nếu bắt đầu mâm mới với <b>{newKitchen?.name}</b>, các món hiện tại sẽ được xóa.</p>
    <div className={styles.modalActions}>
      <button className={styles.secondaryButton} onClick={() => closeDialog(onClose)}>Giữ mâm hiện tại</button>
      <button className={styles.dangerButton} onClick={() => closeDialog(onReplace)}>Bắt đầu mâm mới</button>
    </div>
  </dialog>;
}
export function CartSummary({ checkout = false }) { const { cart, subtotal } = useCart(); const kitchen = getKitchen(cart.kitchenId); return <aside className={styles.summary}><DemoLabel /><h2>{checkout ? 'Tóm tắt đơn minh họa' : 'Mâm của tôi'}</h2>{kitchen && <p className={styles.kitchenByline}>Từ {kitchen.name}</p>}<dl><div><dt>Tạm tính</dt><dd>{money(subtotal)}</dd></div><div><dt>Phí giao hàng</dt><dd>Chưa xác định trong bản demo</dd></div></dl><p className={styles.microcopy}>Không có thanh toán, giao hàng hay đơn hàng thật trong bản minh họa này.</p></aside>; }
export function CartLines() { const { cart, updateQuantity } = useCart(); return <div className={styles.cartLines}>{cart.items.map((item) => { const product = getProduct(item.productId); if (!product) return null; return <article className={styles.cartLine} key={item.productId}><FoodArt accent={getKitchen(product.kitchenId)?.accent} label={product.name} /><div><h3>{product.name}</h3><p>{money(product.priceVnd)} · Dữ liệu minh họa</p><div className={styles.quantity}><button aria-label={`Giảm số lượng ${product.name}`} onClick={() => updateQuantity(product.id, item.quantity - 1)}>−</button><span>{item.quantity}</span><button aria-label={`Tăng số lượng ${product.name}`} onClick={() => updateQuantity(product.id, item.quantity + 1)}>+</button><button className={styles.remove} onClick={() => updateQuantity(product.id, 0)}>Xóa</button></div></div></article>; })}</div>; }
