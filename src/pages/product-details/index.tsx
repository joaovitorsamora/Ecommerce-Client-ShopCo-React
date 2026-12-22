import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import debounce from 'lodash.debounce';
import { DefaultPage } from '../../components/DefaultPage';
import { CarrouselTestimonial } from '../../components/CarrouselTestimonial';
import { CarrouselProduct } from '../../components/CarrouselProduct';
import { ProductCard } from '../../components/shared/ProductCard';
import { ProductType } from '../../types/ProductType';
import { AppDispatch } from '../../app/store';
import { adicionarProduto } from '../../features/counter/counterSlice';
import { useFetchProducts } from '../../hooks/useFetchProducts';
import { ProductDetailCard } from './ProductDetailCard';
export const ProductDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const idNumber = id ? Number(id) : undefined;
  const url = process.env.REACT_APP_PRODUCTS;
  const { products, testimonials } = useFetchProducts();
  const [quantity, setQuantity] = useState(1);
  const [compact, setCompact] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const related = useMemo(() => products.filter((product: ProductType) => product.review > 4 && product.id !== idNumber).slice(0, 4), [products, idNumber]);
  const product = useMemo(() => products.find((item: ProductType) => item.id === idNumber), [products, idNumber]);
  useEffect(() => {
    const handleResize = () => setCompact(window.innerWidth <= 1024);
    const debounced = debounce(handleResize, 200);
    handleResize();
    window.addEventListener('resize', debounced);
    return () => window.removeEventListener('resize', debounced);
  }, []);
  if (!product) {
    return (
      <DefaultPage>
        <section className="mx-auto max-w-3xl px-4 py-20 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-clay">Produto não encontrado</p>
          <h2 className="mt-3 font-display text-5xl font-bold tracking-tight">Essa peça saiu da vitrine.</h2>
          <p className="mx-auto mt-4 max-w-lg leading-7 text-ink/65">Ela pode ter mudado de endereço ou ainda não carregou no catálogo.</p>
          <Link to="/category/casual" className="mt-7 inline-flex rounded-full bg-ink px-6 py-3 font-semibold text-paper">Voltar para a loja</Link>
        </section>
      </DefaultPage>
    );
  }
  const imageURL = url ? `${url}/${idNumber}/image` : product.image;
  const starsReviewImage = url ? `${url}/${idNumber}/starsReviewImage` : product.starsReviewImage;
  const handleAddToCart = () => dispatch(adicionarProduto({ id: product.id, name: product.title, price: product.price, quantity, image: imageURL }));
  return (
    <DefaultPage>
      <nav aria-label="Caminho da página" className="mx-auto max-w-7xl px-4 pt-6 text-sm text-ink/60 sm:px-6 lg:px-8">
        <Link to="/" className="hover:text-clay">Início</Link> <span aria-hidden="true">/</span> <Link to={`/category/${product.style || 'casual'}`} className="hover:text-clay">Categoria</Link> <span aria-hidden="true">/</span> <span aria-current="page" className="font-semibold text-ink">{product.title}</span>
      </nav>
      <ProductDetailCard product={product} imageURL={imageURL} starsReviewImage={starsReviewImage} quantity={quantity} setQuantity={setQuantity} handleAddToCart={handleAddToCart} />
      <CarrouselTestimonial testimonial={testimonials} layout={compact ? 'carrousel' : 'grid'} text="Avaliações de quem comprou" />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-8 border-b border-ink/15 pb-5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-clay">Continue olhando</p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">Você também pode gostar</h2>
        </div>
        {compact ? <CarrouselProduct products={related} layout="carrousel" /> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{related.map(item => <ProductCard key={item.id} product={item} />)}</div>}
      </section>
    </DefaultPage>
  );
};
