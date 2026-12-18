# Фокус — интернет-магазин техники, вариант 1

Учебный SPA-проект для лабораторной работы № 10. В каталоге можно найти товары для рабочего места, применить фильтры и открыть страницу товара. Корзина сохраняется в браузере, а оформление показывает подтверждение учебного заказа.

## Запуск в VS Code

Открой папку `focus-shop-lab10` и выполни в её терминале:

```powershell
npm.cmd ci
npm.cmd run dev
```

Открой адрес из строки `Local`. Обычно это http://127.0.0.1:5175.

При переносе из опубликованного репозитория сначала выполни `git clone <URL-репозитория>` и открой полученную папку. После распаковки ZIP проект можно запустить теми же командами. Файл `.env` не требуется.

```powershell
npm.cmd run lint
npm.cmd run build
```

Для хостинга сборки `dist/` настрой выдачу `index.html` для клиентских маршрутов, например для прямого входа на `/product/key-65`.

## Стек

- React и React DOM 19.3.1, JavaScript ES2023+, Context API.
- Vite 6.4.6 и @vitejs/plugin-react 4.7.0.
- React Router DOM 7.18.7, CSS Modules, CSS Grid, Flexbox.
- Oxlint 1.97.0, Git. Для установки зависимостей подходит Node.js 22.12 или новее.

## Маршруты

| Адрес | Возможности |
|---|---|
| `/` | Каталог, живой поиск, фильтры категории, цены и наличия |
| `/product/:id` | Детали товара, добавление в корзину, возврат к каталогу с прежними фильтрами |
| `/cart` | Количество, удаление одной позиции, очистка и сводка стоимости |
| `/checkout` | Оформление заказа с проверкой полей и подтверждением |
| `*` | Страница 404 со ссылкой на каталог |

Скидка 10% применяется при подытоге от 15 000 ₽. Учебный НДС 20% начисляется на сумму после скидки. Например, для двух клавиатур Key 65 и одной мыши Arc Wireless подытог составляет 19 170 ₽, скидка — 1 917 ₽, НДС — 3 450,60 ₽, итог — 20 703,60 ₽.

## Структура

- `src/pages` — страницы маршрутов. `src/App.jsx` связывает их с URL, а `src/main.jsx` подключает роутер и провайдер.
- `src/components` — макет, фильтры, карточки, формы и состояния загрузки.
- `src/context` — корзина, операции над позициями и сохранение в `localStorage`.
- `src/hooks` — задержка поиска 300 мс и загрузка с отменой.
- `src/utils` — фильтрация, проверка ввода, расчёт стоимости и форматирование.
- `src/api` — загрузка локального каталога и товара по ID.
- `public` — каталог, изображения и SVG-заглушка.

## Данные и ограничения

Mock API использует `fetch` для чтения `public/data/products.json` с задержкой 350 мс. Приложение работает локально после установки зависимостей. При ошибке загрузки на экране есть кнопка «Повторить». В учебном заказе оплата и отправка данных отсутствуют.

Чтобы сбросить сохранённую корзину, нажми «Очистить корзину» или удали ключ `focus-shop-cart-v1` в разделе **Application → Local Storage** инструментов разработчика.

См. [разбор вопросов к защите](DEFENSE.md).

## Изображения

Фотографии вымышленных товаров созданы встроенным инструментом ImageGen и сохранены в проекте. [Баннер](public/images/hero.png) и [лист фотографий каталога](public/images/catalog.png) используются локально.

<details>
<summary>Промпты ImageGen</summary>

**Баннер.** Generate a wide website hero photograph (3:2) for the right side of a modern Russian desk-tech storefront. High-end photoreal editorial still life, cool cobalt and lavender monochrome studio sweep backdrop and tabletop. Clean black compact mechanical keyboard diagonally in foreground, charcoal over-ear headphones resting behind it, black wireless mouse at right, concentrated toward center-right, dramatic soft evening light and real tactile materials. Graphic art direction, cool electric blue, no people, no text, no marks or lettering, no logo. The objects must remain visible in a wide 16:9 crop. Strong blue backdrop around every edge.

**Каталог.** Generate a photoreal ecommerce product photography contact sheet, landscape 3:2, strictly six perfectly equal square tiles in a 3-column by 2-row seamless rectangular grid with no borders, no gutters, no outlines, no type. Each unique product is completely inside and centered in its own tile with generous blank margins. Top row left: graphite compact mechanical keyboard at three-quarter angle on pale lavender; top middle: black wireless ergonomic mouse on cool ivory; top right: cream over-ear headphones standing upright on muted light lavender. Bottom row left: matte black portable rectangular bluetooth speaker on pale blue; bottom middle: cobalt adjustable modern desk lamp on warm pale lavender; bottom right: silver aluminum foldable laptop stand on cool gray. Each cell has the same high-end editorial studio lighting, realistic tactile material detail and gentle product contact shadows. Each object separate, no collages within cells, precisely equal tile sizes, no labels, no text, no logos.

</details>
