import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Header } from '../Header';
import { HeaderMenu } from '../../HeaderMenu';
import { HeaderSearch } from '../../HeaderSearch';
import { HeaderTopPromo } from '../../HeaderTopPromo';
import { store } from '../../../app/store';
const renderWithProviders = (ui: React.ReactElement) => render(<Provider store={store}><MemoryRouter>{ui}</MemoryRouter></Provider>);
describe('Header', () => {
  it('renderiza marca, promoção, menu e carrinho', () => {
    renderWithProviders(
      <Header
        logoText="VESTE"
        menuLinks={[{ text: 'Casual', href: '/category/casual' }, { text: 'Formal', href: '/category/formal' }]}
        textSignUp="Criar conta"
        textPromo="Primeira compra com desconto"
        placeholder="Buscar produtos"
        handleOpenFormModal={jest.fn()}
      />
    );
    expect(screen.getByText('VESTE')).toBeInTheDocument();
    expect(screen.getByText('Primeira compra com desconto')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Casual' })).toHaveAttribute('href', '/category/casual');
    expect(screen.getByRole('link', { name: /abrir carrinho/i })).toHaveAttribute('href', '/cart');
  });
  it('renderiza menu, promoção e busca editável', async () => {
    const handleChange = jest.fn();
    renderWithProviders(<HeaderMenu logoText="VESTE" menuLinks={[{ text: 'Casual', href: '/category/casual' }]} />);
    render(<HeaderTopPromo textPromo="Promoção" textSignUp="Criar conta" />);
    render(<HeaderSearch onChange={handleChange} placeholder="Buscar produtos" />);
    expect(screen.getByText('VESTE')).toBeInTheDocument();
    expect(screen.getByText('Promoção')).toBeInTheDocument();
    await userEvent.type(screen.getByPlaceholderText('Buscar produtos'), 'Camisa');
    expect(handleChange).toHaveBeenCalled();
  });
});
