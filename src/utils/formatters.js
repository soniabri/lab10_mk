export function money(value) {
  const digits = Number.isInteger(value) ? 0 : 2;
  return `${value.toLocaleString('ru-RU', { minimumFractionDigits: digits, maximumFractionDigits: digits })} ₽`;
}

export function productCount(value) {
  const forms = { one: 'товар', few: 'товара', many: 'товаров', other: 'товара' };
  return `${value} ${forms[new Intl.PluralRules('ru-RU').select(value)]}`;
}
