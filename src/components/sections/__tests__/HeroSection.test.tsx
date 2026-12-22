import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HeroSection } from '../HeroSection';
import { brands, stats } from '../../../../__mocks__/HeroSectionMock';
const mockHeroStatsItem = jest.fn();
jest.mock('../../HeroStatsItem', () => ({
  HeroStatsItem: (props: any) => {
    mockHeroStatsItem(props);
    return;
  },
}));
const mockHeroBrands = jest.fn();
jest.mock('../../HeroBrands', () => ({
  HeroBrands: (props: any) => {
    mockHeroBrands(props);
    return;
  },
}));
describe('HeroSection', () => {
  it('render props of title and description', () => {
    render(
      <MemoryRouter><HeroSection
        titleText="FIND CLOTHES THAT MATCHES YOUR STYLE"
        descriptionText="Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style."
        stats={stats}
        brands={brands}
      /></MemoryRouter>
    );
    expect(screen.getByText('FIND CLOTHES THAT MATCHES YOUR STYLE')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.'
      )
    ).toBeInTheDocument();
    expect(screen.getByText(/Comprar novidades/i)).toBeInTheDocument();
    expect(mockHeroStatsItem).toHaveBeenCalledWith({ statsItem: stats });
    expect(mockHeroBrands).toHaveBeenCalledWith({ brands });
  });
});
