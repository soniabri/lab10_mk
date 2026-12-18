import { Link } from 'react-router-dom';
import OrderSummary from '../components/OrderSummary.jsx';
import ProductImage from '../components/ProductImage.jsx';
import StatusView from '../components/StatusView.jsx';
import { useCart } from '../context/CartContext.jsx';
import { MAX_QUANTITY } from '../utils/calculations.js';
import { money, productCount } from '../utils/formatters.js';
import styles from './OrderPages.module.css';

export default function CartPage() {
  const { items, totals, changeQuantity, removeItem, clearCart } = useCart();

  return (
    <>
      <h1 className="page-title">Корзина</h1>
      {items.length === 0 ? (
        <StatusView kind="empty" title="Корзина пока пуста" linkTo="/" linkLabel="Перейти в каталог" />
      ) : (
        <div className={styles.columns}>
          <section aria-label="Товары в корзине">
            <div className={styles.listHeader}>
              <p role="status">{productCount(totals.count)}</p>
              <button type="button" className="button button-secondary" onClick={clearCart}>Очистить корзину</button>
            </div>
            <ul className={styles.items}>
              {items.map((item) => (
                <li className={styles.item} key={item.productId}>
                  <div className={styles.thumbnail}><ProductImage {...item} /></div>
                  <div className={styles.itemCopy}>
                    <Link to={`/product/${item.productId}`}>{item.title}</Link>
                    <span>{money(item.price)} за шт.</span>
                  </div>
                  <div className={styles.quantity} role="group" aria-label={`Количество: ${item.title}`}>
                    <button
                      className="button button-secondary"
                      type="button"
                      aria-label={`Уменьшить количество: ${item.title}`}
                      disabled={item.quantity <= 1}
                      onClick={() => changeQuantity(item.productId, -1)}
                    >−</button>
                    <span aria-live="polite">{item.quantity}</span>
                    <button
                      className="button button-secondary"
                      type="button"
                      aria-label={`Увеличить количество: ${item.title}`}
                      disabled={item.quantity >= MAX_QUANTITY}
                      onClick={() => changeQuantity(item.productId, 1)}
                    >+</button>
                  </div>
                  <div className={styles.lineEnd}>
                    <strong>{money(item.price * item.quantity)}</strong>
                    <button className={styles.remove} type="button" onClick={() => removeItem(item.productId)}>Удалить</button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <OrderSummary><Link className="button button-primary" to="/checkout">Оформить заказ</Link></OrderSummary>
        </div>
      )}
    </>
  );
}
