import { useCart } from '../context/CartContext.jsx';
import { MAX_QUANTITY } from '../utils/calculations.js';

export default function CartButton({ product, className = '' }) {
  const { items, addProduct } = useCart();
  const quantity = items.find((item) => item.productId === product.id)?.quantity ?? 0;
  const isFull = quantity >= MAX_QUANTITY;
  const label = !product.inStock ? 'Нет в наличии' : isFull ? 'Лимит в корзине' : 'В корзину';

  return (
    <button
      className={`button button-primary ${className}`}
      type="button"
      disabled={!product.inStock || isFull}
      onClick={() => addProduct(product)}
    >
      {label}{quantity > 0 && !isFull && ` · ${quantity}`}
    </button>
  );
}
