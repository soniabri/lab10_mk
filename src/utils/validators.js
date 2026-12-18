export function validatePriceRange(min, max) {
  const errors = {};

  for (const [name, rawValue] of [['min', min], ['max', max]]) {
    if (rawValue && (!/^\d+(?:\.\d{1,2})?$/.test(rawValue) || !Number.isFinite(Number(rawValue)))) {
      errors[name] = 'Введите неотрицательную цену.';
    }
  }

  if (!errors.min && !errors.max && min && max && Number(min) > Number(max)) {
    errors.max = 'Цена «до» должна быть не ниже цены «от».';
  }

  return errors;
}
