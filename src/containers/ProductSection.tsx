import { ProductConTainer } from '../components/PoductContainer';
import { ProductType } from '../types/ProductType';
interface ProductSectionProps extends React.HTMLAttributes<HTMLElement> {
  title: string;
  btnTitle: string;
  buttonOnClick: () => void;
  products: ProductType[];
}
export const ProductSection: React.FC<ProductSectionProps> = ({ title, buttonOnClick, btnTitle, products, ...props }) => (
  <section className="mx-auto max-w-7xl scroll-mt-32 px-4 py-14 sm:px-6 lg:px-8 lg:py-20" {...props}>
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-5">
      <div>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-clay">Vitrine VESTE</p>
        <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      </div>
      <p className="max-w-xs text-sm leading-6 text-ink/60">Arraste para o lado, abra a peça e confira tamanho, preço e avaliação.</p>
    </div>
    <ProductConTainer buttonOnClick={buttonOnClick} btnTitle={btnTitle} title={title} products={products} />
  </section>
);
