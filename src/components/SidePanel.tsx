import { useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { CartSidePanel } from './CartSidePanel';
export const SidePanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div aria-hidden={!isOpen} className={`fixed inset-y-0 left-0 z-50 w-[min(22rem,92vw)] bg-ink shadow-soft transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <button type="button" onClick={() => setIsOpen(false)} aria-label="Fechar carrinho lateral" className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full text-paper hover:bg-white/10"><X aria-hidden="true" /></button>
        <CartSidePanel />
      </div>
      <button type="button" onClick={() => setIsOpen(true)} aria-label="Abrir carrinho lateral" className="grid size-11 place-items-center rounded-full hover:bg-sand"><ShoppingBag aria-hidden="true" /></button>
    </>
  );
};
