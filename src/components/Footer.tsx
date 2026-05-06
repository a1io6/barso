import { Instagram, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 py-16 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="footer__grid">
          <div>
            <span className="section__heading-label text-barsoGreen">Контакты</span>
            <h2 className="footer__title text-white">Ваш успех - наша цель!</h2>
            <p className="footer__text">
              BARSO принимает заявки на расчет проекта, поставку товаров из каталога и консультацию по комплектации.
            </p>
          </div>
          <div className="footer__card">
            <div className="footer__item">
              <MapPin className="h-5 w-5 text-barsoGreen" />
              <span>Бишкек, ул. Фучика 9Б</span>
            </div>
            <div className="footer__item">
              <Phone className="h-5 w-5 text-barsoGreen" />
              <a href="tel:+996509555777" className="footer__link">
                +996 509 555 777
              </a>
            </div>
            <div className="footer__item">
              <Mail className="h-5 w-5 text-barsoGreen" />
              <a href="mailto:barsopro@gmail.com" className="footer__link">
                barsopro@gmail.com
              </a>
            </div>
            <div className="footer__item">
              <Instagram className="h-5 w-5 text-barsoGreen" />
              <a href="https://instagram.com/barso_kg" target="_blank" rel="noreferrer" className="footer__link">
                @barso_kg
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
