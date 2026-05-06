import { ArrowRight, CheckCircle2, Factory, PackageCheck, PhoneCall } from 'lucide-react';

const featuredProducts = ['Опалубка', 'Телескопические стойки', 'Чугунные люки', 'Тайроты и гайки', 'Строительные леса'];

export function HeroSection() {
  return (
    <section className="hero bg-white text-charcoal" id="top">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-20">
        <div className="space-y-7">
          <div className="inline-flex items-center gap-3 rounded-lg border border-barsoGreen/25 bg-barsoGreen/10 px-4 py-2 text-sm font-semibold text-barsoGreen">
            <Factory className="h-4 w-4" />
            Производство и поставка строительного оборудования
          </div>
          <div>
            <h1 className="max-w-3xl text-4xl font-black leading-tight text-charcoal sm:text-5xl lg:text-6xl">
              BARSO
            </h1>
            <p className="mt-4 max-w-2xl text-xl font-semibold leading-8 text-slate-800">
              Опалубка, стойки, люки и комплектующие для строительных проектов в Кыргызстане.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
              Помогаем подобрать систему под чертежи, собрать спецификацию и быстро отправить продукцию со склада в Бишкеке.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#products" className="inline-flex items-center justify-center rounded-lg bg-barsoGreen px-6 py-4 text-sm font-semibold uppercase tracking-[0.1em] text-white transition hover:bg-barsoGreenDark">
              Смотреть каталог
              <ArrowRight className="ml-3 h-5 w-5" />
            </a>
            <a href="tel:+996509555777" className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-4 text-sm font-semibold uppercase tracking-[0.1em] text-charcoal transition hover:border-barsoGreen hover:text-barsoGreen">
              <PhoneCall className="mr-3 h-5 w-5" />
              Позвонить
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {['Склад в Бишкеке', '49 позиций в каталоге', 'Расчет проекта'].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">
                <CheckCircle2 className="h-5 w-5 flex-none text-barsoGreen" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="hero-panel">
          <div className="hero-panel__visual" aria-hidden="true">
            <div className="formwork formwork--back" />
            <div className="formwork formwork--front" />
            <div className="brace brace--left" />
            <div className="brace brace--right" />
          </div>
          <div className="hero-panel__content">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-barsoGreen">Каталог Barso</p>
                <h2 className="mt-2 text-2xl font-bold text-charcoal">Вся продукция</h2>
              </div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-barsoGreen text-white">
                <PackageCheck className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-6 grid gap-3">
              {featuredProducts.map((item) => (
                <a key={item} href="#products" className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-barsoGreen hover:text-barsoGreen">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
