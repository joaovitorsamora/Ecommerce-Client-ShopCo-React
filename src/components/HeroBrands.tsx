import { Link } from 'react-router-dom';
interface HeroBrandsProps { brands?: Array<{ logo: string; alt: string }>; }
const hrefs: Record<string, string> = { Casual: '/category/casual', Formal: '/category/formal', Festa: '/category/party', Treino: '/category/gym', Novidades: '/#newarrivals' };
export const HeroBrands: React.FC<HeroBrandsProps> = ({ brands }) => (
  <nav className="border-b border-ink/10 bg-white" aria-label="Categorias em destaque">
    <ul id="brands" className="shell flex items-center gap-2 overflow-x-auto py-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {brands?.map(brand => (
        <li key={brand.alt} className="shrink-0">
          <Link to={hrefs[brand.alt] || '/category/casual'} className="block rounded-full bg-bone px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.12em] text-ink transition hover:bg-ink hover:text-white">
            {brand.logo ? <img src={brand.logo} alt={brand.alt} className="max-h-6 object-contain" /> : brand.alt}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);
