import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TypographyH1 } from './Typography/TypographyH1';
interface HeaderMenuProps { logoText: string; menuLinks?: Array<{ text: string; href: string }>; }
export const HeaderMenu: React.FC<HeaderMenuProps> = ({ logoText, menuLinks = [] }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex items-center gap-3">
      <button type="button" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-controls="menu-principal" aria-label={open ? 'Fechar menu' : 'Abrir menu'} className="grid size-11 place-items-center rounded-full border border-ink/20 bg-paper lg:hidden">
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <Link to="/" aria-label="VESTE, página inicial" className="flex items-baseline gap-1">
        <TypographyH1 text={logoText} className="text-[28px] leading-none tracking-[-0.06em]" />
        <span aria-hidden="true" className="size-2 rounded-full bg-clay" />
      </Link>
      <nav aria-label="Categorias" className="ml-6 hidden lg:block">
        <ul className="flex items-center gap-6">
          {menuLinks.map(link => (
            <li key={`${link.text}-${link.href}`}>
              <a href={link.href} className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink/75 transition hover:text-clay">{link.text}</a>
            </li>
          ))}
        </ul>
      </nav>
      {open && (
        <nav id="menu-principal" aria-label="Menu móvel" className="absolute left-0 top-[calc(100%+14px)] z-50 w-64 rounded-3xl border border-ink/15 bg-paper p-3 shadow-soft lg:hidden">
          <ul className="grid gap-1">
            {menuLinks.map(link => (
              <li key={`${link.text}-${link.href}`}>
                <a href={link.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-semibold hover:bg-sand">{link.text}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
};
