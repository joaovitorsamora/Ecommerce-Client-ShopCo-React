import { Link } from 'react-router-dom';
interface DressStyleSectionProps {
  title: string;
  clothesStyles: Array<{ image: string; categoria: string; alt: string; href: string; area: 'casual' | 'formal' | 'party' | 'gym' }>;
}
const labels = { casual: 'Casual', formal: 'Formal', party: 'Festa', gym: 'Treino' };
const gridAreaClasses = {
  casual: 'md:col-span-1 md:row-span-1',
  formal: 'md:col-span-2 md:row-span-1',
  party: 'md:col-span-2 md:row-span-1',
  gym: 'md:col-span-1 md:row-span-1',
};
export const DressStyleSection: React.FC<DressStyleSectionProps> = ({ clothesStyles, title }) => (
  <section className="mx-4 my-[54px] rounded-[20px] bg-bone lg:mx-[100px] lg:mb-[80px]">
    <h2 className="px-4 pb-[20px] pt-[40px] text-center font-display text-[2rem] font-bold uppercase leading-none text-ink sm:px-[56px]">{title}</h2>
    <div className="mx-4 flex flex-col gap-4 pb-8 md:mx-0 md:grid md:grid-cols-3 md:grid-rows-2 md:gap-4 md:px-[64px] md:pb-[76px]">
      {clothesStyles.map((style, index) => (
        <figure key={`${style.area}-${index}`} className={`group relative overflow-hidden rounded-[20px] bg-white ${gridAreaClasses[style.area]}`}>
          <Link to={style.href} className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-inset" aria-label={`Ver categoria ${labels[style.area]}`}>
            <img src={style.image} alt={style.alt} loading="lazy" className="aspect-[4/5] w-full rounded-[20px] object-cover object-top transition duration-500 group-hover:scale-[1.03] md:aspect-auto md:h-full md:min-h-[320px]" />
            <figcaption className="absolute left-0.5 top-2 rounded px-3 py-1 font-display text-[1.35rem] font-bold uppercase leading-none text-ink">{labels[style.area]}</figcaption>
          </Link>
        </figure>
      ))}
    </div>
  </section>
);
