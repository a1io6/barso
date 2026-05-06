import { ClipboardList, Package, Send } from 'lucide-react';

const steps = [
  {
    title: 'Отправьте задачу',
    description: 'Список товаров, чертеж, размеры или короткое описание проекта.',
  },
  {
    title: 'Получите комплектацию',
    description: 'Менеджер уточнит позиции, количество, совместимость и наличие.',
  },
  {
    title: 'Согласуйте поставку',
    description: 'Подберем удобный формат отгрузки со склада в Бишкеке.',
  },
];

export function PromoBanner() {
  return (
    <section id="offer" className="section bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="promo">
          <div className="promo__content">
            <div>
              <div className="promo__label">
                <ClipboardList className="h-4 w-4" />
                Заявка на расчет
              </div>
              <h2 className="promo__title">Нужна опалубка или комплектующие под проект?</h2>
              <p className="promo__description">
                Напишите в WhatsApp, приложите спецификацию или фото. BARSO подготовит подборку товаров и сориентирует по наличию.
              </p>
              <a href="https://wa.me/996509555777" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center rounded-lg bg-barsoGreen px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-white transition hover:bg-barsoGreenDark">
                Отправить заявку
                <Send className="ml-3 h-4 w-4" />
              </a>
            </div>
            <div className="grid gap-4">
              {steps.map((item) => (
                <div key={item.title} className="promo__item">
                  <div className="promo__item-icon">
                    <Package className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="promo__item-title">{item.title}</h3>
                    <p className="promo__item-text">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
