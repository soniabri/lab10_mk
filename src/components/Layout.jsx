import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useCart } from '../context/CartContext.jsx';
import styles from './Layout.module.css';

export default function Layout() {
  const { pathname, hash } = useLocation();
  const { totals, storageError } = useCart();

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className={styles.layout}>
      <a className="skip-link" href="#main-content">Перейти к содержимому</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link className={styles.brand} to="/" aria-label="Интернет-магазин электроники. Главная">
            Интернет-магазин электроники
          </Link>
          <nav className={styles.navigation} aria-label="Главное меню">
            <NavLink to="/" end>Каталог</NavLink>
            <NavLink to="/cart">
              Корзина <span className={styles.count}>{totals.count}</span>
            </NavLink>
          </nav>
        </div>
      </header>
      <main className={styles.main} id="main-content" tabIndex={-1}>
        {storageError && <p className="field-error" role="status">Браузер не может сохранить корзину.</p>}
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>Магазин техники · Учебный проект 2026</div>
      </footer>
    </div>
  );
}
