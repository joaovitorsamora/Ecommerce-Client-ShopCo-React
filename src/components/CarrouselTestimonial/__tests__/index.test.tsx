import { render, screen } from '@testing-library/react';
import { CarrouselTestimonial } from '..';
import { mockTestimonialsCardFromCarrousel } from '../../../../__mocks__/TestimonialsCardMock';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom';
jest.mock('../../ui/carousel', () => ({
  __esModule: true,
  Carousel: ({ children }: any) => <div data-testid="mock-carousel">{children}</div>,
  CarouselContent: ({ children, className }: any) => <div className={className}>{children}</div>,
  CarouselItem: ({ children, className }: any) => <div key={1} className={className}>{children}</div>,
  CarouselNext: () => <div>Next</div>,
  CarouselPrevious: () => <div>Prev</div>,
}));
describe('Should render CarrouselTestimonial component', () => {
  it('Should render layout grid with testimonials', () => {
    render(
      <MemoryRouter>
        <CarrouselTestimonial layout="grid" testimonial={mockTestimonialsCardFromCarrousel} />
      </MemoryRouter>
    );
    mockTestimonialsCardFromCarrousel.forEach(testimonial => {
      expect(screen.getByText(testimonial.name)).toBeInTheDocument();
    });
  });
  it('Should render layout carrousel with testimonials', () => {
    render(
      <MemoryRouter>
        <CarrouselTestimonial layout="carrousel" testimonial={mockTestimonialsCardFromCarrousel} />
      </MemoryRouter>
    );
    mockTestimonialsCardFromCarrousel.forEach(testimonial => {
      expect(screen.getByText(testimonial.name)).toBeInTheDocument();
    });
    const cards = screen.getAllByTestId('testimonial-card');
    expect(cards).toHaveLength(mockTestimonialsCardFromCarrousel.length);
    cards.forEach(card => expect(card).toHaveClass('h-full', 'min-h-60'));
  });
});
