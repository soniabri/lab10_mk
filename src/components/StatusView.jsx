import { Link } from 'react-router-dom';
import styles from './StatusView.module.css';

export default function StatusView({ kind, title, description, onRetry, linkTo, linkLabel }) {
  const role = kind === 'error' ? 'alert' : 'status';

  return (
    <div className={styles.status} data-kind={kind}>
      <div role={role} aria-busy={kind === 'loading'}>
        {kind === 'loading' && <span className={styles.spinner} aria-hidden="true" />}
        <p className={styles.title}>{title}</p>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {onRetry && <button className="button button-secondary" type="button" onClick={onRetry}>Повторить</button>}
      {linkTo && <Link className="button button-primary" to={linkTo}>{linkLabel}</Link>}
    </div>
  );
}
