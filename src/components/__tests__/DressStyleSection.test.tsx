import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { DressStyleSection } from '../DressStyleSection';
import { mockClothesStyles } from '../../../__mocks__/DressStyleMock';
import '@testing-library/jest-dom';
describe('Should render DressStyleSection component', () => {
  it('Should render title and Alt text', () => {
    render(<MemoryRouter><DressStyleSection clothesStyles={mockClothesStyles} title="BROWSE BY dress STYLE" /></MemoryRouter>);
    expect(screen.getByText(/BROWSE BY dress STYLE/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Homem usando roupa casual/i)).toHaveAttribute('src', './assets/casual.png');
    expect(screen.getByAltText(/Homem usando roupa formal/i)).toHaveAttribute('src', './assets/formal.png');
    expect(screen.getByAltText(/Homem usando roupa para academia/i)).toHaveAttribute('src', './assets/gym.png');
    expect(screen.getByAltText(/Mulher usando roupa para festa/i)).toHaveAttribute('src', './assets/party.png');
  });
});
