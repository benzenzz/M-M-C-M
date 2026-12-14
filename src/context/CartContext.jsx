import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { addOnsVnd, cleanAddOns, getKitchen, getProduct, lineKey } from '../data/demoData';

const CartContext = createContext(null);
const STORAGE_KEY = 'mam-nha-demo-cart-v1';

const emptyCart = { kitchenId: null, items: [] };

/**
 * Reads and reconciles cart data from localStorage.
 * Drops invalid or unavailable items and records a notice if reconciliation occurred.
 */
function readValidatedCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { cart: emptyCart, reconciledCount: 0 };
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.items)) return { cart: emptyCart, reconciledCount: 0 };

    const validItems = [];
    let kitchenId = typeof parsed.kitchenId === 'string' ? parsed.kitchenId : null;
    let reconciledCount = 0;

    for (const item of parsed.items) {
      const product = item && typeof item.productId === 'string' ? getProduct(item.productId) : null;
      const qty = Number(item?.quantity);
      if (!product || !product.isAvailable || !Number.isInteger(qty) || qty < 1) {
        reconciledCount += 1;
        continue;
      }
      if (!kitchenId) kitchenId = product.kitchenId;
      if (product.kitchenId !== kitchenId) {
        reconciledCount += 1;
        continue;
      }
      validItems.push({
        productId: product.id,
        kitchenId: product.kitchenId,
        quantity: Math.min(qty, 99),
        note: typeof item.note === 'string' ? item.note.slice(0, 240) : '',
        addOns: product.days ? [] : cleanAddOns(item.addOns),
      });
    }

    return {
      cart: validItems.length ? { kitchenId: validItems[0].kitchenId, items: validItems } : emptyCart,
      reconciledCount,
    };
  } catch {
    return { cart: emptyCart, reconciledCount: 0 };
  }
}

export function CartProvider({ children }) {
  const initial = useMemo(() => readValidatedCart(), []);
  const [cart, setCart] = useState(initial.cart);
  const [reconciledNotice, setReconciledNotice] = useState(
    initial.reconciledCount > 0
      ? 'Một số món không còn khả dụng đã được gỡ khỏi mâm trước đó.'
      : ''
  );
  const [toastMessage, setToastMessage] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* Ignore storage quota errors in restricted browsers */
    }
  }, [cart]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToastMessage(''), 4200);
  }, []);

  const dismissToast = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToastMessage('');
  }, []);

  const addProduct = useCallback((productId, quantity = 1, note = '', addOns = []) => {
    const product = getProduct(productId);
    if (!product || !product.isAvailable) return { status: 'unavailable', product };
    const line = { productId, addOns: product.days ? [] : cleanAddOns(addOns) };
    const key = lineKey(line);

    const safeQty = Math.max(1, Math.min(99, Number(quantity) || 1));
    const cleanNote = typeof note === 'string' ? note.trim().slice(0, 240) : '';

    if (cart.kitchenId && cart.kitchenId !== product.kitchenId) {
      return {
        status: 'conflict',
        product,
        existingKitchen: getKitchen(cart.kitchenId),
      };
    }

    const hadExisting = cart.items.some((item) => lineKey(item) === key);
    setCart((current) => {
      const existing = current.items.find((item) => lineKey(item) === key);
      const items = existing
        ? current.items.map((item) =>
            lineKey(item) === key
              ? {
                  ...item,
                  quantity: Math.min(99, item.quantity + safeQty),
                  note: cleanNote || item.note,
                }
              : item
          )
        : [
            ...current.items,
            { ...line, kitchenId: product.kitchenId, quantity: safeQty, note: cleanNote },
          ];
      return { kitchenId: product.kitchenId, items };
    });

    return {
      status: hadExisting ? 'updated' : 'added',
      product,
      kitchen: getKitchen(product.kitchenId),
    };
  }, [cart.items, cart.kitchenId]);

  const replaceWith = useCallback((productId, quantity = 1, note = '', addOns = []) => {
    const product = getProduct(productId);
    if (!product || !product.isAvailable) return false;
    const safeQty = Math.max(1, Math.min(99, Number(quantity) || 1));
    const cleanNote = typeof note === 'string' ? note.trim().slice(0, 240) : '';
    setCart({
      kitchenId: product.kitchenId,
      items: [
        {
          productId,
          addOns: product.days ? [] : cleanAddOns(addOns),
          kitchenId: product.kitchenId,
          quantity: safeQty,
          note: cleanNote,
        },
      ],
    });
    return true;
  }, []);

  /** `key` is the line's lineKey(): dish + add-ons. */
  const updateQuantity = useCallback((key, quantity) => {
    setCart((current) => {
      const items =
        quantity < 1
          ? current.items.filter((item) => lineKey(item) !== key)
          : current.items.map((item) =>
              lineKey(item) === key ? { ...item, quantity: Math.min(99, quantity) } : item
            );
      return { kitchenId: items[0]?.kitchenId ?? null, items };
    });
  }, []);

  const updateNote = useCallback((key, note) => {
    const cleanNote = typeof note === 'string' ? note.slice(0, 240) : '';
    setCart((current) => ({
      ...current,
      items: current.items.map((item) =>
        lineKey(item) === key ? { ...item, note: cleanNote } : item
      ),
    }));
  }, []);

  const clearCart = useCallback(() => {
    setCart(emptyCart);
  }, []);

  const subtotal = useMemo(
    () =>
      cart.items.reduce(
        (total, item) =>
          total + ((getProduct(item.productId)?.priceVnd ?? 0) + addOnsVnd(item.addOns)) * item.quantity,
        0
      ),
    [cart.items]
  );

  const itemCount = useMemo(
    () => cart.items.reduce((total, item) => total + item.quantity, 0),
    [cart.items]
  );

  const activeKitchen = useMemo(
    () => (cart.kitchenId ? getKitchen(cart.kitchenId) : null),
    [cart.kitchenId]
  );

  const value = useMemo(
    () => ({
      cart,
      activeKitchen,
      itemCount,
      subtotal,
      addProduct,
      replaceWith,
      updateQuantity,
      updateNote,
      clearCart,
      reconciledNotice,
      dismissReconciledNotice: () => setReconciledNotice(''),
      toastMessage,
      showToast,
      dismissToast,
    }),
    [
      cart,
      activeKitchen,
      itemCount,
      subtotal,
      addProduct,
      replaceWith,
      updateQuantity,
      updateNote,
      clearCart,
      reconciledNotice,
      toastMessage,
      showToast,
      dismissToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
