import { Suspense } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel';
import { SkeletonCard } from '../SkeletonCard';
import { ProductCard } from '../shared/ProductCard';
import { ProductType } from '../../types/ProductType';
interface CarouselProductProps { products?: ProductType[]; layout?: 'carrousel' | 'grid'; }
export const CarrouselProduct: React.FC<CarouselProductProps> = ({ products, layout }) => {
  if (!products?.length) return <p className="rounded-3xl border border-dashed border-ink/25 bg-paper p-8 text-center text-ink/65">Nenhuma peça carregada nesta vitrine agora.</p>;
  if (layout === 'grid') {
    return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.map(product => <Suspense key={product.id} fallback={<SkeletonCard />}><ProductCard product={product} /></Suspense>)}</div>;
  }
  return (
    <Carousel opts={{ align: 'start', loop: products.length > 4 }} className="w-full" aria-label="Carrossel de produtos">
      <CarouselContent className="-ml-4">
        {products.map(product => (
          <CarouselItem key={product.id} className="basis-[82%] pl-4 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
            <Suspense fallback={<SkeletonCard />}><ProductCard product={product} /></Suspense>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious aria-label="Produtos anteriores" className="left-2 top-[38%] size-11 border-ink bg-paper text-ink shadow-soft hover:bg-ink hover:text-paper" />
      <CarouselNext aria-label="Próximos produtos" className="right-2 top-[38%] size-11 border-ink bg-paper text-ink shadow-soft hover:bg-ink hover:text-paper" />
    </Carousel>
  );
};
