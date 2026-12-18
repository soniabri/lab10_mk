import StatusView from '../components/StatusView.jsx';

export default function NotFoundPage() {
  return (
    <>
      <h1 className="page-title">Страница не найдена</h1>
      <StatusView
        kind="empty"
        title="Ошибка 404"
        description="Проверьте адрес или вернитесь к списку товаров."
        linkTo="/"
        linkLabel="Вернуться в каталог"
      />
    </>
  );
}
