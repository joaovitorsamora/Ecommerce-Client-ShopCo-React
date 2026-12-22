import { Suspense } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel';
import { SkeletonCard } from '../SkeletonCard';
import { ProductCard } from '../shared/ProductCard';
import { ProductType } from '../../types/ProductType';
interface CarouselProductProps { products?: ProductType[]; layout?: 'carrousel' | 'grid'; }
export const CarrouselProduct: React.FC<CarouselProductProps> = ({ products, layout }) => {
  if (!products?.length) return <p className="border border-dashed border-ink/25 bg-bone p-8 text-center font-medium text-ink/60">Nenhuma peça carregada nesta vitrine agora.</p>;
  if (layout === 'grid') {
    return <div className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 sm:gap-8 lg:grid-cols-3 2xl:grid-cols-4">{products.map(product => <Suspense key={product.id} fallback={<SkeletonCard />}><ProductCard product={product} /></Suspense>)}</div>;
  }
  return (
    <Carousel opts={{ align: 'start', loop: products.length > 4 }} className="w-full" aria-label="Carrossel de produtos">
      <CarouselContent className="-ml-5 sm:-ml-7">
        {products.map(product => (
          <CarouselItem key={product.id} className="basis-[86%] pl-5 min-[480px]:basis-[62%] sm:basis-[48%] sm:pl-7 md:basis-[40%] lg:basis-[31%] xl:basis-[26%] 2xl:basis-[22%]">
            <Suspense fallback={<SkeletonCard />}><ProductCard product={product} /></Suspense>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious aria-label="Produtos anteriores" className="left-1 top-[36%] size-11 border-ink/20 bg-white text-ink hover:bg-ink hover:text-white" />
      <CarouselNext aria-label="Próximos produtos" className="right-1 top-[36%] size-11 border-ink/20 bg-white text-ink hover:bg-ink hover:text-white" />
    </Carousel>
  );
};
