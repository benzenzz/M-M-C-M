import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AccountProvider } from './context/AccountContext';
import { Footer, Header } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { DiscoveryPage } from './pages/DiscoveryPage';
import { KitchenProfilePage } from './pages/KitchenProfilePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { BrandSystemPage } from './pages/BrandSystemPage';
import { SellerDashboardPage } from './pages/SellerDashboardPage';
import { SellerSignupPage } from './pages/SellerSignupPage';
import { WeeklyComboPage } from './pages/WeeklyComboPage';
import { AccountPage } from './pages/AccountPage';
import { AdminPage } from './pages/AdminPage';
import { SupportPage } from './pages/SupportPage';
import { BrandDefs } from './components/BrandArt';
// Loads menus saved in Kênh người bán into the catalog before any page renders.
import './data/sellerData';
import styles from './styles/App.module.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <AccountProvider>
      <CartProvider>
        <div className={styles.site}>
          <a
            className="skipLink"
            href="#main-content"
            onClick={(event) => {
              event.preventDefault();
              document.getElementById('main-content')?.focus();
            }}
          >
            Bỏ qua đến nội dung chính
          </a>
          <BrandDefs />
          <Header />
          <main id="main-content" tabIndex={-1} className={styles.mainContent}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/kham-pha" element={<DiscoveryPage />} />
              <Route path="/combo-tuan" element={<WeeklyComboPage />} />
              <Route path="/bep/:kitchenId" element={<KitchenProfilePage />} />
              <Route path="/mon/:productId" element={<ProductDetailPage />} />
              <Route path="/gio-hang" element={<CartPage />} />
              <Route path="/xac-nhan-don" element={<CheckoutPage />} />
              <Route path="/don-hang/:orderId" element={<ConfirmationPage />} />
              <Route path="/nhan-dien" element={<BrandSystemPage />} />
              <Route path="/bep-quan-ly" element={<SellerDashboardPage />} />
              <Route path="/mo-bep" element={<SellerSignupPage />} />
              <Route path="/tai-khoan" element={<AccountPage />} />
              <Route path="/ho-tro" element={<SupportPage />} />
              <Route path="/quan-tri" element={<AdminPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CartProvider>
      </AccountProvider>
    </HashRouter>
  );
}
