import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { calculateCart, MAX_QUANTITY } from '../utils/calculations.js';

const STORAGE_KEY = 'focus-shop-cart-v1';
const CartContext = createContext(null);

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    if (!Array.isArray(saved)) return [];

    const entries = saved.filter((item) =>
      item && typeof item.productId === 'string' && typeof item.title === 'string' &&
      Number.isFinite(item.price) && item.price >= 0 &&
      Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= MAX_QUANTITY,
    );
    return [...new Map(entries.map((item) => [item.productId, item])).values()];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readCart());
  const [storageError, setStorageError] = useState(false);
  const totals = useMemo(() => calculateCart(items), [items]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [items]);

  function addProduct(product) {
    if (!product.inStock) return;

    setItems((current) => {
      if (current.some((item) => item.productId === product.id)) {
        return current.map((item) => item.productId === product.id
          ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QUANTITY) }
          : item);
      }

      const { id: productId, title, price, image, imageTile } = product;
      return [...current, { productId, title, price, image, imageTile, quantity: 1 }];
    });
  }

  function changeQuantity(productId, delta) {
    setItems((current) => current.map((item) => item.productId === productId
      ? { ...item, quantity: Math.max(1, Math.min(item.quantity + delta, MAX_QUANTITY)) }
      : item));
  }

  function removeItem(productId) {
    setItems((current) => current.filter((item) => item.productId !== productId));
  }

  function clearCart() {
    setItems([]);
  }

  return (
    <CartContext.Provider value={{ items, totals, storageError, addProduct, changeQuantity, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart нужно вызывать внутри CartProvider.');
  return value;
}
