import { Suspense } from 'react';
import { ArrowRight } from 'lucide-react';
import { SkeletonCard } from './SkeletonCard';
import { CarrouselProduct } from './CarrouselProduct';
import { ProductType } from '../types/ProductType';
interface ProductContainerProps { title: string; btnTitle: string; buttonOnClick: () => void; products: ProductType[]; }
export const ProductConTainer: React.FC<ProductContainerProps> = ({ btnTitle, buttonOnClick, products }) => (
  <>
    <Suspense fallback={<SkeletonCard />}><CarrouselProduct products={products} /></Suspense>
    <div className="mt-8 text-center">
      <button type="button" onClick={buttonOnClick} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink px-6 py-3 font-semibold transition hover:bg-ink hover:text-paper">
        {btnTitle} <ArrowRight aria-hidden="true" className="size-5" />
      </button>
    </div>
  </>
);
