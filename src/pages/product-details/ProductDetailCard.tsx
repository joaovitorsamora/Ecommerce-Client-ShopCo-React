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
    <article className="shell grid gap-8 py-8 sm:py-12 lg:grid-cols-2 lg:gap-14">
      <figure className="relative">
        
        <img src={imageURL || product.image} alt={product.title} className="aspect-[3/4] w-full bg-bone object-cover lg:sticky lg:top-32" />
        {product.discount && <span className="absolute left-0 top-4 bg-ink px-3 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-white">{product.discount}</span>}
      </figure>
      <div className="flex flex-col">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ink/50">Detalhe da peça</p>
        <h2 className="mt-2 font-display text-[clamp(2.6rem,6vw,4.8rem)] font-bold leading-[0.95]">{product.title}</h2>
        <div className="mt-5 flex items-center gap-3" role="img" aria-label={`Avaliação: ${product.review} de 5 estrelas`}>
          <img src={starsReviewImage || product.starsReviewImage} alt="" aria-hidden="true" className="h-5 w-auto" />
          <span className="text-sm font-semibold text-ink/55">{product.review}/5</span>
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
              <button key={value} type="button" onClick={() => setSelectedSize(value)} aria-pressed={selectedSize === value} className={`min-h-12 min-w-14 rounded-full px-5 py-3 text-sm font-bold ring-1 transition ${selectedSize === value ? 'bg-ink text-white ring-ink' : 'bg-white text-ink ring-ink/25 hover:ring-ink'}`}>{label}</button>
            ))}
          </div>
        </fieldset>
        <div className="mt-8 grid gap-3 sm:grid-cols-[auto_1fr]">
          <div className="flex items-center justify-between rounded-full bg-bone px-2 py-1.5" aria-label="Quantidade">
            <button type="button" onClick={() => setQuantity(prev => Math.max(prev - 1, 1))} aria-label="Diminuir quantidade" className="grid size-11 place-items-center rounded-full hover:bg-white"><Minus aria-hidden="true" /></button>
            <label className="sr-only" htmlFor="quantidade-produto">Quantidade</label>
            <input id="quantidade-produto" type="text" inputMode="numeric" value={quantity} readOnly className="w-12 bg-transparent text-center font-bold outline-none" />
            <button type="button" onClick={() => setQuantity(prev => prev + 1)} aria-label="Aumentar quantidade" className="grid size-11 place-items-center rounded-full hover:bg-white"><Plus aria-hidden="true" /></button>
          </div>
          <button type="button" onClick={add} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-extrabold uppercase tracking-[0.08em] text-white transition hover:bg-ink/80">
            <ShoppingBag aria-hidden="true" className="size-5" /> Adicionar ao carrinho
          </button>
        </div>
        {added && <p role="status" className="mt-4 flex items-center gap-2 rounded bg-sand px-4 py-3 font-semibold text-moss"><Check aria-hidden="true" /> Peça adicionada no tamanho {sizes.find(([value]) => value === selectedSize)?.[1]}.</p>}
        <dl className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded border border-ink/10 bg-ink/10 text-center">
          <div className="bg-paper p-4"><dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/55">Troca</dt><dd className="mt-1 font-bold">Simples</dd></div>
          <div className="bg-paper p-4"><dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/55">Carrinho</dt><dd className="mt-1 font-bold">Redux</dd></div>
          <div className="bg-paper p-4"><dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/55">Compra</dt><dd className="mt-1 font-bold">Demo</dd></div>
        </dl>
      </div>
    </article>
  );
};
