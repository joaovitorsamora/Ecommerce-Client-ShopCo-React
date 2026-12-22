import { Suspense } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel';
import { SkeletonCard } from '../SkeletonCard';
import { ProductCard } from '../shared/ProductCard';
import { ProductType } from '../../types/ProductType';
interface CarouselProductProps { products?: ProductType[]; layout?: 'carrousel' | 'grid'; }
export const CarrouselProduct: React.FC<CarouselProductProps> = ({ products, layout }) => {
  if (!products?.length) return <p className="border border-dashed border-ink/25 bg-bone p-8 text-center font-medium text-ink/60">Nenhuma peça carregada nesta vitrine agora.</p>;
  if (layout === 'grid') {
    return <div className="grid grid-cols-2 gap-x-3 gap-y-8 min-[480px]:gap-x-4 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">{products.map(product => <Suspense key={product.id} fallback={<SkeletonCard />}><ProductCard product={product} /></Suspense>)}</div>;
  }
  return (
    <Carousel opts={{ align: 'start', loop: products.length > 4 }} className="w-full" aria-label="Carrossel de produtos">
      <CarouselContent className="-ml-3 sm:-ml-4">
        {products.map(product => (
          <CarouselItem key={product.id} className="basis-[68%] pl-3 min-[480px]:basis-[46%] sm:basis-[38%] sm:pl-4 md:basis-[31%] lg:basis-[24%] xl:basis-[20%] 2xl:basis-[16.66%]">
            <Suspense fallback={<SkeletonCard />}><ProductCard product={product} /></Suspense>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious aria-label="Produtos anteriores" className="left-1 top-[36%] size-11 border-ink/20 bg-white text-ink hover:bg-ink hover:text-white" />
      <CarouselNext aria-label="Próximos produtos" className="right-1 top-[36%] size-11 border-ink/20 bg-white text-ink hover:bg-ink hover:text-white" />
    </Carousel>
  );
};
