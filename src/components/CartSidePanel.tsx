import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingBag, Trash2 } from 'lucide-react';
import { RootState } from '../app/store';
import { removerProduto, limparCarrinho } from '../features/counter/counterSlice';
const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const CartSidePanel = () => {
  const { items, total } = useSelector((state: RootState) => state.counter);
  const dispatch = useDispatch();
  return (
    <div className="flex h-full flex-col p-6 text-paper">
      <h2 className="flex items-center gap-3 font-display text-3xl font-bold"><ShoppingBag aria-hidden="true" /> Seu carrinho</h2>
      {items.length === 0 ? (
        <div className="my-auto text-center">
          <p className="text-paper/65">Seu carrinho está vazio.</p>
          <Link to="/category/casual" className="mt-5 inline-flex rounded-full bg-paper px-5 py-3 font-semibold text-ink">Ver peças</Link>
        </div>
      ) : (
        <>
          <ul className="mt-6 flex-1 space-y-3 overflow-y-auto pr-1">
            {items.map(item => (
              <li key={item.id} className="flex items-center gap-3 rounded-3xl bg-white/10 p-3">
                <img src={item.image} alt={item.name} className="size-16 rounded-2xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{item.name}</p>
                  <p className="text-sm text-paper/60">{item.quantity} x {money.format(item.price)}</p>
                </div>
                <button type="button" onClick={() => dispatch(removerProduto(item.id))} aria-label={`Remover ${item.name} do carrinho`} className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-white/15"><Trash2 aria-hidden="true" className="size-5" /></button>
              </li>
            ))}
          </ul>
          <div className="border-t border-white/15 pt-5">
            <p className="flex justify-between text-lg font-bold"><span>Total</span><span>{money.format(total)}</span></p>
            <Link to="/cart" className="mt-4 block rounded-full bg-clay px-5 py-3 text-center font-semibold text-white">Revisar carrinho</Link>
            <button type="button" onClick={() => dispatch(limparCarrinho())} className="mt-3 w-full rounded-full border border-white/25 px-5 py-3 font-semibold hover:bg-white/10">Limpar carrinho</button>
          </div>
        </>
      )}
    </div>
  );
};
