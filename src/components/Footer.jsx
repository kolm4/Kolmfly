import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__grid">
            <div className="footer__col">
              <div className="footer__title">КАТАЛОГ</div>
              <nav className="footer__links">
                <Link to="/catalog/aktsiya">Акция</Link>
                <Link to="/catalog/new">Новинки</Link>
                <Link to="/catalog/verkhnyaya_odezhda">Верхняя одежда</Link>
                <Link to="/catalog/platja">Платья</Link>
              </nav>
            </div>
            <div className="footer__col">
              <div className="footer__title">КОМПАНИЯ</div>
              <nav className="footer__links">
                <Link to="/page/about">О компании</Link>
                <Link to="/page/contacts">Контакты</Link>
                <Link to="/page/certificates">Сертификаты соответствия</Link>
                <Link to="/page/oferta">Оферта</Link>
                <Link to="/page/privacy">Политика конфиденциальности</Link>
                <Link to="/page/consent">Согласие на обработку данных</Link>
              </nav>
            </div>
            <div className="footer__col">
              <div className="footer__title">ИНФОРМАЦИЯ</div>
              <nav className="footer__links">
                <Link to="/page/payment">Условия оплаты</Link>
                <Link to="/page/dolyami">Долями — оплата частями</Link>
                <Link to="/page/delivery">Условия доставки</Link>
                <Link to="/page/how-order">Как оформить заказ</Link>
                <Link to="/page/returns">Возврат и обмен</Link>
                <Link to="/page/sizes">Таблица размеров</Link>
                <Link to="/page/discounts">Система скидок</Link>
                <Link to="/page/faq">Часто задаваемые вопросы</Link>
              </nav>
            </div>
            <div className="footer__col">
              <div className="footer__title">СОТРУДНИЧЕСТВО</div>
              <nav className="footer__links">
                <Link to="/page/partners-shops">Интернет-магазинам</Link>
                <Link to="/page/partners-sp">Организаторам СП</Link>
                <Link to="/page/partners-retail">Розничным клиентам</Link>
                <Link to="/page/partners-wholesale">Оптовым клиентам</Link>
              </nav>
            </div>
            <div className="footer__col footer__col--contacts">
              <div className="footer__contact-row">
                <span className="footer__ico" aria-hidden>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
                </span>
                <div>
                  <a href="tel:+74996539747" className="footer__phone">+7 (499) 653-9747</a>
                  <div className="footer__order-call">ЗАКАЗАТЬ ЗВОНОК</div>
                </div>
              </div>
              <div className="footer__contact-row">
                <span className="footer__ico" aria-hidden>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </span>
                <a href="mailto:info@fly-line.ru">info@fly-line.ru</a>
              </div>
              <div className="footer__contact-row">
                <span className="footer__ico" aria-hidden>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                <span>г. Новосибирск, пр. К. Маркса, 47/1</span>
              </div>
              <a href="https://vk.com/club157349096" target="_blank" rel="nofollow noopener" className="footer__vk" title="Вконтакте">
                <span className="footer__vk-logo">VK</span>
              </a>
            </div>
          </div>
        </div>
        <div className="footer__line" />
        <div className="footer__bottom">
          <div className="footer__bottom-inner">
            <div className="footer__copy">2026 © ООО «Флай» — бренд женской одежды FLY</div>
            <div className="footer__pays">
              <span className="footer__pay-dot" aria-hidden />
              <span className="footer__pay-dot" aria-hidden />
              <span className="footer__pay-dot" aria-hidden />
              <span className="footer__pay-label">VISA</span>
              <span className="footer__pay-label">МИР</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
