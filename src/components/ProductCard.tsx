import { ArrowUpRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  title: string;
  subtitle: string;
  description: string;
  items: string[];
  icon: LucideIcon;
}

export function ProductCard({ title, subtitle, description, items, icon: Icon }: ProductCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="group rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:border-barsoGreen/40 hover:shadow-soft"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-barsoGreen/10 text-barsoGreen">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-charcoal">{title}</h3>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{subtitle}</p>
          </div>
        </div>
        <ArrowUpRight className="h-5 w-5 flex-none text-slate-400 transition group-hover:text-barsoGreen" />
      </div>
      <p className="mt-5 min-h-[4.5rem] text-sm leading-7 text-slate-600">{description}</p>
      <ul className="mt-5 grid gap-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-barsoGreen" />
            {item}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
