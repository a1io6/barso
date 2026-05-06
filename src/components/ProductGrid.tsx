import { productCategories } from '../data/products';
import { ProductCard } from './ProductCard';

export function ProductGrid() {
  return (
    <section id="products" className="section bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="section__heading">
          <span className="section__heading-label">Каталог</span>
          <h2 className="section__heading-title">Основные группы продукции Barso</h2>
          <p className="section__heading-description">
            На сайте Barso представлено 49 товарных позиций. Здесь собраны ключевые направления, по которым удобно быстро запросить расчет и наличие.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {productCategories.map((category) => (
            <ProductCard key={category.title} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
}
