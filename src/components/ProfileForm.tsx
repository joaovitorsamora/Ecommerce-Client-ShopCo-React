import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AuthForm } from './AuthForm';

export const ProfileForm = ({ onClose }: { onClose: () => void }) => {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-ink/60 p-0 backdrop-blur-sm sm:place-items-center sm:p-4" onClick={onClose}>
      <section role="dialog" aria-modal="true" aria-label="Conta VESTE" className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-[2rem] bg-paper p-6 sm:max-w-md sm:rounded sm:p-8" onClick={event => event.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label="Fechar perfil" className="absolute right-4 top-4 grid size-11 place-items-center rounded-full hover:bg-sand"><X aria-hidden="true" /></button>
        <AuthForm onAuthenticated={() => window.setTimeout(onClose, 700)} />
      </section>
    </div>
  );
};
