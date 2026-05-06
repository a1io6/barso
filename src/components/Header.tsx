import { Clock, Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';

const navigation = [
  { label: 'Каталог', href: '#products' },
  { label: 'О нас', href: '#about' },
  { label: 'Преимущества', href: '#advantages' },
  { label: 'Контакты', href: '#contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="header fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="hidden border-b border-slate-100 bg-slate-950 text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-sm">
          <span className="inline-flex items-center gap-2 text-slate-300">
            <Clock className="h-4 w-4 text-barsoGreen" />
            Пн.-Сб.: с 9:00 до 18:00
          </span>
          <a href="tel:+996509555777" className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-barsoGreen">
            <Phone className="h-4 w-4" />
            +996 509 555 777
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6">
        <a href="#top" className="inline-flex items-center gap-3 text-xl font-black uppercase text-charcoal" aria-label="BARSO">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-barsoGreen text-white">B</span>
          BARSO
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-600 transition hover:text-barsoGreen">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="https://wa.me/996509555777" target="_blank" rel="noreferrer" className="hidden rounded-lg bg-barsoGreen px-5 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-white transition hover:bg-barsoGreenDark md:inline-flex">
            Рассчитать проект
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-charcoal transition hover:border-barsoGreen hover:text-barsoGreen md:hidden"
            onClick={() => setMobileOpen((current) => !current)}
            aria-label="Открыть меню"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="flex flex-col gap-1 px-5 py-4">
            {navigation.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-4 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-slate-700 transition hover:bg-barsoGreen/10 hover:text-barsoGreen"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="https://wa.me/996509555777" target="_blank" rel="noreferrer" className="mt-3 rounded-lg bg-barsoGreen px-4 py-3 text-center text-sm font-semibold uppercase text-white transition hover:bg-barsoGreenDark">
              Рассчитать проект
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
