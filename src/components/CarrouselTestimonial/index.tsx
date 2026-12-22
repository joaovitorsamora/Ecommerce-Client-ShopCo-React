import { Suspense } from 'react';
import { Card } from '../ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel';
import { SkeletonCard } from '../SkeletonCard';
import { TestimonialsCard } from '../shared/TestimonialsCard';
import { TestimonialTypes } from '../../types/TestimonialTypes';
interface CarrouselTestimonialProps { testimonial: TestimonialTypes[]; layout: 'carrousel' | 'grid'; text?: string; className?: React.CSSProperties; }
export const CarrouselTestimonial: React.FC<CarrouselTestimonialProps> = ({ testimonial, layout, text, className }) => (
  <section className="bg-bone py-12 sm:py-16 lg:py-20" style={className}>
    <div className="shell">
      {text && (
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-none text-ink">{text}</h2>
          <p className="text-sm font-medium text-ink/55">Avaliações de quem já vestiu.</p>
        </div>
      )}
      {layout === 'grid' ? (
        <div className="grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2">
          {testimonial?.map(item => (
            <Card key={item.id} data-testid="testimonial-card" className="flex h-full min-h-60 w-full flex-col rounded-xl border border-line bg-white p-6 text-ink shadow-md"><Suspense fallback={<SkeletonCard />}><TestimonialsCard card={item} /></Suspense></Card>
          ))}
        </div>
      ) : (
        <Carousel opts={{ align: 'start', loop: true }} className="w-full" aria-label="Carrossel de depoimentos">
          <CarouselContent className="items-stretch">
            {testimonial?.map(item => (
              <CarouselItem key={item.id} className="flex basis-full p-4 mobile:basis-full xs:basis-full sm:basis-4/5 md:basis-1/2 lg:basis-1/3">
                <Card data-testid="testimonial-card" className="flex h-full min-h-60 min-w-[min(318px,82vw)] w-full flex-1 flex-col justify-between rounded-xl border border-line bg-white p-6 text-ink shadow-md"><Suspense fallback={<SkeletonCard />}><TestimonialsCard card={item} /></Suspense></Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious aria-label="Depoimentos anteriores" className="left-2 bg-black text-white hover:bg-ink hover:text-white" />
          <CarouselNext aria-label="Próximos depoimentos" className="right-2 bg-black text-white hover:bg-ink hover:text-white" />
        </Carousel>
      )}
    </div>
  </section>
);
