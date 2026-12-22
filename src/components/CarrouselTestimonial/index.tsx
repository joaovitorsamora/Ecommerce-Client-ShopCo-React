import { Suspense } from 'react';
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
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2 2xl:grid-cols-3">
          {testimonial?.map(item => <article key={item.id} className="rounded-[2rem] bg-white p-7 shadow-soft ring-1 ring-ink/10 sm:p-9"><Suspense fallback={<SkeletonCard />}><TestimonialsCard card={item} /></Suspense></article>)}
        </div>
      ) : (
        <Carousel opts={{ align: 'start', loop: testimonial.length > 3 }} className="w-full" aria-label="Carrossel de depoimentos">
          <CarouselContent className="-ml-6 sm:-ml-8">
            {testimonial?.map(item => (
              <CarouselItem key={item.id} className="basis-[92%] pl-6 min-[480px]:basis-[72%] sm:pl-8 md:basis-[54%] lg:basis-[42%] xl:basis-[34%] 2xl:basis-[29%]">
                <article className="h-full min-h-80 rounded-[2rem] bg-white p-7 shadow-soft ring-1 ring-ink/10 sm:p-9"><Suspense fallback={<SkeletonCard />}><TestimonialsCard card={item} /></Suspense></article>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious aria-label="Depoimentos anteriores" className="left-1 size-11 border-ink/20 bg-white text-ink hover:bg-ink hover:text-white" />
          <CarouselNext aria-label="Próximos depoimentos" className="right-1 size-11 border-ink/20 bg-white text-ink hover:bg-ink hover:text-white" />
        </Carousel>
      )}
    </div>
  </section>
);
