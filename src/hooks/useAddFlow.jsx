import { useState } from 'react';
import { getKitchen, money } from '../data/demoData';
import { useCart } from '../context/CartContext';
import { CartConflictDialog } from '../components/CartComponents';
import { Dialog } from '../components/DesignSystem';
import { DishOptions } from '../components/DishOptions';

/**
 * Shared hook for adding a dish to the single-kitchen cart,
 * handling same-kitchen feedback and cross-kitchen conflict confirmation.
 * `add` puts a dish in straight away; `choose` (dish cards) first asks for portions, taste and a note.
 */
export function useAddFlow() {
  const { addProduct, replaceWith, showToast } = useCart();
  const [conflict, setConflict] = useState(null);
  const [choosing, setChoosing] = useState(null);

  const add = (product, quantity = 1, note = '', addOns = []) => {
    const result = addProduct(product.id, quantity, note, addOns);
    if (result.status === 'conflict') {
      setConflict({ product, quantity, note, addOns });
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
    showToast('Món này hiện tạm hết.');
    return false;
  };

  const confirmReplace = () => {
    if (!conflict) return;
    const { product, quantity, note, addOns } = conflict;
    if (replaceWith(product.id, quantity, note, addOns)) {
      const kitchen = getKitchen(product.kitchenId);
      showToast(`Đã bắt đầu mâm mới từ ${kitchen?.name ?? 'bếp mới'} với ${product.name}.`);
    }
    setConflict(null);
  };

  const dialog = (
    <>
      <Dialog open={Boolean(choosing)} title={choosing?.name ?? ''} onClose={() => setChoosing(null)} id="dish-options">
        {choosing && (
          <>
            <p>
              {getKitchen(choosing.kitchenId)?.name} · {money(choosing.priceVnd)} / phần
            </p>
            <DishOptions
              product={choosing}
              idPrefix="dish-options"
              onSubmit={(quantity, note, addOns) => {
                const product = choosing;
                setChoosing(null);
                add(product, quantity, note, addOns);
              }}
            />
          </>
        )}
      </Dialog>
      <CartConflictDialog
        product={conflict?.product ?? null}
        onClose={() => setConflict(null)}
        onReplace={confirmReplace}
      />
    </>
  );

  return { add, choose: setChoosing, dialog };
}
