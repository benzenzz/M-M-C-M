import { useState } from 'react';
import { getKitchen } from '../data/demoData';
import { useCart } from '../context/CartContext';
import { CartConflictDialog } from '../components/CartComponents';

/**
 * Shared hook for adding a dish to the single-kitchen cart,
 * handling same-kitchen feedback and cross-kitchen conflict confirmation.
 */
export function useAddFlow() {
  const { addProduct, replaceWith, showToast } = useCart();
  const [conflict, setConflict] = useState(null);

  const add = (product, quantity = 1, note = '') => {
    const result = addProduct(product.id, quantity, note);
    if (result.status === 'conflict') {
      setConflict({ product, quantity, note });
      return false;
    }
    if (result.status === 'added' || result.status === 'updated') {
      const kitchenName = result.kitchen?.name ?? 'căn bếp';
      showToast(
        result.status === 'added'
          ? `Đã thêm ${product.name} vào mâm của ${kitchenName}.`
          : `Đã cập nhật ${product.name} trong mâm của ${kitchenName}.`
      );
      return true;
    }
    showToast('Món minh họa này hiện tạm hết.');
    return false;
  };

  const confirmReplace = () => {
    if (!conflict) return;
    const { product, quantity, note } = conflict;
    if (replaceWith(product.id, quantity, note)) {
      const kitchen = getKitchen(product.kitchenId);
      showToast(`Đã bắt đầu mâm mới từ ${kitchen?.name ?? 'bếp mới'} với ${product.name}.`);
    }
    setConflict(null);
  };

  const dialog = (
    <CartConflictDialog
      product={conflict?.product ?? null}
      onClose={() => setConflict(null)}
      onReplace={confirmReplace}
    />
  );

  return { add, dialog };
}
