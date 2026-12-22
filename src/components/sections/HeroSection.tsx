import { Link } from 'react-router-dom';
import { HeroStatsItem } from '../HeroStatsItem';
import { HeroBrands } from '../HeroBrands';
interface HeroSectionProps {
  titleText: string;
  descriptionText: string;
  stats?: Array<{ text?: string; description?: string; fullWidth?: boolean; isDivider?: boolean }>;
  brands?: Array<{ logo: string; alt: string }>;
}
export const HeroSection: React.FC<HeroSectionProps> = ({ titleText, descriptionText, stats, brands }) => (
  <section className="bg-white">
    <div className="relative overflow-hidden bg-bone">
      <img src="/assets/banner-hero.png" alt="Pessoa usando roupa casual da coleção VESTE" className="absolute inset-0 h-full w-full object-cover object-[72%_center] opacity-90" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/10 sm:via-white/70" />
      <div className="shell relative flex min-h-[clamp(30rem,78svh,52rem)] flex-col justify-center py-14 sm:py-20">
        <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-ink/60">Nova coleção</p>
        <h2 className="mt-3 max-w-[12ch] font-display text-[clamp(3.2rem,11vw,8.5rem)] font-bold leading-[0.9] text-ink">{titleText}</h2>
        <p className="mt-5 max-w-md text-base leading-7 text-ink/70 sm:text-lg">{descriptionText}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#newarrivals" className="inline-flex min-h-12 items-center rounded-full bg-ink px-7 py-3 text-sm font-bold uppercase tracking-[0.06em] text-white transition hover:bg-ink/80">Comprar novidades</a>
          <Link to="/category/gym" className="inline-flex min-h-12 items-center rounded-full bg-white px-7 py-3 text-sm font-bold uppercase tracking-[0.06em] text-ink ring-1 ring-ink/20 transition hover:ring-ink">Ver treino</Link>
        </div>
        <div className="mt-12 max-w-xl"><HeroStatsItem statsItem={stats} /></div>
      </div>
    </div>
    <HeroBrands brands={brands} />
  </section>
);
