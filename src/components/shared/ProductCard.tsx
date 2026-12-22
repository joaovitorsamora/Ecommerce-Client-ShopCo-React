import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductType } from '../../types/ProductType';
const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const ProductCard = ({ product }: { product: ProductType }) => {
  const productDetailPage = process.env.REACT_APP_PRODUCT_DETAIL_PAGE || 'product-details';
  return (
    <Link to={`/${productDetailPage}/${product.id}`} className="group block h-full rounded-[1.6rem] focus-visible:outline-none" aria-label={`Ver detalhes de ${product.title}`}>
      <article className="flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-ink/10 bg-paper transition duration-300 group-hover:-translate-y-1 group-hover:shadow-soft group-focus-visible:ring-4 group-focus-visible:ring-clay/50">
        <div className="relative overflow-hidden bg-sand">
          <img src={product.image} alt={product.title} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
          {product.discount && <span className="absolute left-4 top-4 rounded-full bg-clay px-3 py-1 font-mono text-xs font-bold text-white">{product.discount}</span>}
          <span aria-hidden="true" className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full bg-paper text-ink transition group-hover:bg-ink group-hover:text-paper"><ArrowUpRight className="size-5" /></span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-base font-bold leading-snug" data-testid="mock-product">{product.title}</h3>
          <div className="mt-3 flex items-center gap-2" role="img" aria-label={`Avaliação: ${product.review} de 5 estrelas`}>
            <img src={product.starsReviewImage} alt="" aria-hidden="true" className="h-4 w-auto" />
            <span className="font-mono text-xs text-ink/60">{product.review}/5</span>
          </div>
          <div className="mt-auto flex flex-wrap items-baseline gap-2 pt-5">
            <p className="text-xl font-extrabold">{money.format(product.price)}</p>
            {product.oldPrice && <span className="text-sm text-ink/45 line-through">{money.format(product.oldPrice)}</span>}
          </div>
        </div>
      </article>
    </Link>
  );
};
