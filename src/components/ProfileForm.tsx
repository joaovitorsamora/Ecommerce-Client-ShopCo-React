import { FormEvent, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { X } from 'lucide-react';
import { RootState } from '../app/store';
import { setName, setEmail, setPassword } from '../features/profile/profileSlice';
export const ProfileForm = ({ onClose }: { onClose: () => void }) => {
  const dispatch = useDispatch();
  const profile = useSelector((state: RootState) => state.profile);
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const res = await fetch(`${process.env.REACT_APP_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: profile.name, email: profile.email, password: profile.password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Não foi possível concluir agora.');
      if (isLogin) {
        localStorage.setItem('token', data.token);
        setMessage('Login feito. Bem-vindo de volta.');
        setTimeout(onClose, 1000);
      } else {
        setMessage('Conta criada. Agora faça login.');
        setIsLogin(true);
      }
    } catch (err: any) {
      setMessage(err.message || 'Não foi possível concluir agora.');
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-ink/60 p-0 backdrop-blur-sm sm:place-items-center sm:p-4" onClick={onClose}>
      <section role="dialog" aria-modal="true" aria-labelledby="perfil-titulo" className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-[2rem] bg-paper p-6 shadow-soft sm:max-w-md sm:rounded-[2rem] sm:p-8" onClick={event => event.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label="Fechar perfil" className="absolute right-4 top-4 grid size-11 place-items-center rounded-full hover:bg-sand"><X aria-hidden="true" /></button>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-clay">Conta VESTE</p>
        <h2 id="perfil-titulo" className="mt-2 font-display text-4xl font-bold tracking-tight">{isLogin ? 'Que bom te ver.' : 'Crie sua conta.'}</h2>
        <form onSubmit={handleSubmit} className="mt-7 grid gap-4">
          {!isLogin && (
            <div>
              <label htmlFor="perfil-nome" className="mb-2 block font-semibold">Nome completo</label>
              <input id="perfil-nome" type="text" autoComplete="name" required value={profile.name} onChange={event => dispatch(setName(event.target.value))} placeholder="Seu nome" className="h-[3.25rem] w-full rounded-2xl border border-ink/20 bg-white px-4 py-3" />
            </div>
          )}
          <div>
            <label htmlFor="perfil-email" className="mb-2 block font-semibold">E-mail</label>
            <input id="perfil-email" type="email" autoComplete="email" required value={profile.email} onChange={event => dispatch(setEmail(event.target.value))} placeholder="voce@exemplo.com" className="w-full rounded-2xl border border-ink/20 bg-white px-4 py-3" />
          </div>
          <div>
            <label htmlFor="perfil-senha" className="mb-2 block font-semibold">Senha</label>
            <input id="perfil-senha" type="password" autoComplete={isLogin ? 'current-password' : 'new-password'} required value={profile.password} onChange={event => dispatch(setPassword(event.target.value))} placeholder="Sua senha" className="w-full rounded-2xl border border-ink/20 bg-white px-4 py-3" />
          </div>
          <button type="submit" disabled={loading} className="min-h-[3.25rem] rounded-full bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-clay disabled:cursor-wait disabled:opacity-60">
            {loading ? 'Aguarde...' : isLogin ? 'Entrar' : 'Criar conta'}
          </button>
        </form>
        {message && <p role="status" className="mt-4 rounded-2xl bg-sand px-4 py-3 text-sm font-medium">{message}</p>}
        <p className="mt-5 text-center text-sm text-ink/65">
          {isLogin ? 'Ainda não tem conta?' : 'Já tem conta?'}{' '}
          <button type="button" onClick={() => setIsLogin(value => !value)} className="font-bold text-ink underline underline-offset-4">{isLogin ? 'Criar conta' : 'Entrar'}</button>
        </p>
      </section>
    </div>
  );
};
