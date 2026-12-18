export const categories = {
  input: 'Клавиатуры и мыши',
  audio: 'Аудио',
  accessories: 'Аксессуары',
};

export function filterProducts(products, { category, min, max, inStock }) {
  return products.filter((product) =>
    (!category || product.category === category) &&
    (!min || product.price >= Number(min)) &&
    (!max || product.price <= Number(max)) &&
    (!inStock || product.inStock),
  );
}
