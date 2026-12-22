interface HeroBrandsProps { brands?: Array<{ logo: string; alt: string }>; }
export const HeroBrands: React.FC<HeroBrandsProps> = ({ brands }) => (
  <div className="overflow-hidden border-y border-ink bg-ink py-4 text-paper" aria-label="Categorias em destaque">
    <ul id="brands" className="flex min-w-max items-center gap-10 px-5">
      {brands?.map(brand => (
        <li key={brand.alt} className="flex items-center gap-10 whitespace-nowrap">
          {brand.logo ? <img src={brand.logo} alt={brand.alt} className="max-h-8 object-contain brightness-0 invert" /> : <span className="font-display text-2xl font-bold italic">{brand.alt}</span>}
          <span aria-hidden="true" className="size-2 rounded-full bg-clay" />
        </li>
      ))}
    </ul>
  </div>
);
