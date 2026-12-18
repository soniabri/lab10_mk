import { categories } from '../utils/catalog.js';
import styles from './FilterBar.module.css';

export default function FilterBar({ filters, errors, onChange, onReset }) {
  const { category, min, max, inStock } = filters;
  const fields = [['min', 'Цена от, ₽', min], ['max', 'Цена до, ₽', max]];

  return (
    <aside className={styles.filters} aria-labelledby="filters-heading">
      <div className={styles.heading}>
        <h3 id="filters-heading">Фильтры</h3>
        <button type="button" className={styles.reset} onClick={onReset}>Сбросить</button>
      </div>
      <label className={styles.label} htmlFor="category">Категория</label>
      <select className="field" id="category" value={category} onChange={(event) => onChange('category', event.target.value)}>
        <option value="">Все категории</option>
        {Object.entries(categories).map(([value, name]) => <option value={value} key={value}>{name}</option>)}
      </select>

      <div className={styles.prices}>
        {fields.map(([name, label, value]) => (
          <div className={styles.priceField} key={name}>
            <label className={styles.label} htmlFor={name}>{label}</label>
            <input
              className="field"
              id={name}
              inputMode="decimal"
              value={value}
              placeholder={name === 'min' ? '0' : 'Любая'}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `price-${name}-error` : undefined}
              onChange={(event) => onChange(name, event.target.value)}
            />
            {errors[name] && <p className="field-error" id={`price-${name}-error`} role="alert">{errors[name]}</p>}
          </div>
        ))}
      </div>

      <label className={styles.stock}>
        <input type="checkbox" checked={inStock} onChange={(event) => onChange('stock', event.target.checked ? '1' : '')} />
        Только в наличии
      </label>
    </aside>
  );
}
