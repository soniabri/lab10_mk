export function priceValue(rawValue) {
  return Number(rawValue.replace(',', '.'));
}

export function validatePriceRange(min, max) {
  const errors = {};

  for (const [name, rawValue] of [['min', min], ['max', max]]) {
    if (rawValue && (!/^\d+(?:[.,]\d{1,2})?$/.test(rawValue) || !Number.isFinite(priceValue(rawValue)))) {
      errors[name] = 'Введите неотрицательную цену.';
    }
  }

  if (!errors.min && !errors.max && min && max && priceValue(min) > priceValue(max)) {
    errors.max = 'Цена «до» должна быть не ниже цены «от».';
  }

  return errors;
}

export const COMMENT_LIMIT = 200;

export function validateOrder(draft) {
  const errors = {};

  if (draft.fullName.trim().split(/\s+/).length < 2) {
    errors.fullName = 'Введите имя и фамилию.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
    errors.email = 'Введите email в формате name@example.ru.';
  }

  const phone = draft.phone.trim();
  const digits = phone.replace(/\D/g, '');
  if (!/^\+?[\d\s()-]+$/.test(phone) || digits.length < 10 || digits.length > 15) {
    errors.phone = 'Введите номер телефона из 10–15 цифр.';
  }

  if (draft.deliveryType === 'courier' && draft.address.trim().length < 5) {
    errors.address = 'Укажите город, улицу и номер дома.';
  }
  if (draft.comment.length > COMMENT_LIMIT) {
    errors.comment = `Комментарий может содержать до ${COMMENT_LIMIT} символов.`;
  }

  return errors;
}
