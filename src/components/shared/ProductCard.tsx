import { Link } from 'react-router-dom';
import { ProductType } from '../../types/ProductType';
const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const ProductCard = ({ product }: { product: ProductType }) => {
  const productDetailPage = process.env.REACT_APP_PRODUCT_DETAIL_PAGE || 'product-details';
  const colors = Array.isArray(product.colors) ? product.colors.slice(0, 4) : [];
  return (
    <Link to={`/${productDetailPage}/${product.id}`} className="group block h-full focus-visible:outline-none" aria-label={`Ver detalhes de ${product.title}`}>
      <article className="flex h-full flex-col rounded-[1.75rem] bg-white p-3 shadow-soft ring-1 ring-ink/10 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-editorial group-focus-visible:ring-2 group-focus-visible:ring-ink group-focus-visible:ring-offset-2 sm:p-4">
        <div className="relative overflow-hidden rounded-[1.25rem] bg-bone">
          <img src={product.image} alt={product.title} loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
          {product.discount && <span className="absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white">{product.discount}</span>}
          {product.style && <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-ink">{product.style}</span>}
        </div>
        <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
          <h3 className="text-base font-bold leading-6 text-ink" data-testid="mock-product">{product.title}</h3>
          <div className="mt-3 flex items-center gap-2" role="img" aria-label={`Avaliação: ${product.review} de 5 estrelas`}>
            <img src={product.starsReviewImage} alt="" aria-hidden="true" className="h-3.5 w-auto" />
            <span className="text-xs font-medium text-ink/55">{product.review}/5{product.reviewsCount ? ` (${product.reviewsCount})` : ''}</span>
          </div>
          {colors.length > 0 && (
            <ul className="mt-4 flex items-center gap-2" aria-label="Cores disponíveis">
              {colors.map(color => (
                <li key={color}><span aria-hidden="true" className="block size-4 rounded-full border border-ink/25" style={{ backgroundColor: color }} /></li>
              ))}
            </ul>
          )}
          <div className="mt-auto flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-5">
            <p className="text-xl font-extrabold text-ink">{money.format(product.price)}</p>
            {product.oldPrice && <span className="text-sm font-medium text-ink/45 line-through">{money.format(product.oldPrice)}</span>}
          </div>
        </div>
      </article>
    </Link>
  );
};
