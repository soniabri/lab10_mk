import { useCallback } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { getProduct } from '../api/client.js';
import CartButton from '../components/CartButton.jsx';
import ProductImage from '../components/ProductImage.jsx';
import StatusView from '../components/StatusView.jsx';
import { useAsyncResource } from '../hooks/useAsyncResource.js';
import { categories } from '../utils/catalog.js';
import { money } from '../utils/formatters.js';
import styles from './DetailsPage.module.css';

export default function DetailsPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const load = useCallback((signal) => getProduct(id, { signal }), [id]);
  const { status, data: product, retry } = useAsyncResource(load);
  const backTo = state?.from?.pathname === '/' ? state.from : '/';

  return (
    <>
      <button className="button button-secondary" type="button" onClick={() => navigate(backTo)}>
        <span aria-hidden="true">←</span> Назад
      </button>
      <section className={styles.wrapper} aria-label="Карточка товара">
        {status === 'loading' && <StatusView kind="loading" title="Загружаем товар…" />}
        {status === 'error' && <StatusView kind="error" title="Не удалось загрузить товар" onRetry={retry} />}
        {status === 'success' && !product && (
          <>
            <h1 className="page-title">Товар не найден</h1>
            <StatusView kind="empty" title="Проверьте адрес товара" linkTo="/" linkLabel="Вернуться в каталог" />
          </>
        )}
        {status === 'success' && product && (
          <article className={styles.product}>
            <ProductImage {...product} eager />
            <div className={styles.copy}>
              <p className={styles.category}>{categories[product.category]}</p>
              <h1 className="page-title">{product.title}</h1>
              <p className={styles.description}>{product.description}</p>
              <p className={styles.rating}>★ {product.rating.toLocaleString('ru-RU')} из 5</p>
              <p className={styles.price}>{money(product.price)}</p>
              <p className={product.inStock ? styles.available : styles.unavailable}>
                {product.inStock ? 'В наличии' : 'Нет в наличии'}
              </p>
              <div className={styles.actions}>
                <CartButton product={product} />
                <Link className="button button-secondary" to="/cart">Открыть корзину</Link>
              </div>
            </div>
          </article>
        )}
      </section>
    </>
  );
}
