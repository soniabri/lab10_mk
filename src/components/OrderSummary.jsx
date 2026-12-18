import { useId } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { DISCOUNT_RATE, DISCOUNT_THRESHOLD, VAT_RATE } from '../utils/calculations.js';
import { money } from '../utils/formatters.js';
import styles from './OrderSummary.module.css';

export default function OrderSummary({ children }) {
  const { totals } = useCart();
  const headingId = useId();
  const { subtotal, discount, vat, total } = totals;

  return (
    <aside className={styles.summary} aria-labelledby={headingId}>
      <h2 id={headingId}>Итого по заказу</h2>
      <dl>
        <div><dt>Подытог</dt><dd>{money(subtotal)}</dd></div>
        <div><dt>Скидка {DISCOUNT_RATE * 100}%</dt><dd>{discount > 0 && '−'}{money(discount)}</dd></div>
        <div><dt>НДС {VAT_RATE * 100}%</dt><dd>{money(vat)}</dd></div>
        <div className={styles.total}><dt>К оплате</dt><dd>{money(total)}</dd></div>
      </dl>
      <p className={styles.note}>Скидка применяется от {money(DISCOUNT_THRESHOLD)}. НДС начисляется после скидки.</p>
      {children}
    </aside>
  );
}
