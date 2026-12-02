import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getProduct } from '../data/demoData';

const CartContext = createContext(null);
const STORAGE_KEY = 'mam-nha-demo-cart-v1';

const emptyCart = { kitchenId: null, items: [] };
const readCart = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (parsed && (parsed.kitchenId === null || typeof parsed.kitchenId === 'string') && Array.isArray(parsed.items)) return parsed;
  } catch { /* cleared below */ }
  return emptyCart;
};

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readCart);
  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)), [cart]);

  const addProduct = (productId, quantity = 1, note = '') => {
    const product = getProduct(productId);
    if (!product || !product.isAvailable) return { status: 'unavailable' };
    if (cart.kitchenId && cart.kitchenId !== product.kitchenId) return { status: 'conflict', product };
    setCart((current) => {
      const existing = current.items.find((item) => item.productId === productId);
      const items = existing
        ? current.items.map((item) => item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item)
        : [...current.items, { productId, kitchenId: product.kitchenId, quantity, note }];
      return { kitchenId: product.kitchenId, items };
    });
    return { status: 'added', product };
  };
  const replaceWith = (productId, quantity = 1, note = '') => {
    const product = getProduct(productId);
    if (!product || !product.isAvailable) return;
    setCart({ kitchenId: product.kitchenId, items: [{ productId, kitchenId: product.kitchenId, quantity, note }] });
  };
  const updateQuantity = (productId, quantity) => setCart((current) => {
    const items = quantity < 1 ? current.items.filter((item) => item.productId !== productId) : current.items.map((item) => item.productId === productId ? { ...item, quantity } : item);
    return { kitchenId: items[0]?.kitchenId ?? null, items };
  });
  const clearCart = () => setCart(emptyCart);
  const subtotal = cart.items.reduce((total, item) => total + (getProduct(item.productId)?.priceVnd ?? 0) * item.quantity, 0);
  const value = useMemo(() => ({ cart, addProduct, replaceWith, updateQuantity, clearCart, subtotal }), [cart, subtotal]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
