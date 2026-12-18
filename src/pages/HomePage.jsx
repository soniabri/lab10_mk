import { useCallback, useMemo } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { searchProducts } from '../api/client.js';
import FilterBar from '../components/FilterBar.jsx';
import ProductCard from '../components/ProductCard.jsx';
import StatusView from '../components/StatusView.jsx';
import { useAsyncResource } from '../hooks/useAsyncResource.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { categories, filterProducts } from '../utils/catalog.js';
import { productCount } from '../utils/formatters.js';
import { validatePriceRange } from '../utils/validators.js';
import styles from './HomePage.module.css';

export default function HomePage() {
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const categoryParam = params.get('category');
  const category = Object.hasOwn(categories, categoryParam) ? categoryParam : '';
  const min = params.get('min') ?? '';
  const max = params.get('max') ?? '';
  const inStock = params.get('stock') === '1';
  const normalizedQuery = query.trim().toLowerCase();
  const request = useMemo(() => ({ query: normalizedQuery }), [normalizedQuery]);
  const delayedRequest = useDebounce(request);
  const load = useCallback((signal) => searchProducts(delayedRequest.query, { signal }), [delayedRequest]);
  const { status, data, retry } = useAsyncResource(load, request === delayedRequest);
  const errors = validatePriceRange(min, max);
  const isRangeInvalid = Boolean(errors.min || errors.max);
  const visibleProducts = useMemo(() =>
    filterProducts(data ?? [], { category, min, max, inStock }),
  [data, category, min, max, inStock]);
  const from = { pathname: location.pathname, search: location.search };

  function changeFilter(name, value) {
    const updated = new URLSearchParams(params);
    if (value) updated.set(name, value);
    else updated.delete(name);
    setParams(updated, { replace: true });
  }

  function resetFilters() {
    const updated = new URLSearchParams();
    if (query) updated.set('q', query);
    setParams(updated, { replace: true });
  }

  return (
    <>
      <section className={styles.hero} aria-labelledby="store-title">
        <div className={styles.heroContent}>
          <p>Интернет-магазин техники</p>
          <h1 id="store-title">Всё для<br />рабочего места</h1>
          <p>Клавиатуры, звук и аксессуары для вашего стола.</p>
          <a className="button" href="#catalog">Смотреть каталог <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className={styles.catalog} id="catalog" aria-labelledby="catalog-heading">
        <div className={styles.catalogHeader}>
          <h2 id="catalog-heading">Каталог</h2>
          <div className={styles.search}>
            <input
              className="field"
              type="search"
              aria-label="Поиск по названию"
              placeholder="Поиск по названию"
              value={query}
              onChange={(event) => changeFilter('q', event.target.value)}
            />
            {query && (
              <button type="button" className="button button-secondary" onClick={() => changeFilter('q', '')}>
                Очистить
              </button>
            )}
          </div>
        </div>
        <FilterBar
          filters={{ category, min, max, inStock }}
          errors={errors}
          onChange={changeFilter}
          onReset={resetFilters}
        />
        <div className={styles.results}>
          {isRangeInvalid && <StatusView kind="empty" title="Исправьте диапазон цен" />}
          {!isRangeInvalid && status === 'idle' && <StatusView kind="idle" title="Новый запрос…" />}
          {!isRangeInvalid && status === 'loading' && <StatusView kind="loading" title="Загружаем товары…" />}
          {!isRangeInvalid && status === 'error' && (
            <StatusView kind="error" title="Не удалось загрузить каталог" onRetry={retry} />
          )}
          {!isRangeInvalid && status === 'success' && (
            <>
              <p className={styles.count} role="status">{productCount(visibleProducts.length)}</p>
              {visibleProducts.length > 0 ? (
                <div className={styles.cards}>
                  {visibleProducts.map((product) => <ProductCard key={product.id} product={product} from={from} />)}
                </div>
              ) : (
                <StatusView kind="empty" title="Товары не найдены" description="Измените запрос или сбросьте фильтры." />
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
