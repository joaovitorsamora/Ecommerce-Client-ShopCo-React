import { Link } from 'react-router-dom';
import { ProductType } from '../../types/ProductType';
import { localStarsImage } from './stars';
const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const ProductCard = ({ product }: { product: ProductType }) => {
  const productDetailPage = process.env.REACT_APP_PRODUCT_DETAIL_PAGE || 'product-details';
  return (
    <Link to={`/${productDetailPage}/${product.id}`} className="group block focus-visible:outline-none" aria-label={`Ver detalhes de ${product.title}`}>
      <li className="flex min-w-[min(295px,82vw)] snap-center gap-3">
        <article className="m-auto w-[295px] max-w-full" key={product.id}>
          <img className="h-[297px] w-[295px] max-w-full rounded-[20px] bg-bone object-cover" src={product.image} alt={product.title} loading="lazy" />
          <h4 className="pt-2 text-base font-bold text-ink" data-testid="mock-product">{product.title}</h4>
          <div className="flex items-center gap-3 px-0 py-1" role="img" aria-label={`Avaliação: ${product.review} de 5 estrelas`}>
            <img src={localStarsImage(product.starsReviewImage, product.review)} alt="Stars review" aria-hidden="true" className="h-5 w-auto" />
            <p className="text-xs text-ink/55">{product.review}/5{product.reviewsCount ? ` (${product.reviewsCount})` : ''}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xl font-bold text-ink">{money.format(product.price)}</p>
            {product.oldPrice && <span className="text-sm text-ink/45 line-through">{money.format(product.oldPrice)}</span>}
            {product.discount && <span className="text-sm font-bold text-ink">{product.discount}</span>}
          </div>
        </article>
      </li>
    </Link>
  );
};
