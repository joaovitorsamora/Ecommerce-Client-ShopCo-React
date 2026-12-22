import { Suspense } from 'react';
import { Card, CardContent } from '../ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel';
import { SkeletonCard } from '../SkeletonCard';
import { ProductCard } from '../shared/ProductCard';
import { ProductType } from '../../types/ProductType';
interface CarouselProductProps { products?: ProductType[]; layout?: 'carrousel' | 'grid'; }
export const CarrouselProduct: React.FC<CarouselProductProps> = ({ products, layout }) => {
  if (!products?.length) return <p className="border border-dashed border-ink/25 bg-bone p-8 text-center font-medium text-ink/60">Nenhuma peça carregada nesta vitrine agora.</p>;
  if (layout === 'grid') {
    return (
      <div className="grid grid-cols-1 justify-items-center gap-6 min-[700px]:grid-cols-2 min-[1080px]:grid-cols-3 min-[1440px]:grid-cols-4">
        {products.map(product => (
          <div key={product.id} className="w-full max-w-[343px] p-1">
            <Card className="rounded-xl border-line bg-white text-ink shadow-md"><CardContent className="flex aspect-square items-center justify-center p-6"><Suspense fallback={<SkeletonCard />}><ProductCard product={product} /></Suspense></CardContent></Card>
          </div>
        ))}
      </div>
    );
  }
  return (
    <Carousel opts={{ align: 'start', loop: true }} className="w-full" aria-label="Carrossel de produtos">
      <CarouselContent>
        {products.map(product => (
          <CarouselItem key={product.id} className="sm:basis-1 md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <Card className="rounded-xl border-line bg-white text-ink shadow-md"><CardContent className="flex aspect-square items-center justify-center p-6"><Suspense fallback={<SkeletonCard />}><ProductCard product={product} /></Suspense></CardContent></Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious aria-label="Produtos anteriores" className="left-2 bg-black text-white hover:bg-ink hover:text-white" />
      <CarouselNext aria-label="Próximos produtos" className="right-2 bg-black text-white hover:bg-ink hover:text-white" />
    </Carousel>
  );
};
