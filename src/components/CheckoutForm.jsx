import { useState } from 'react';
import { COMMENT_LIMIT, validateOrder } from '../utils/validators.js';
import styles from './CheckoutForm.module.css';

const initialDraft = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  deliveryType: 'courier',
  comment: '',
};

const contacts = [
  { name: 'fullName', label: 'Имя и фамилия', autoComplete: 'name', placeholder: 'Анна Смирнова' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'name@example.ru' },
  { name: 'phone', label: 'Телефон', type: 'tel', autoComplete: 'tel', placeholder: '+7 900 000-00-00' },
];

export default function CheckoutForm({ onOrder }) {
  const [draft, setDraft] = useState(initialDraft);
  const [touched, setTouched] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const errors = validateOrder(draft);
  const commentOverLimit = draft.comment.length > COMMENT_LIMIT;

  function changeField(name, value) {
    setDraft((current) => ({ ...current, [name]: value }));
  }

  function fieldError(name) {
    return (touched[name] || hasSubmitted || (name === 'comment' && commentOverLimit)) ? errors[name] : '';
  }

  function fieldProps(name, counterId) {
    const error = fieldError(name);
    const description = [error ? `checkout-${name}-error` : '', counterId].filter(Boolean).join(' ');

    return {
      id: `checkout-${name}`,
      name,
      className: 'field',
      value: draft[name],
      onChange: (event) => changeField(name, event.target.value),
      onBlur: () => setTouched((current) => ({ ...current, [name]: true })),
      'aria-invalid': Boolean(error),
      'aria-describedby': description || undefined,
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    const [firstError] = Object.keys(errors);
    if (firstError) {
      setHasSubmitted(true);
      event.currentTarget.elements.namedItem(firstError)?.focus();
      return;
    }

    onOrder({
      ...draft,
      fullName: draft.fullName.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim(),
      address: draft.deliveryType === 'courier' ? draft.address.trim() : '',
      comment: draft.comment.trim(),
    });
  }

  return (
    <form className={styles.form} noValidate onSubmit={handleSubmit}>
      <fieldset className={styles.group}>
        <legend>Контактные данные</legend>
        <div className={styles.contactFields}>
          {contacts.map(({ name, label, ...inputProps }) => (
            <div className={styles.control} key={name}>
              <label htmlFor={`checkout-${name}`}>{label}</label>
              <input {...fieldProps(name)} {...inputProps} required />
              <div className={styles.fieldMessage}>
                <ErrorMessage name={name} message={fieldError(name)} />
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.group}>
        <legend>Доставка</legend>
        <div className={styles.delivery}>
          {[['courier', 'Курьером'], ['pickup', 'Самовывоз']].map(([value, label]) => (
            <label key={value} className={styles.deliveryChoice}>
              <input
                type="radio"
                name="deliveryType"
                value={value}
                checked={draft.deliveryType === value}
                onChange={(event) => changeField('deliveryType', event.target.value)}
              />
              {label}
            </label>
          ))}
        </div>
        {draft.deliveryType === 'courier' ? (
          <div className={styles.control}>
            <label htmlFor="checkout-address">Адрес доставки</label>
            <input {...fieldProps('address')} autoComplete="street-address" placeholder="Город, улица, дом" required />
            <div className={styles.fieldMessage}>
              <ErrorMessage name="address" message={fieldError('address')} />
            </div>
          </div>
        ) : <p className={styles.help}>Адрес доставки для самовывоза не требуется.</p>}
      </fieldset>

      <div className={styles.control}>
        <label htmlFor="checkout-comment">Комментарий к заказу <span className={styles.optional}>по желанию</span></label>
        <textarea {...fieldProps('comment', 'comment-counter')} rows={3} />
        <div className={styles.commentMeta}>
          <ErrorMessage name="comment" message={fieldError('comment')} />
          <span id="comment-counter" className={commentOverLimit ? 'field-error' : ''}>
            {draft.comment.length} / {COMMENT_LIMIT}
          </span>
        </div>
      </div>
      <button className="button button-primary" type="submit" disabled={commentOverLimit}>Подтвердить заказ</button>
    </form>
  );
}

function ErrorMessage({ name, message }) {
  if (!message) return null;
  return <p id={`checkout-${name}-error`} role="alert" className="field-error">{message}</p>;
}
