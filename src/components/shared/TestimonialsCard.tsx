import { BadgeCheck } from 'lucide-react';
import { TestimonialTypes } from '../../types/TestimonialTypes';
export const TestimonialsCard = ({ card }: { card: TestimonialTypes }) => (
  <figure className="flex h-full flex-col">
    <div className="flex items-center justify-between gap-3">
      <img src={card.starsReviewImage} alt="Stars review" className="h-4 w-auto object-contain" />
      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink/45">Compra verificada</span>
    </div>
    <blockquote className="mt-6 text-[clamp(1.1rem,1rem+0.45vw,1.35rem)] font-semibold leading-8 text-ink">{card.quote}</blockquote>
    <figcaption className="mt-auto flex items-center gap-3 border-t border-ink/10 pt-6 [margin-top:auto]">
      <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-ink font-display text-base font-bold text-white">{card.name.charAt(0)}</span>
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 font-bold leading-tight">{card.name}<BadgeCheck aria-hidden="true" className="size-4 shrink-0 text-ink/60" /></span>
        <span className="block text-xs font-medium text-ink/55">Cliente VESTE</span>
      </span>
      <img src={card.verificationImage} alt="verification icon" className="ml-auto size-4 shrink-0 object-contain opacity-60" />
    </figcaption>
  </figure>
);
