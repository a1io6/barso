import { CheckCircle2, FileText, Globe2, ShieldCheck } from 'lucide-react';

const advantages = [
  { title: 'Подбор комплекта под чертежи', Icon: FileText },
  { title: 'Понятные условия для подрядчиков', Icon: CheckCircle2 },
  { title: 'Поставка по Бишкеку и регионам', Icon: Globe2 },
  { title: 'Контроль качества продукции', Icon: ShieldCheck },
];

export function AdvantagesSection() {
  return (
    <section id="advantages" className="section bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="section__heading">
          <span className="section__heading-label text-barsoGreen">Преимущества</span>
          <h2 className="section__heading-title text-white">Что важно для строительной закупки</h2>
          <p className="section__heading-description text-slate-300">
            Быстрое согласование, актуальный склад, помощь с комплектацией и прямой контакт с менеджером без лишней бюрократии.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map(({ title, Icon }) => (
            <article key={title} className="rounded-lg border border-white/10 bg-white/5 p-6">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-barsoGreen/15 text-barsoGreen">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold leading-7 text-white">{title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
