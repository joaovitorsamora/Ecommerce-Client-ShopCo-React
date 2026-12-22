import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
interface DressStyleSectionProps {
  title: string;
  clothesStyles: Array<{ image: string; categoria: string; alt: string; href: string; area: 'casual' | 'formal' | 'party' | 'gym' }>;
}
const labels = { casual: 'Casual', formal: 'Formal', party: 'Festa', gym: 'Treino' };
export const DressStyleSection: React.FC<DressStyleSectionProps> = ({ clothesStyles, title }) => (
  <section className="shell py-4 sm:py-8">
    <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
      <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-none text-ink">{title}</h2>
      <p className="text-sm font-medium text-ink/55">Quatro categorias, direto ao ponto.</p>
    </div>
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {clothesStyles.map((style, index) => (
        <figure key={`${style.area}-${index}`} className="group relative overflow-hidden bg-bone">
          <Link to={style.href} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-inset" aria-label={`Ver categoria ${labels[style.area]}`}>
            <img src={style.image.replace('-desktop.png', '.png')} alt={style.alt} loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-[1.03] md:hidden" />
            <img src={style.image.includes('-desktop.png') ? style.image : style.image.replace('.png', '-desktop.png')} alt={style.alt} loading="lazy" className="hidden aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-[1.03] md:block" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4 sm:p-5">
              <span className="font-display text-2xl font-bold uppercase leading-none text-white sm:text-3xl">{labels[style.area]}</span>
              <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-ink transition group-hover:bg-ink group-hover:text-white"><ArrowUpRight className="size-5" /></span>
            </figcaption>
          </Link>
        </figure>
      ))}
    </div>
  </section>
);
