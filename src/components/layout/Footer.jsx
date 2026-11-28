export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">

          <div className="footer__col">
            <a className="logo logo--light" href="#">Barber &amp; Co</a>
            <p className="footer__text">
              Классические стрижки, уход за бородой и атмосфера, куда хочется возвращаться.
            </p>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Контакты</h3>
            <p className="footer__row">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8 1.5a4.5 4.5 0 0 0-4.5 4.5c0 3.2 4.5 8 4.5 8s4.5-4.8 4.5-8A4.5 4.5 0 0 0 8 1.5z" fill="none" stroke="currentColor" strokeWidth="1.3" />
                <circle cx="8" cy="6" r="1.6" fill="none" stroke="currentColor" strokeWidth="1.3" />
              </svg>
              ул. Садовая, 15, Москва
            </p>
            <a className="footer__phone" href="tel:+74951234567">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3.2 2h2.2l1 3-1.4 1c.7 1.4 1.8 2.5 3.2 3.2l1-1.4 3 1v2.2c0 .6-.5 1-1 1C6.7 13 3 9.3 2.2 3c0-.5.4-1 1-1z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
              </svg>
              +7 (495) 123-45-67
            </a>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">Режим работы</h3>
            <p className="footer__hours">Пн–Пт: 9:00 – 21:00</p>
            <p className="footer__hours">Сб–Вс: 10:00 – 19:00</p>
          </div>

        </div>

        <div className="footer__bottom">
          <span>© 2026. Все права защищены.</span>
          <a className="footer__link" href="#">Политика конфиденциальности</a>
        </div>
      </div>
    </footer>
  );
}
