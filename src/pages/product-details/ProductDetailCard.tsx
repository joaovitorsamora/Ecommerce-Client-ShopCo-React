import { useState } from 'react';
import { Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { ProductType } from '../../types/ProductType';
interface ProductDetailCardProps {
  product: ProductType;
  quantity: number;
  setQuantity: React.Dispatch<React.SetStateAction<number>>;
  imageURL: string;
  starsReviewImage: string;
  handleAddToCart: () => void;
}
const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const sizes = [['Small', 'P'], ['Medium', 'M'], ['Large', 'G'], ['X-Large', 'GG']];
export const ProductDetailCard = ({ product, quantity, setQuantity, handleAddToCart, imageURL, starsReviewImage }: ProductDetailCardProps) => {
  const [selectedSize, setSelectedSize] = useState('Medium');
  const [added, setAdded] = useState(false);
  const add = () => { handleAddToCart(); setAdded(true); };
  return (
    <article className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
      <figure className="relative">
        <div aria-hidden="true" className="absolute -left-3 -top-3 h-full w-full rounded-[2rem] border border-ink" />
        <img src={imageURL || product.image} alt={product.title} className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-soft" />
        {product.discount && <span className="absolute left-5 top-5 rounded-full bg-clay px-4 py-2 font-mono text-sm font-bold text-white">{product.discount}</span>}
      </figure>
      <div className="flex flex-col">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-clay">Detalhe da peça</p>
        <h2 className="mt-3 font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl">{product.title}</h2>
        <div className="mt-5 flex items-center gap-3" role="img" aria-label={`Avaliação: ${product.review} de 5 estrelas`}>
          <img src={starsReviewImage || product.starsReviewImage} alt="" aria-hidden="true" className="h-5 w-auto" />
          <span className="font-mono text-sm text-ink/60">{product.review}/5</span>
        </div>
        <div className="mt-6 flex flex-wrap items-baseline gap-3">
          <p className="text-4xl font-extrabold">{money.format(product.price)}</p>
          {product.oldPrice && <p className="text-xl font-semibold text-ink/40 line-through">{money.format(product.oldPrice)}</p>}
        </div>
        <p className="mt-6 max-w-xl leading-7 text-ink/70">Peça pensada para acompanhar o dia inteiro: tecido macio, caimento limpo e presença suficiente para sair do básico sem virar fantasia.</p>
        <fieldset className="mt-9">
          <legend className="font-bold">Escolha o tamanho</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.map(([value, label]) => (
              <button key={value} type="button" onClick={() => setSelectedSize(value)} aria-pressed={selectedSize === value} className={`min-h-12 rounded-full px-6 py-3 font-semibold transition ${selectedSize === value ? 'bg-ink text-paper' : 'bg-sand text-ink hover:bg-ink hover:text-paper'}`}>{label}</button>
            ))}
          </div>
        </fieldset>
        <div className="mt-8 grid gap-3 sm:grid-cols-[auto_1fr]">
          <div className="flex items-center justify-between rounded-full border border-ink/20 bg-paper px-2 py-2" aria-label="Quantidade">
            <button type="button" onClick={() => setQuantity(prev => Math.max(prev - 1, 1))} aria-label="Diminuir quantidade" className="grid size-11 place-items-center rounded-full hover:bg-sand"><Minus aria-hidden="true" /></button>
            <label className="sr-only" htmlFor="quantidade-produto">Quantidade</label>
            <input id="quantidade-produto" type="text" inputMode="numeric" value={quantity} readOnly className="w-12 bg-transparent text-center font-bold outline-none" />
            <button type="button" onClick={() => setQuantity(prev => prev + 1)} aria-label="Aumentar quantidade" className="grid size-11 place-items-center rounded-full hover:bg-sand"><Plus aria-hidden="true" /></button>
          </div>
          <button type="button" onClick={add} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-clay px-7 py-3 font-bold text-white transition hover:bg-ink">
            <ShoppingBag aria-hidden="true" className="size-5" /> Adicionar ao carrinho
          </button>
        </div>
        {added && <p role="status" className="mt-4 flex items-center gap-2 rounded-2xl bg-[#e7ead9] px-4 py-3 font-semibold text-moss"><Check aria-hidden="true" /> Peça adicionada no tamanho {sizes.find(([value]) => value === selectedSize)?.[1]}.</p>}
        <dl className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 text-center">
          <div className="bg-paper p-4"><dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/55">Troca</dt><dd className="mt-1 font-bold">Simples</dd></div>
          <div className="bg-paper p-4"><dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/55">Carrinho</dt><dd className="mt-1 font-bold">Redux</dd></div>
          <div className="bg-paper p-4"><dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/55">Compra</dt><dd className="mt-1 font-bold">Demo</dd></div>
        </dl>
      </div>
    </article>
  );
};
