import { Suspense } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel';
import { SkeletonCard } from '../SkeletonCard';
import { TestimonialsCard } from '../shared/TestimonialsCard';
import { TestimonialTypes } from '../../types/TestimonialTypes';
interface CarrouselTestimonialProps { testimonial: TestimonialTypes[]; layout: 'carrousel' | 'grid'; text?: string; className?: React.CSSProperties; }
export const CarrouselTestimonial: React.FC<CarrouselTestimonialProps> = ({ testimonial, layout, text, className }) => (
  <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20" style={className}>
    {text && (
      <div className="mb-8 border-b border-ink/15 pb-5">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-clay">Prova social</p>
        <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">{text}</h2>
      </div>
    )}
    {layout === 'grid' ? (
      <div className="grid gap-5 sm:grid-cols-2">
        {testimonial?.map(item => <article key={item.id} className="rounded-[1.6rem] border border-ink/10 bg-paper p-6"><Suspense fallback={<SkeletonCard />}><TestimonialsCard card={item} /></Suspense></article>)}
      </div>
    ) : (
      <Carousel opts={{ align: 'start', loop: testimonial.length > 3 }} className="w-full" aria-label="Carrossel de depoimentos">
        <CarouselContent className="-ml-4">
          {testimonial?.map(item => (
            <CarouselItem key={item.id} className="basis-[88%] pl-4 sm:basis-1/2 lg:basis-1/3">
              <article className="h-full min-h-64 rounded-[1.6rem] border border-ink/10 bg-paper p-6"><Suspense fallback={<SkeletonCard />}><TestimonialsCard card={item} /></Suspense></article>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious aria-label="Depoimentos anteriores" className="left-2 size-11 border-ink bg-paper text-ink shadow-soft hover:bg-ink hover:text-paper" />
        <CarouselNext aria-label="Próximos depoimentos" className="right-2 size-11 border-ink bg-paper text-ink shadow-soft hover:bg-ink hover:text-paper" />
      </Carousel>
    )}
  </section>
);
