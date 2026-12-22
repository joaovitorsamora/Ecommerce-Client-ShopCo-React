import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, LockKeyhole, ShoppingBag, Trash2 } from 'lucide-react';
import { DefaultPage } from '../../components/DefaultPage';
import { removerProduto } from '../../features/counter/counterSlice';
import { RootState } from '../../app/store';
const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const CartPage = () => {
  const { items, total } = useSelector((state: RootState) => state.counter);
  const dispatch = useDispatch();
  const [message, setMessage] = useState('');
  const deliveryFee = items.length ? 5 : 0;
  const discount = total * 0.2;
  const cartTotal = items.length ? total - discount + deliveryFee : 0;
  const applyPromo = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setMessage('O desconto demonstrativo de 20% já está aplicado no resumo.'); };
  return (
    <DefaultPage>
      <section className="shell py-10 sm:py-14">
        <Link to="/category/casual" className="inline-flex items-center gap-2 font-semibold text-ink/65 hover:text-ink"><ArrowLeft aria-hidden="true" className="size-5" /> Continuar comprando</Link>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-6">
          <h2 className="font-display text-[clamp(3rem,8vw,6rem)] font-bold leading-[0.92]">Seu carrinho</h2>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink/55">{items.reduce((sum, item) => sum + item.quantity, 0)} item(ns)</p>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <section aria-label="Itens do carrinho">
            {items.length === 0 ? (
              <div className="border border-dashed border-ink/25 bg-bone p-10 text-center">
                <ShoppingBag aria-hidden="true" className="mx-auto size-12 text-ink" />
                <h3 className="mt-5 font-display text-4xl font-bold">Carrinho vazio, por enquanto.</h3>
                <p className="mx-auto mt-3 max-w-md leading-7 text-ink/65">Escolha uma peça na vitrine e ela aparece aqui com preço, desconto e frete demonstrativo.</p>
                <Link to="/category/casual" className="mt-7 inline-flex rounded-full bg-ink px-6 py-3 font-semibold text-paper">Ver peças casuais</Link>
              </div>
            ) : (
              <ul className="grid gap-4">
                {items.map(item => (
                  <li key={item.id} className="flex gap-4 border-b border-ink/10 bg-white py-4 sm:items-center">
                    <img src={item.image} alt={item.name} className="h-28 w-24 shrink-0 bg-bone object-cover sm:h-32 sm:w-28" />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold leading-snug">{item.name}</h3>
                      <p className="mt-2 text-sm text-ink/60">{item.quantity} x {money.format(item.price)}</p>
                      <p className="mt-3 text-lg font-extrabold">{money.format(item.price * item.quantity)}</p>
                    </div>
                    <button type="button" onClick={() => dispatch(removerProduto(item.id))} aria-label={`Remover ${item.name} do carrinho`} className="grid size-11 shrink-0 place-items-center rounded-full text-ink hover:bg-sand"><Trash2 aria-hidden="true" className="size-5" /></button>
                  </li>
                ))}
              </ul>
            )}
          </section>
          <aside aria-labelledby="resumo-pedido" className="h-fit bg-bone p-6 text-ink lg:sticky lg:top-32">
            <h3 id="resumo-pedido" className="font-display text-4xl font-bold">Resumo</h3>
            <dl className="mt-7 grid gap-4">
              <div className="flex justify-between gap-4"><dt className="text-ink/60">Subtotal</dt><dd className="font-bold">{money.format(total)}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-ink/60">Desconto demonstrativo</dt><dd className="font-bold text-green-800">-{money.format(discount)}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-ink/60">Frete demonstrativo</dt><dd className="font-bold">{money.format(deliveryFee)}</dd></div>
              <div className="flex justify-between gap-4 border-t border-ink/15 pt-5 text-xl"><dt>Total</dt><dd className="font-extrabold">{money.format(cartTotal)}</dd></div>
            </dl>
            <form onSubmit={applyPromo} className="mt-7">
              <label htmlFor="cupom" className="font-semibold">Cupom</label>
              <div className="mt-2 flex gap-2">
                <input id="cupom" name="cupom" placeholder="Digite o cupom" className="min-h-12 min-w-0 flex-1 rounded-full border border-ink/20 bg-white px-4 py-3 text-ink placeholder:text-ink/45" />
                <button type="submit" className="min-h-12 rounded-full bg-ink px-5 py-3 font-bold text-white">Aplicar</button>
              </div>
            </form>
            {items.length ? (
              <Link to="/checkout" className="mt-5 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-extrabold uppercase tracking-[0.08em] text-white transition hover:bg-ink/80">
                <LockKeyhole aria-hidden="true" className="size-5" /> Ir para o checkout
              </Link>
            ) : (
              <button type="button" disabled className="mt-5 inline-flex min-h-14 w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-extrabold uppercase tracking-[0.08em] text-white opacity-45">
                <LockKeyhole aria-hidden="true" className="size-5" /> Ir para o checkout
              </button>
            )}
            <p className="mt-3 text-center text-sm leading-6 text-ink/60">Para finalizar, é preciso ter conta e estar logado.</p>
            {message && <p role="status" className="mt-4 rounded bg-white px-4 py-3 text-sm leading-6">{message}</p>}
          </aside>
        </div>
      </section>
    </DefaultPage>
  );
};
