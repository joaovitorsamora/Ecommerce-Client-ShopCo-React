import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import counterReducer, { CartItem } from '../../../features/counter/counterSlice';
import profileReducer from '../../../features/profile/profileSlice';
import { CheckoutPage } from '..';

const item: CartItem = { id: 1, name: 'Polo de tricô', price: 100, quantity: 2, image: '/polo.jpg' };
const renderCheckout = (items: CartItem[] = [item]) => {
  const store = configureStore({
    reducer: { counter: counterReducer, profile: profileReducer },
    preloadedState: {
      counter: { items, total: items.reduce((sum, current) => sum + current.price * current.quantity, 0) },
      profile: { name: '', email: '', password: '' },
    },
  });
  render(<Provider store={store}><MemoryRouter><CheckoutPage /></MemoryRouter></Provider>);
  return { reduxStore: store };
};

describe('CheckoutPage', () => {
  beforeEach(() => localStorage.clear());
  it('blocks checkout without login and shows account access', () => {
    renderCheckout();
    expect(screen.getByRole('heading', { name: /entre para finalizar/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Entrar' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Criar conta' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /finalizar compra/i })).not.toBeInTheDocument();
    expect(screen.getByText(/só pode fazer checkout quem tem conta/i)).toBeInTheDocument();
  });
  it('shows empty state without payment form', () => {
    localStorage.setItem('token', 'token-teste');
    renderCheckout([]);
    expect(screen.getByRole('heading', { name: /carrinho está vazio/i })).toBeInTheDocument();
    expect(screen.queryByLabelText(/nome completo/i)).not.toBeInTheDocument();
  });
  it('shows form and summary when logged in with items', () => {
    localStorage.setItem('token', 'token-teste');
    renderCheckout();
    expect(screen.getByLabelText(/nome completo/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/endereço de entrega/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /resumo do pedido/i })).toBeInTheDocument();
    expect(screen.getByText('Polo de tricô')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /finalizar compra/i })).toBeInTheDocument();
  });
  it('registers, logs in automatically and unlocks checkout', async () => {
    const user = userEvent.setup();
    const fetchMock = jest.fn()
      .mockResolvedValueOnce({ ok: true, json: async () => ({ message: 'User registered' }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ token: 'token-novo' }) });
    global.fetch = fetchMock as any;
    process.env.REACT_APP_BASE_URL = 'https://api.exemplo.com';
    renderCheckout();
    await user.click(screen.getByRole('tab', { name: 'Criar conta' }));
    await user.type(screen.getByLabelText(/nome completo/i), 'João Vitor');
    await user.type(screen.getByLabelText(/^e-mail$/i), 'joao@exemplo.com');
    await user.type(screen.getByLabelText(/^senha$/i), 'senha-segura');
    await user.click(screen.getByRole('button', { name: /criar conta e continuar/i }));
    expect(await screen.findByRole('button', { name: /finalizar compra/i })).toBeInTheDocument();
    expect(localStorage.getItem('token')).toBe('token-novo');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
  it('finishes demonstrative order and clears cart', async () => {
    const user = userEvent.setup();
    localStorage.setItem('token', 'token-teste');
    const { reduxStore } = renderCheckout();
    await user.type(screen.getByLabelText(/nome completo/i), 'João Vitor');
    await user.type(screen.getByLabelText(/^e-mail$/i), 'joao@exemplo.com');
    await user.type(screen.getByLabelText(/telefone com ddd/i), '31999999999');
    await user.type(screen.getByLabelText(/^cep$/i), '35180510');
    await user.type(screen.getByLabelText(/rua ou avenida/i), 'Rua Exemplo');
    await user.type(screen.getByLabelText(/^número$/i), '123');
    await user.type(screen.getByLabelText(/^bairro$/i), 'Centro');
    await user.type(screen.getByLabelText(/^cidade$/i), 'Timóteo');
    await user.selectOptions(screen.getByLabelText(/^uf$/i), 'MG');
    await user.click(screen.getByRole('button', { name: /finalizar compra/i }));
    expect(await screen.findByText(/pedido demonstrativo registrado/i)).toBeInTheDocument();
    expect(screen.getByText(/nenhum pagamento real foi processado/i)).toBeInTheDocument();
    expect(reduxStore.getState().counter.items).toHaveLength(0);
  });
});
