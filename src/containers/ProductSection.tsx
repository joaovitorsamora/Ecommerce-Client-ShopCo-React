import { ProductConTainer } from '../components/PoductContainer';
import { ProductType } from '../types/ProductType';
interface ProductSectionProps extends React.HTMLAttributes<HTMLElement> {
  title: string;
  btnTitle: string;
  buttonOnClick: () => void;
  products: ProductType[];
}
export const ProductSection: React.FC<ProductSectionProps> = ({ title, buttonOnClick, btnTitle, products, ...props }) => (
  <section className="shell scroll-mt-32 py-12 sm:py-16 lg:py-20" {...props}>
    <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
      <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-none text-ink">{title}</h2>
      <p className="text-sm font-medium text-ink/55">Arraste para o lado e abra a peça.</p>
    </div>
    <ProductConTainer buttonOnClick={buttonOnClick} btnTitle={btnTitle} title={title} products={products} />
  </section>
);
