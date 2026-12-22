import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
export const NewsLetterSection = () => {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSent(true); };
  return (
    <section className="mx-auto max-w-7xl px-4 pb-14 pt-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-clay p-6 text-white sm:p-10 lg:p-12">
        <p aria-hidden="true" className="absolute -right-3 -top-8 select-none font-display text-[9rem] font-bold italic leading-none text-white/15">oi</p>
        <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">Lista VESTE</p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-none tracking-tight sm:text-6xl">Novidade boa, sem encher sua caixa.</h2>
            <p className="mt-4 max-w-lg leading-7 text-white/80">Cadastro demonstrativo deste portfólio. Nenhum e-mail é enviado para servidor nesta versão.</p>
          </div>
          {sent ? (
            <p role="status" className="flex items-center gap-3 rounded-3xl bg-paper p-5 font-semibold text-ink"><CheckCircle2 aria-hidden="true" className="text-moss" /> Cadastro registrado nesta tela. Obrigado.</p>
          ) : (
            <form onSubmit={submit} className="grid gap-3">
              <label htmlFor="newsletter-email" className="font-semibold">Seu e-mail</label>
              <div className="relative">
                <Mail aria-hidden="true" className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink/45" />
                <input id="newsletter-email" name="email" type="email" required autoComplete="email" placeholder="voce@exemplo.com" className="h-14 w-full rounded-full border border-transparent bg-paper py-3 pl-12 pr-4 text-ink placeholder:text-ink/45" />
              </div>
              <button type="submit" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-paper hover:text-ink">
                Quero receber <ArrowRight aria-hidden="true" className="size-5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
