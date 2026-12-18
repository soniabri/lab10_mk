import { Link } from 'react-router-dom';
import { categories } from '../utils/catalog.js';
import { money } from '../utils/formatters.js';
import ProductImage from './ProductImage.jsx';
import CartButton from './CartButton.jsx';
import styles from './ProductCard.module.css';

export default function ProductCard({ product, from }) {
  const href = `/product/${product.id}`;

  return (
    <article className={styles.card}>
      <Link to={href} state={{ from }} aria-label={product.title} className={styles.photoLink}>
        <ProductImage {...product} />
      </Link>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span>{categories[product.category]}</span>
          <span className={styles.rating} aria-label={`Рейтинг ${product.rating} из 5`}>
            <span aria-hidden="true">★</span> {product.rating.toLocaleString('ru-RU')}
          </span>
        </div>
        <h3><Link to={href} state={{ from }}>{product.title}</Link></h3>
        <div className={styles.bottom}>
          <strong>{money(product.price)}</strong>
          <span className={product.inStock ? styles.available : styles.unavailable}>
            {product.inStock ? 'В наличии' : 'Нет в наличии'}
          </span>
        </div>
        <CartButton className={styles.add} product={product} />
      </div>
    </article>
  );
}
