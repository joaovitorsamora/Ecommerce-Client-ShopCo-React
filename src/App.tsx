import { useNavigate } from 'react-router-dom';
import { HeroSection } from './components/sections/HeroSection';
import { ProductSection } from './containers/ProductSection';
import { DressStyleSection } from './components/DressStyleSection';
import { CarrouselTestimonial } from './components/CarrouselTestimonial';
import { useFilteredProducts } from './hooks/useFilteredProducts';
import { useFetchProducts } from './hooks/useFetchProducts';
function App() {
  const navigate = useNavigate();
  const { filteredProducts } = useFilteredProducts();
  const { products, testimonials } = useFetchProducts();
  return (
    <>
      <HeroSection
        titleText="Vista o seu ritmo."
        descriptionText="Casual, formal, festa e treino em uma vitrine limpa e direta. Encontre a peça, escolha o tamanho e monte o carrinho em poucos toques."
        brands={[
          { logo: '', alt: 'Casual' },
          { logo: '', alt: 'Formal' },
          { logo: '', alt: 'Festa' },
          { logo: '', alt: 'Treino' },
          { logo: '', alt: 'Novidades' },
        ]}
      />
      <ProductSection id="newarrivals" title="Chegaram agora" btnTitle="Ver a categoria casual" buttonOnClick={() => navigate('/category/casual')} products={products} />
      <ProductSection id="onsale" title="Mais procurados" btnTitle="Ver peças formais" buttonOnClick={() => navigate('/category/formal')} products={filteredProducts} />
      <DressStyleSection
        title="Compre por categoria"
        clothesStyles={[
          { image: '/assets/category-casual.jpg', alt: 'Sete modelos com looks casuais atuais', href: '/category/casual', categoria: 'casual', area: 'casual' },
          { image: '/assets/category-formal.jpg', alt: 'Sete modelos com looks formais atuais', href: '/category/formal', categoria: 'formal', area: 'formal' },
          { image: '/assets/category-party.jpg', alt: 'Sete modelos com looks de festa atuais', href: '/category/party', categoria: 'party', area: 'party' },
          { image: '/assets/category-gym.jpg', alt: 'Sete modelos com looks de treino atuais', href: '/category/gym', categoria: 'gym', area: 'gym' },
        ]}
      />
      <CarrouselTestimonial testimonial={testimonials} layout="carrousel" text="Quem veste VESTE" />
    </>
  );
}
export default App;
