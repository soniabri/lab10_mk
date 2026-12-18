import { useState } from 'react';
import { Link } from 'react-router-dom';
import CheckoutForm from '../components/CheckoutForm.jsx';
import OrderSummary from '../components/OrderSummary.jsx';
import StatusView from '../components/StatusView.jsx';
import { useCart } from '../context/CartContext.jsx';
import { money } from '../utils/formatters.js';
import styles from './OrderPages.module.css';

export default function CheckoutPage() {
  const { items, totals, clearCart } = useCart();
  const [order, setOrder] = useState(null);

  function confirmOrder(draft) {
    setOrder({
      id: crypto.randomUUID().slice(0, 8).toUpperCase(),
      total: totals.total,
      deliveryType: draft.deliveryType,
    });
    clearCart();
  }

  if (order) {
    const delivery = order.deliveryType === 'courier' ? 'Курьером' : 'Самовывоз';

    return (
      <>
        <h1 className="page-title">Заказ оформлен</h1>
        <StatusView
          kind="success"
          title={`Учебный заказ № ${order.id}`}
          description={`${delivery} · ${money(order.total)}. Оплата и доставка в демонстрации не выполняются.`}
          linkTo="/"
          linkLabel="Вернуться в каталог"
        />
      </>
    );
  }

  return (
    <>
      <h1 className="page-title">Оформление заказа</h1>
      {items.length > 0 ? (
        <div className={styles.columns}>
          <CheckoutForm onOrder={confirmOrder} />
          <OrderSummary><Link className="button button-secondary" to="/cart">Вернуться в корзину</Link></OrderSummary>
        </div>
      ) : (
        <StatusView kind="empty" title="Добавьте товар в корзину" linkTo="/" linkLabel="Перейти в каталог" />
      )}
    </>
  );
}
