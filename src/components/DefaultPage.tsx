import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './sections/Header';
import { NewsLetterSection } from './NewsLetterSection';
import { FooterSection } from './FooterSection';
import { ProfileForm } from './ProfileForm';
export const DefaultPage = ({ children, className }: { children?: React.ReactNode; className?: string }) => {
  const [modal, setModal] = useState(false);
  return (
    <div className="min-h-screen overflow-x-clip bg-bone text-ink">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper">
        Pular para o conteúdo
      </a>
      <Header
        logoText="VESTE"
        menuLinks={[
          { text: 'Casual', href: '/category/casual' },
          { text: 'Formal', href: '/category/formal' },
          { text: 'Festa', href: '/category/party' },
          { text: 'Treino', href: '/category/gym' },
        ]}
        placeholder="Buscar camiseta, calça, vestido..."
        textPromo="Primeira compra com 20% de desconto no carrinho demonstrativo"
        textSignUp="Criar conta"
        handleOpenFormModal={() => setModal(true)}
      />
      <main id="conteudo" className={className}>
        <Outlet />
        {children}
      </main>
      {modal && <ProfileForm onClose={() => setModal(false)} />}
      <NewsLetterSection />
      <FooterSection />
    </div>
  );
};
