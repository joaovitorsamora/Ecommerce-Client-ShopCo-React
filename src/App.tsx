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
        titleText="Roupa com presença, sem esforço."
        descriptionText="Uma vitrine de moda direta ao ponto: encontre a peça, confira o detalhe, escolha o tamanho e monte o carrinho em poucos toques."
        stats={[
          { text: '4', description: 'categorias para navegar' },
          { text: 'Redux', description: 'carrinho e perfil globais' },
          { text: 'SWR', description: 'catálogo com cache', fullWidth: true },
        ]}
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
        title="Escolha pelo clima do dia"
        clothesStyles={[
          { image: './assets/casual.png', alt: 'Homem usando roupa casual', href: '/category/casual', categoria: 'casual', area: 'casual' },
          { image: './assets/formal.png', alt: 'Homem usando roupa formal', href: '/category/formal', categoria: 'formal', area: 'formal' },
          { image: './assets/party.png', alt: 'Mulher usando roupa para festa', href: '/category/party', categoria: 'party', area: 'party' },
          { image: './assets/gym.png', alt: 'Homem usando roupa para academia', href: '/category/gym', categoria: 'gym', area: 'gym' },
        ]}
      />
      <CarrouselTestimonial testimonial={testimonials} layout="carrousel" text="Quem vestiu, contou" />
    </>
  );
}
export default App;
