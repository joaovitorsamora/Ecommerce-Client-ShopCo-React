import { Search } from 'lucide-react';
interface HeaderSearchProps {
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
  placeholder?: string;
  value?: string;
  autoFocus?: boolean;
  id?: string;
}
export const HeaderSearch: React.FC<HeaderSearchProps> = ({ onChange, onSubmit, placeholder, value, autoFocus, id = 'busca-produtos' }) => (
  <form role="search" onSubmit={onSubmit} className="relative w-full">
    <label htmlFor={id} className="sr-only">Buscar produtos</label>
    <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink/50" />
    <input id={id} name="q" type="search" value={value} autoFocus={autoFocus} placeholder={placeholder} onChange={onChange} className="h-12 w-full rounded-full border border-ink/15 bg-paper py-3 pl-12 pr-4 text-sm text-ink shadow-sm placeholder:text-ink/45" />
  </form>
);
