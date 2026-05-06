import { motion } from 'framer-motion';
import { Building2, MapPin, Package, Ruler } from 'lucide-react';

const facts = [
  { label: 'Позиции в каталоге', value: '49', icon: Package },
  { label: 'Город', value: 'Бишкек', icon: MapPin },
  { label: 'Подбор под проект', value: 'Да', icon: Ruler },
  { label: 'Формат', value: 'B2B', icon: Building2 },
];

export function AboutSection() {
  return (
    <section id="about" className="section bg-white text-charcoal">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <span className="section__heading-label">О компании</span>
            <h2 className="section__heading-title">BARSO поставляет оборудование для монолитных и инфраструктурных работ</h2>
            <p className="section__heading-description">
              Компания работает со строительными организациями, подрядчиками и снабженцами: помогает закрывать потребности по опалубке, стойкам, люкам, крепежу и расходным материалам.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
              На первом этапе можно отправить чертежи или список позиций в WhatsApp. Менеджер уточнит размеры, комплектацию и сроки поставки.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {facts.map(({ label, value, icon: Icon }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-lg border border-slate-200 bg-slate-50 p-6"
              >
                <Icon className="h-6 w-6 text-barsoGreen" />
                <div className="mt-5 text-2xl font-black text-charcoal">{value}</div>
                <div className="mt-2 text-sm font-semibold text-slate-500">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
