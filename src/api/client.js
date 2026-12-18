function waitForResponse(signal) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(signal.reason);
      return;
    }

    function onAbort() {
      clearTimeout(timer);
      reject(signal.reason);
    }

    const timer = setTimeout(() => {
      signal.removeEventListener('abort', onAbort);
      resolve();
    }, 350);
    signal.addEventListener('abort', onAbort, { once: true });
  });
}

async function loadProducts(signal) {
  await waitForResponse(signal);
  const response = await fetch(`${import.meta.env.BASE_URL}data/products.json`, { signal });
  if (!response.ok) throw new Error('Не удалось загрузить товары.');
  return response.json();
}

export async function searchProducts(query, { signal }) {
  const products = await loadProducts(signal);
  return products.filter((product) => product.title.toLowerCase().includes(query));
}

export async function getProduct(id, { signal }) {
  const products = await loadProducts(signal);
  return products.find((product) => product.id === id) ?? null;
}
