import { HashRouter, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Footer, Header } from './components/UI';
import { CartPage, CheckoutPage, ConfirmationPage, Discovery, Home, KitchenPage, NotFound, ProductPage } from './pages/Pages';
import styles from './styles/App.module.css';

export default function App() {
  return <HashRouter><CartProvider><div className={styles.site}>
    <a className={styles.skipLink} href="#main-content" onClick={(event) => {
      event.preventDefault();
      document.getElementById('main-content')?.focus();
    }}>Bỏ qua đến nội dung chính</a>
    <Header />
    <main id="main-content" tabIndex="-1"><Routes>
      <Route path="/" element={<Home />} />
      <Route path="/kham-pha" element={<Discovery />} />
      <Route path="/bep/:kitchenId" element={<KitchenPage />} />
      <Route path="/mon/:productId" element={<ProductPage />} />
      <Route path="/gio-hang" element={<CartPage />} />
      <Route path="/xac-nhan-don" element={<CheckoutPage />} />
      <Route path="/don-minh-hoa/:orderId" element={<ConfirmationPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes></main>
    <Footer />
  </div></CartProvider></HashRouter>;
}
