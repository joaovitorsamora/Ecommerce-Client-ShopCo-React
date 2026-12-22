import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
interface DressStyleSectionProps {
  title: string;
  clothesStyles: Array<{ image: string; categoria: string; alt: string; href: string; area: 'casual' | 'formal' | 'party' | 'gym' }>;
}
const labels = { casual: 'Casual', formal: 'Formal', party: 'Festa', gym: 'Treino' };
export const DressStyleSection: React.FC<DressStyleSectionProps> = ({ clothesStyles, title }) => (
  <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
    <div className="rounded-[2rem] bg-ink p-5 text-paper sm:p-8 lg:p-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="max-w-xl font-display text-4xl font-bold leading-none tracking-tight sm:text-6xl">{title}</h2>
        <p className="max-w-sm text-sm leading-6 text-paper/65">Quatro caminhos curtos para chegar na peça certa sem rolar uma loja inteira.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {clothesStyles.map((style, index) => (
          <figure key={`${style.area}-${index}`} className={`group relative min-h-64 overflow-hidden rounded-[1.5rem] bg-sand ${index === 1 || index === 2 ? 'lg:col-span-2' : ''}`}>
            <Link to={style.href} className="block h-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-clay" aria-label={`Ver categoria ${labels[style.area]}`}>
              <img src={style.image.replace('-desktop.png', '.png')} alt={style.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04] md:hidden" />
              <img src={style.image.includes('-desktop.png') ? style.image : style.image.replace('.png', '-desktop.png')} alt={style.alt} loading="lazy" className="absolute inset-0 hidden h-full w-full object-cover transition duration-500 group-hover:scale-[1.04] md:block" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
                <span className="font-display text-3xl font-bold italic">{labels[style.area]}</span>
                <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-paper text-ink transition group-hover:bg-clay group-hover:text-white"><ArrowUpRight className="size-5" /></span>
              </figcaption>
            </Link>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
