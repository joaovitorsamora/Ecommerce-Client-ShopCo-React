import { Link } from 'react-router-dom';
const columns = [
  { title: 'Comprar', links: [['Casual', '/category/casual'], ['Formal', '/category/formal'], ['Festa', '/category/party'], ['Treino', '/category/gym']] },
  { title: 'Sua conta', links: [['Carrinho', '/cart'], ['Novidades', '/#newarrivals'], ['Mais procurados', '/#onsale'], ['Página inicial', '/']] },
  { title: 'Projeto', links: [['Código no GitHub', 'https://github.com/joaovitorsamora/Ecommerce-Client-ShopCo-React'], ['Portfólio', 'https://joaosamoraportfolio.netlify.app/'], ['LinkedIn', 'https://www.linkedin.com/in/joao-vitor-samora']] },
];
export const FooterSection = () => (
  <footer className="border-t border-ink/10 bg-white">
    <div className="shell grid gap-12 py-14 lg:grid-cols-[1.2fr_2fr]">
      <div>
        <p className="font-display text-5xl font-bold uppercase leading-none tracking-[0.04em]">VESTE</p>
        <p className="mt-4 max-w-sm leading-7 text-ink/65">Roupa com presença, sem esforço. E-commerce demonstrativo com catálogo, busca, filtros, perfil e carrinho.</p>
        <ul className="mt-6 flex gap-3" aria-label="Redes sociais">
          <li><a href="https://x.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="grid size-11 place-items-center rounded-full border border-ink/15 hover:bg-bone"><img src="/assets/twitter.png" alt="" className="size-5 object-contain" /></a></li>
          <li><a href="https://www.facebook.com/?locale=pt_BR" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid size-11 place-items-center rounded-full border border-ink/15 hover:bg-bone"><img src="/assets/facebook.png" alt="" className="size-5 object-contain" /></a></li>
          <li><a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-11 place-items-center rounded-full border border-ink/15 hover:bg-bone"><img src="/assets/instagram.png" alt="" className="size-5 object-contain" /></a></li>
          <li><a href="https://github.com/joaovitorsamora" target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-11 place-items-center rounded-full border border-ink/15 hover:bg-bone"><img src="/assets/github.png" alt="" className="size-5 object-contain" /></a></li>
        </ul>
      </div>
      <nav aria-label="Links do rodapé" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
        {columns.map(column => (
          <section key={column.title}>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink">{column.title}</h2>
            <ul className="mt-4 grid gap-3">
              {column.links.map(([label, href]) => (
                <li key={label}>{href.startsWith('http') ? <a href={href} target="_blank" rel="noreferrer" className="font-medium text-ink/75 hover:text-ink">{label}</a> : <Link to={href} className="font-medium text-ink/75 hover:text-ink">{label}</Link>}</li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
    </div>
    <div className="border-t border-ink/10">
      <div className="shell flex flex-wrap items-center justify-between gap-4 py-5 text-sm text-ink/60">
        <p>© 2026 VESTE. Projeto demonstrativo, sem venda real.</p>
        <ul className="flex flex-wrap items-center gap-3" aria-label="Formas de pagamento ilustrativas">
          <li><img src="/assets/visa-icon.png" alt="Visa" className="h-6 object-contain" /></li>
          <li><img src="/assets/mastercard-icon.png" alt="Mastercard" className="h-6 object-contain" /></li>
          <li><img src="/assets/paypal-icon.png" alt="PayPal" className="h-6 object-contain" /></li>
          <li><img src="/assets/applepay-icon.png" alt="Apple Pay" className="h-6 object-contain" /></li>
          <li><img src="/assets/googlepay-icon.png" alt="Google Pay" className="h-6 object-contain" /></li>
        </ul>
      </div>
    </div>
  </footer>
);
