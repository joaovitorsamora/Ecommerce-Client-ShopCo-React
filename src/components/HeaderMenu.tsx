import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TypographyH1 } from './Typography/TypographyH1';
interface HeaderMenuProps { logoText: string; menuLinks?: Array<{ text: string; href: string }>; }
export const HeaderMenu: React.FC<HeaderMenuProps> = ({ logoText, menuLinks = [] }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex items-center gap-3">
      <button type="button" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-controls="menu-principal" aria-label={open ? 'Fechar menu' : 'Abrir menu'} className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-bone lg:hidden">
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <Link to="/" aria-label="VESTE, página inicial" className="flex items-baseline gap-1">
        <TypographyH1 text={logoText} className="font-display text-[32px] font-bold uppercase leading-none tracking-[0.04em]" />
        
      </Link>
      <nav aria-label="Categorias" className="ml-6 hidden lg:block">
        <ul className="flex items-center gap-6">
          {menuLinks.map(link => (
            <li key={`${link.text}-${link.href}`}>
              <a href={link.href} className="text-[13px] font-bold uppercase tracking-[0.1em] text-ink/75 transition hover:text-ink">{link.text}</a>
            </li>
          ))}
        </ul>
      </nav>
      {open && (
        <nav id="menu-principal" aria-label="Menu móvel" className="absolute left-0 top-[calc(100%+14px)] z-50 w-[min(16rem,86vw)] border border-ink/15 bg-white p-2 lg:hidden">
          <ul className="grid gap-1">
            {menuLinks.map(link => (
              <li key={`${link.text}-${link.href}`}>
                <a href={link.href} onClick={() => setOpen(false)} className="block px-4 py-3 text-sm font-bold uppercase tracking-[0.08em] hover:bg-bone">{link.text}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
};
