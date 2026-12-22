import { BadgeCheck } from 'lucide-react';
import { TestimonialTypes } from '../../types/TestimonialTypes';
import { localStarsImage } from './stars';
export const TestimonialsCard = ({ card }: { card: TestimonialTypes }) => (
  <figure className="flex h-full flex-col items-start justify-between">
    <img src={localStarsImage(card.starsReviewImage)} alt="Stars review" className="h-5 w-auto object-contain" />
    <blockquote className="mt-3 font-quote text-base italic leading-relaxed text-ink/70">{card.quote}</blockquote>
    <figcaption className="mt-auto pt-5">
      <span className="flex items-center gap-1.5 text-base font-bold leading-tight text-ink">{card.name}<BadgeCheck aria-label="Cliente verificado" className="size-4 shrink-0 fill-green-600 text-white" /></span>
      <span className="mt-0.5 block text-xs font-medium text-ink/55">Cliente VESTE</span>
    </figcaption>
  </figure>
);
