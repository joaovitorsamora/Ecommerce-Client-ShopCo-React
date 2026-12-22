import { ArrowDownRight } from 'lucide-react';
import { HeroStatsItem } from '../HeroStatsItem';
import { HeroBrands } from '../HeroBrands';
interface HeroSectionProps {
  titleText: string;
  descriptionText: string;
  stats?: Array<{ text?: string; description?: string; fullWidth?: boolean; isDivider?: boolean }>;
  brands?: Array<{ logo: string; alt: string }>;
}
export const HeroSection: React.FC<HeroSectionProps> = ({ titleText, descriptionText, stats, brands }) => (
  <section className="texture-grid relative overflow-hidden">
    <p aria-hidden="true" className="text-outline pointer-events-none absolute -right-4 top-4 select-none font-display text-[clamp(6rem,22vw,19rem)] font-bold italic leading-none">veste</p>
    <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:pb-20 lg:pt-16">
      <div>
        <p className="mb-5 inline-flex rounded-full border border-ink/20 bg-paper px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]">Nova coleção demonstrativa</p>
        <h2 className="max-w-3xl font-display text-[clamp(3.4rem,13vw,7.5rem)] font-bold leading-[0.88] tracking-[-0.055em]">{titleText}</h2>
        <p className="mt-6 max-w-xl text-base leading-7 text-ink/70 sm:text-lg">{descriptionText}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#newarrivals" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-clay">
            Ver novidades <ArrowDownRight aria-hidden="true" className="size-5" />
          </a>
          <a href="/category/casual" className="inline-flex min-h-12 items-center rounded-full border border-ink/25 bg-paper/80 px-6 py-3 font-semibold transition hover:border-ink">Explorar categorias</a>
        </div>
        <div className="mt-10 max-w-2xl"><HeroStatsItem statsItem={stats} /></div>
      </div>
      <figure className="relative mx-auto w-full max-w-xl lg:justify-self-end">
        <div aria-hidden="true" className="absolute -left-3 -top-3 h-full w-full rounded-[2rem] border border-ink" />
        <img src="/assets/banner-hero.png" alt="Pessoa usando roupa casual da coleção VESTE" className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-soft" />
        <figcaption className="absolute bottom-5 left-5 rounded-full bg-paper px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.15em]">Casual com acabamento</figcaption>
      </figure>
    </div>
    <HeroBrands brands={brands} />
  </section>
);
