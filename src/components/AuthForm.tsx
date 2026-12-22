import { FormEvent, useId, useState } from 'react';
import { useDispatch } from 'react-redux';
import { setEmail, setName } from '../features/profile/profileSlice';

interface AuthFormProps {
  initialMode?: 'login' | 'register';
  onAuthenticated?: () => void;
  heading?: string;
}

export const AuthForm = ({ initialMode = 'login', onAuthenticated, heading }: AuthFormProps) => {
  const dispatch = useDispatch();
  const uid = useId().replace(/:/g, '');
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [name, setLocalName] = useState('');
  const [email, setLocalEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const isLogin = mode === 'login';

  const requestAuth = async (endpoint: string) => {
    const baseUrl = process.env.REACT_APP_BASE_URL;
    if (!baseUrl) throw new Error('A API de contas não está configurada nesta versão.');
    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Não foi possível concluir agora.');
    return data;
  };

  const finishAuthentication = (token: string, successMessage: string) => {
    localStorage.setItem('token', token);
    dispatch(setName(name));
    dispatch(setEmail(email));
    setPassword('');
    setMessage(successMessage);
    onAuthenticated?.();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      if (isLogin) {
        const data = await requestAuth('/auth/login');
        if (!data.token) throw new Error('A API não retornou a sessão. Tente entrar novamente.');
        finishAuthentication(data.token, 'Login feito. Bem-vindo de volta.');
        return;
      }
      const registerData = await requestAuth('/auth/register');
      if (registerData.token) {
        finishAuthentication(registerData.token, 'Conta criada e login feito.');
        return;
      }
      try {
        const loginData = await requestAuth('/auth/login');
        if (!loginData.token) throw new Error('Sessão não retornada.');
        finishAuthentication(loginData.token, 'Conta criada e login feito.');
      } catch {
        setMode('login');
        setMessage('Conta criada. Entre com o e-mail e a senha que você acabou de cadastrar.');
      }
    } catch (error: any) {
      setMessage(error.message || 'Não foi possível concluir agora.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ink/50">Conta VESTE</p>
      <h2 id={`${uid}-titulo`} className="mt-2 font-display text-4xl font-bold leading-none tracking-tight">
        {heading || (isLogin ? 'Que bom te ver.' : 'Crie sua conta.')}
      </h2>
      <div className="mt-6 grid grid-cols-2 rounded-full bg-sand p-1" role="tablist" aria-label="Acesso à conta">
        <button type="button" role="tab" aria-selected={isLogin} onClick={() => setMode('login')} className={`min-h-11 rounded-full px-4 font-bold transition ${isLogin ? 'bg-ink text-white' : 'text-ink/65 hover:text-ink'}`}>Entrar</button>
        <button type="button" role="tab" aria-selected={!isLogin} onClick={() => setMode('register')} className={`min-h-11 rounded-full px-4 font-bold transition ${!isLogin ? 'bg-ink text-white' : 'text-ink/65 hover:text-ink'}`}>Criar conta</button>
      </div>
      <form onSubmit={handleSubmit} className="mt-6 grid gap-4" aria-labelledby={`${uid}-titulo`}>
        {!isLogin && (
          <div>
            <label htmlFor={`${uid}-nome`} className="mb-2 block font-semibold">Nome completo</label>
            <input id={`${uid}-nome`} type="text" autoComplete="name" required value={name} onChange={event => setLocalName(event.target.value)} placeholder="Seu nome" className="min-h-[3.25rem] w-full rounded border border-ink/20 bg-white px-4 py-3" />
          </div>
        )}
        <div>
          <label htmlFor={`${uid}-email`} className="mb-2 block font-semibold">E-mail</label>
          <input id={`${uid}-email`} type="email" autoComplete="email" required value={email} onChange={event => setLocalEmail(event.target.value)} placeholder="voce@exemplo.com" className="min-h-[3.25rem] w-full rounded border border-ink/20 bg-white px-4 py-3" />
        </div>
        <div>
          <label htmlFor={`${uid}-senha`} className="mb-2 block font-semibold">Senha</label>
          <input id={`${uid}-senha`} type="password" autoComplete={isLogin ? 'current-password' : 'new-password'} required value={password} onChange={event => setPassword(event.target.value)} placeholder="Sua senha" className="min-h-[3.25rem] w-full rounded border border-ink/20 bg-white px-4 py-3" />
        </div>
        <button type="submit" disabled={loading} className="min-h-[3.25rem] rounded-full bg-ink px-6 py-3 font-bold text-white transition hover:bg-ink/80 disabled:cursor-wait disabled:opacity-60">
          {loading ? 'Aguarde...' : isLogin ? 'Entrar e continuar' : 'Criar conta e continuar'}
        </button>
      </form>
      {message && <p role="status" className="mt-4 rounded bg-sand px-4 py-3 text-sm font-medium leading-6">{message}</p>}
    </div>
  );
};
