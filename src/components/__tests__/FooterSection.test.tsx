import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { FooterSection } from '../FooterSection';
describe('FooterSection', () => {
  it('renderiza marca, navegação e aviso demonstrativo', () => {
    render(<MemoryRouter><FooterSection /></MemoryRouter>);
    expect(screen.getByText('VESTE')).toBeInTheDocument();
    expect(screen.getByText(/Roupa com presença, sem esforço/i)).toBeInTheDocument();
    expect(screen.getByText('Comprar')).toBeInTheDocument();
    expect(screen.getByText('Sua conta')).toBeInTheDocument();
    expect(screen.getByText('Projeto')).toBeInTheDocument();
    expect(screen.getByText(/Projeto demonstrativo, sem venda real/i)).toBeInTheDocument();
  });
  it('renderiza links sociais e categorias', () => {
    render(<MemoryRouter><FooterSection /></MemoryRouter>);
    expect(screen.getByRole('link', { name: /twitter/i })).toHaveAttribute('href', 'https://x.com');
    expect(screen.getByRole('link', { name: /facebook/i })).toHaveAttribute('href', 'https://www.facebook.com/?locale=pt_BR');
    expect(screen.getByRole('link', { name: /instagram/i })).toHaveAttribute('href', 'https://www.instagram.com');
    expect(screen.getByRole('link', { name: /^github$/i })).toHaveAttribute('href', 'https://github.com/joaovitorsamora');
    expect(screen.getByRole('link', { name: 'Casual' })).toHaveAttribute('href', '/category/casual');
  });
});
