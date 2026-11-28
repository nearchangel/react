export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a className="logo" href="#">Barber &amp; Co</a>
        <nav className="nav" aria-label="Основная навигация">
          <a className="nav__link" href="#">Услуги</a>
          <a className="nav__link" href="#">Мастера</a>
          <a className="nav__link" href="#">Отзывы</a>
          <a className="nav__link" href="#">Контакты</a>
          <a className="btn btn--primary btn--small" href="#">Записаться</a>
        </nav>
      </div>
    </header>
  );
}
