import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LogOut, Search, ShoppingBag, User } from 'lucide-react';
import { HeaderTopPromo } from '../HeaderTopPromo';
import { HeaderMenu } from '../HeaderMenu';
import { HeaderSearch } from '../HeaderSearch';
import { clearProfile } from '../../features/profile/profileSlice';
import { RootState } from '../../app/store';
interface HeaderProps {
  logoText: string;
  renderIcon?: () => React.ReactNode;
  menuLinks?: Array<{ text: string; href: string }>;
  placeholder?: string;
  textPromo: string;
  textSignUp: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleOpenFormModal: () => void;
}
export const Header: React.FC<HeaderProps> = ({ logoText, textPromo, textSignUp, menuLinks, placeholder, onChange, handleOpenFormModal }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [query, setQuery] = useState('');
  const [mobileSearch, setMobileSearch] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartCount = useSelector((state: RootState) => state.counter.items.reduce((sum, item) => sum + item.quantity, 0));
  const handleLogout = () => {
    localStorage.removeItem('token');
    dispatch(clearProfile());
    setToken(null);
    window.location.reload();
  };
  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const term = query.trim();
    navigate(term ? `/category/casual?q=${encodeURIComponent(term)}` : '/category/casual');
    setMobileSearch(false);
  };
  const changeQuery = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
    onChange?.(event);
  };
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/95 backdrop-blur">
      <HeaderTopPromo textPromo={textPromo} textSignUp={textSignUp} onSignUp={handleOpenFormModal} />
      <div className="shell flex items-center gap-2 py-2.5 sm:gap-3">
        <HeaderMenu logoText={logoText} menuLinks={menuLinks} />
        <div className="mx-4 hidden flex-1 md:block">
          <HeaderSearch value={query} onChange={changeQuery} onSubmit={handleSearch} placeholder={placeholder} />
        </div>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <button type="button" onClick={() => setMobileSearch(value => !value)} aria-expanded={mobileSearch} aria-label="Buscar produtos" className="grid size-11 place-items-center rounded-full hover:bg-bone md:hidden">
            <Search aria-hidden="true" />
          </button>
          {token ? (
            <button type="button" onClick={handleLogout} aria-label="Sair da conta" className="grid size-11 place-items-center rounded-full hover:bg-bone">
              <LogOut aria-hidden="true" />
            </button>
          ) : (
            <button type="button" onClick={handleOpenFormModal} aria-label="Entrar ou criar conta" className="grid size-11 place-items-center rounded-full hover:bg-bone">
              <User aria-hidden="true" />
            </button>
          )}
          <Link to="/cart" aria-label={`Abrir carrinho com ${cartCount} itens`} className="relative grid size-11 place-items-center rounded-full text-ink transition hover:bg-bone">
            <ShoppingBag aria-hidden="true" />
            {cartCount > 0 && <span className="absolute -right-1 -top-1 grid min-w-6 place-items-center rounded-full bg-ink px-1 text-xs font-bold text-white ring-2 ring-white">{cartCount}</span>}
          </Link>
        </div>
      </div>
      {mobileSearch && (
        <div className="shell border-t border-ink/10 py-3 md:hidden">
          <HeaderSearch id="busca-produtos-movel" value={query} autoFocus onChange={changeQuery} onSubmit={handleSearch} placeholder={placeholder} />
        </div>
      )}
    </header>
  );
};
