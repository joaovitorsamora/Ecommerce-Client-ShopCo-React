import { render, screen } from '@testing-library/react';
import { HeroStatsItem } from '../HeroStatsItem';
import { heroStatsItemmock } from '../../../__mocks__/HeroStatsItemMock';
describe('Should render HeroStatsItem component', () => {
  it('Should render listitem', () => {
    render(<HeroStatsItem statsItem={heroStatsItemmock} />);
    expect(screen.getAllByTestId('lista-disable').length).toBeGreaterThan(0);
  });
});
