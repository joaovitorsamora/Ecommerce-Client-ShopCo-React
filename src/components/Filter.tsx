import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Slider } from '../components/ui/slider';
interface FilterMenuProps extends React.HTMLAttributes<HTMLElement> { isOpen: boolean; setIsOpen: React.Dispatch<React.SetStateAction<boolean>>; }
const colors = [
  ['Verde', '#4d7c0f'], ['Vermelho', '#b91c1c'], ['Amarelo', '#eab308'], ['Laranja', '#ea580c'], ['Azul', '#2563eb'], ['Roxo', '#7e22ce'], ['Rosa', '#db2777'], ['Branco', '#ffffff'], ['Preto', '#171717'],
];
const sizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'];
const styles = [['Casual', 'casual'], ['Formal', 'formal'], ['Festa', 'party'], ['Treino', 'gym']];
const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export function FilterMenu({ isOpen, setIsOpen, ...props }: FilterMenuProps) {
  const [selectedColor, setSelectedColor] = useState('Azul');
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [price, setPrice] = useState<number[]>([100, 800]);
  const toggleSize = (size: string) => setSelectedSizes(prev => prev.includes(size) ? prev.filter(item => item !== size) : [...prev, size]);
  return (
    <aside id="filtros-categoria" aria-label="Filtros de produtos" className={`fixed inset-x-0 bottom-0 z-50 max-h-[86vh] overflow-y-auto rounded-t-[2rem] border border-ink/15 bg-paper p-6 shadow-soft transition-transform duration-300 md:inset-y-0 md:left-0 md:right-auto md:w-80 md:max-h-none md:rounded-none xl:sticky xl:top-36 xl:z-auto xl:max-h-[calc(100vh-10rem)] xl:w-72 xl:shrink-0 xl:translate-x-0 xl:translate-y-0 xl:rounded-[1.6rem] xl:shadow-none ${isOpen ? 'translate-y-0 md:translate-x-0' : 'translate-y-full md:-translate-x-full'}`} {...props}>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-clay">Refinar</p>
          <h2 className="font-display text-3xl font-bold">Filtros</h2>
        </div>
        <button type="button" onClick={() => setIsOpen(false)} aria-label="Fechar filtros" className="grid size-11 place-items-center rounded-full hover:bg-sand xl:hidden"><X aria-hidden="true" /></button>
      </div>
      <section aria-labelledby="filtro-estilo">
        <h3 id="filtro-estilo" className="font-bold">Estilo</h3>
        <ul className="mt-3 grid gap-2">
          {styles.map(([label, slug]) => <li key={slug}><Link to={`/category/${slug}`} onClick={() => setIsOpen(false)} className="block rounded-full border border-ink/10 px-4 py-2.5 font-medium hover:border-ink hover:bg-sand">{label}</Link></li>)}
        </ul>
      </section>
      <section aria-labelledby="filtro-preco" className="mt-8">
        <h3 id="filtro-preco" className="font-bold">Faixa de preço</h3>
        <div className="px-2 py-6"><Slider aria-label="Faixa de preço" min={100} max={800} value={price} onValueChange={setPrice} step={5} /></div>
        <p className="flex justify-between font-mono text-sm"><span>{money.format(price[0])}</span><span>{money.format(price[1])}</span></p>
      </section>
      <section aria-labelledby="filtro-cor" className="mt-8">
        <h3 id="filtro-cor" className="font-bold">Cor</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {colors.map(([label, value]) => (
            <button key={label} type="button" onClick={() => setSelectedColor(label)} aria-label={`Filtrar pela cor ${label}`} aria-pressed={selectedColor === label} className={`grid size-11 place-items-center rounded-full border-2 ${selectedColor === label ? 'border-ink' : 'border-ink/15'}`} style={{ backgroundColor: value }}>
              {selectedColor === label && <Check aria-hidden="true" className={label === 'Branco' || label === 'Amarelo' ? 'text-ink' : 'text-white'} />}
            </button>
          ))}
        </div>
      </section>
      <section aria-labelledby="filtro-tamanho" className="mt-8">
        <h3 id="filtro-tamanho" className="font-bold">Tamanho</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {sizes.map(size => <button key={size} type="button" onClick={() => toggleSize(size)} aria-pressed={selectedSizes.includes(size)} className={`min-h-11 rounded-full px-4 py-2 text-sm font-semibold ${selectedSizes.includes(size) ? 'bg-ink text-paper' : 'bg-sand text-ink hover:bg-ink hover:text-paper'}`}>{size}</button>)}
        </div>
      </section>
      <button type="button" onClick={() => setIsOpen(false)} className="mt-9 min-h-12 w-full rounded-full bg-clay px-6 py-3 font-semibold text-white transition hover:bg-ink">Aplicar filtros</button>
      <p className="mt-3 text-center text-xs leading-5 text-ink/55">Preço, cor e tamanho ficam registrados nesta tela. A categoria muda a lista na hora.</p>
    </aside>
  );
}
