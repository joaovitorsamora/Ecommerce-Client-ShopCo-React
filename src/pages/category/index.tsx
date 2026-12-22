import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ListFilter } from 'lucide-react';
import debounce from 'lodash.debounce';
import { DefaultPage } from '../../components/DefaultPage';
import { ProductCard } from '../../components/shared/ProductCard';
import { FilterMenu } from '../../components/Filter';
import { useFetchProducts } from '../../hooks/useFetchProducts';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '../../components/ui/pagination';
const labels: Record<string, string> = { casual: 'Casual', formal: 'Formal', party: 'Festa', gym: 'Treino' };
export const CategoryPage = () => {
  const { category = 'casual' } = useParams();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.trim().toLowerCase() || '';
  const { products } = useFetchProducts();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(9);
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => { setCurrentPage(1); }, [category, query]);
  useEffect(() => {
    const handleSize = () => setItemsPerPage(window.innerWidth <= 640 ? 6 : window.innerWidth <= 1024 ? 9 : window.innerWidth >= 1920 ? 16 : 12);
    const debounced = debounce(handleSize, 200);
    handleSize();
    window.addEventListener('resize', debounced);
    return () => window.removeEventListener('resize', debounced);
  }, []);
  const filtered = useMemo(() => products.filter(product => {
    const inCategory = product.style === category;
    const matchesQuery = !query || product.title.toLowerCase().includes(query) || product.style?.toLowerCase().includes(query);
    return inCategory && matchesQuery;
  }), [products, category, query]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const currentItems = filtered.slice((safePage - 1) * itemsPerPage, safePage * itemsPerPage);
  return (
    <DefaultPage>
      <section className="border-b border-ink/10 bg-bone">
        <div className="shell py-10 sm:py-14">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ink/50">Categoria VESTE</p>
          <h2 className="mt-2 font-display text-[clamp(3rem,8vw,6rem)] font-bold leading-[0.92]">{query ? 'Busca' : labels[category] || category}</h2>
          <p className="mt-4 max-w-2xl leading-7 text-ink/65">
            {query ? `${filtered.length} resultado(s) para "${searchParams.get('q')}" dentro de ${labels[category] || category}.` : `${filtered.length} peça(s) para comparar preço, avaliação e detalhe sem pressa.`}
          </p>
        </div>
      </section>
      <section className="shell flex gap-8 py-8 sm:py-12">
        <FilterMenu isOpen={isOpen} setIsOpen={setIsOpen} />
        <div className="min-w-0 flex-1">
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink/55">Página {safePage} de {totalPages}</p>
            <button type="button" onClick={() => setIsOpen(true)} aria-expanded={isOpen} aria-controls="filtros-categoria" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-semibold text-paper xl:hidden">
              <ListFilter aria-hidden="true" className="size-5" /> Filtros
            </button>
          </div>
          {currentItems.length ? (
            <div className="grid grid-cols-1 gap-6 min-[520px]:grid-cols-2 sm:gap-8 xl:grid-cols-3 2xl:grid-cols-4">
              {currentItems.map(product => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="border border-dashed border-ink/25 bg-bone p-8 text-center">
              <h3 className="font-display text-3xl font-bold">Nada por aqui ainda.</h3>
              <p className="mx-auto mt-3 max-w-md leading-7 text-ink/65">Nenhuma peça encontrada para esta categoria ou busca. Volte para o casual e continue explorando.</p>
              <Link to="/category/casual" className="mt-6 inline-flex rounded-full bg-ink px-6 py-3 font-semibold text-paper">Ver categoria casual</Link>
            </div>
          )}
          {filtered.length > itemsPerPage && (
            <Pagination className="mt-10" aria-label="Paginação de produtos">
              <PaginationContent>
                <PaginationItem><PaginationPrevious href="#" aria-label="Página anterior" onClick={event => { event.preventDefault(); setCurrentPage(page => Math.max(1, page - 1)); }} /></PaginationItem>
                {Array.from({ length: totalPages }, (_, index) => index + 1).map(page => (
                  <PaginationItem key={page}>
                    <PaginationLink href="#" isActive={page === safePage} aria-label={`Ir para a página ${page}`} onClick={event => { event.preventDefault(); setCurrentPage(page); }}>{page}</PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem><PaginationNext href="#" aria-label="Próxima página" onClick={event => { event.preventDefault(); setCurrentPage(page => Math.min(totalPages, page + 1)); }} /></PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </div>
      </section>
    </DefaultPage>
  );
};
