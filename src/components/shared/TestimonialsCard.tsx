import { TestimonialTypes } from '../../types/TestimonialTypes';
export const TestimonialsCard = ({ card }: { card: TestimonialTypes }) => (
  <div className="flex h-full flex-col items-start">
    <img src={card.starsReviewImage} alt="Stars review" className="h-5 w-auto object-contain" />
    <blockquote className="mt-5 font-display text-2xl font-semibold italic leading-snug text-ink">{card.quote}</blockquote>
    <div className="mt-auto flex items-center gap-2 pt-6">
      <h3 className="font-bold">{card.name}</h3>
      <img src={card.verificationImage} alt="verification icon" className="size-4 object-contain" />
    </div>
  </div>
);
