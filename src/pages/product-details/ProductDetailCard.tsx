import { useEffect, useState } from 'react';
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
  const gallery = product.images && product.images.length > 0 ? product.images : [imageURL || product.image];
  const [selectedImage, setSelectedImage] = useState(0);
  useEffect(() => { setSelectedImage(0); }, [product.id]);
  const viewLabels = ['look completo', 'detalhe da parte de cima', 'detalhe da parte de baixo', 'detalhe do tecido'];
  const add = () => { handleAddToCart(); setAdded(true); };
  return (
    <article className="shell grid gap-10 py-8 sm:py-14 lg:grid-cols-2 lg:gap-16 xl:gap-20">
      <div className="lg:sticky lg:top-32">
        <figure className="relative overflow-hidden rounded-[2rem] bg-bone shadow-soft ring-1 ring-ink/10">
          <img src={gallery[selectedImage] || imageURL || product.image} alt={`${product.title}, ${viewLabels[selectedImage] || 'foto do produto'}`} className="aspect-[3/4] w-full object-cover" />
          {product.discount && <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-white">{product.discount}</span>}
        </figure>
        {gallery.length > 1 && (
          <div className="mt-4 grid grid-cols-3 gap-3 sm:gap-4" role="group" aria-label="Outras fotos da peça">
            {gallery.slice(1, 4).map((image, index) => {
              const imageIndex = index + 1;
              const active = selectedImage === imageIndex;
              return (
                <button key={image} type="button" onClick={() => setSelectedImage(active ? 0 : imageIndex)} aria-pressed={active} aria-label={`Ver ${viewLabels[imageIndex] || 'detalhe'} de ${product.title}`} className={`overflow-hidden rounded-[1.25rem] bg-bone shadow-soft ring-2 transition focus-visible:outline-none focus-visible:ring-ink ${active ? 'ring-ink' : 'ring-ink/10 hover:ring-ink/40'}`}>
                  <img src={image} alt="" aria-hidden="true" loading="lazy" className="aspect-[3/4] w-full object-cover" />
                </button>
              );
            })}
          </div>
        )}
      </div>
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
        <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70">{product.description || 'Peça pensada para acompanhar o dia inteiro, com tecido macio e caimento limpo.'}</p>
        {product.colors && product.colors.length > 0 && (
          <div className="mt-9">
            <p className="font-bold">Cores do look</p>
            <ul className="mt-3 flex flex-wrap gap-3" aria-label="Cores do look">
              {product.colors.map(color => <li key={color}><span aria-hidden="true" className="block size-9 rounded-full border border-ink/20 shadow-soft" style={{ backgroundColor: color }} /></li>)}
            </ul>
          </div>
        )}
        <fieldset className="mt-9">
          <legend className="font-bold">Escolha o tamanho</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.filter(([value]) => !product.sizes || product.sizes.includes(value) || product.sizes.length > 4).map(([value, label]) => (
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
        <section aria-labelledby="detalhes-peca" className="mt-12 rounded-[1.75rem] bg-bone p-6 shadow-soft ring-1 ring-ink/10 sm:p-8">
          <h3 id="detalhes-peca" className="font-display text-3xl font-bold">Detalhes da peça</h3>
          <dl className="mt-6 grid gap-6 sm:grid-cols-2">
            <div><dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink/50">Material e composição</dt><dd className="mt-2 leading-7 text-ink/75">{product.material || 'Composição informada na etiqueta da peça.'}</dd></div>
            <div><dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink/50">Modelagem</dt><dd className="mt-2 leading-7 text-ink/75">{product.fit || 'Caimento regular, pensado para uso confortável.'}</dd></div>
            <div><dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink/50">Cuidados</dt><dd className="mt-2 leading-7 text-ink/75">{product.care || 'Lavar em água fria e secar à sombra.'}</dd></div>
            <div><dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink/50">Ocasião</dt><dd className="mt-2 leading-7 text-ink/75">{product.occasion || 'Uso diário e ocasiões casuais.'}</dd></div>
            <div><dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink/50">Entrega</dt><dd className="mt-2 leading-7 text-ink/75">{product.shipping || 'Envio demonstrativo após a confirmação.'}</dd></div>
            <div><dt className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink/50">Troca</dt><dd className="mt-2 leading-7 text-ink/75">{product.exchange || 'Troca demonstrativa em até 30 dias.'}</dd></div>
          </dl>
        </section>
      </div>
    </article>
  );
};
