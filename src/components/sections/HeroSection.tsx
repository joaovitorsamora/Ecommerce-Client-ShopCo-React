import { Link } from 'react-router-dom';
import { HeroBrands } from '../HeroBrands';
interface HeroSectionProps {
  titleText: string;
  descriptionText: string;
  brands?: Array<{ logo: string; alt: string }>;
}
export const HeroSection: React.FC<HeroSectionProps> = ({ titleText, descriptionText, brands }) => (
  <section className="bg-white">
    <div className="bg-bone">
      <div className="shell grid items-center gap-8 py-8 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-16 xl:gap-20">
        <div className="order-2 lg:order-1">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-ink/60">Nova coleção</p>
          <h2 className="mt-3 max-w-[12ch] font-display text-[clamp(3.2rem,10vw,8rem)] font-bold leading-[0.9] text-ink">{titleText}</h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-ink/70 sm:text-lg">{descriptionText}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#newarrivals" className="inline-flex min-h-12 items-center rounded-full bg-ink px-7 py-3 text-sm font-bold uppercase tracking-[0.06em] text-white shadow-soft transition hover:bg-ink/80">Comprar novidades</a>
            <Link to="/category/gym" className="inline-flex min-h-12 items-center rounded-full bg-white px-7 py-3 text-sm font-bold uppercase tracking-[0.06em] text-ink ring-1 ring-ink/20 transition hover:ring-ink">Ver treino</Link>
          </div>
        </div>
        <figure className="order-1 mx-auto w-full max-w-[34rem] lg:order-2 lg:max-w-[38rem]">
          <img src="/assets/banner-hero.jpg" alt="Casal usando jaquetas jeans pretas sobre moletons brancos" width={1170} height={1344} loading="eager" decoding="async" className="aspect-[1170/1344] h-auto w-full rounded-[2rem] bg-white object-contain object-top shadow-soft ring-1 ring-ink/10" />
        </figure>
      </div>
    </div>
    <HeroBrands brands={brands} />
  </section>
);
