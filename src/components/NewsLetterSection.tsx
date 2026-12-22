import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
export const NewsLetterSection = () => {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSent(true); };
  return (
    <section className="shell pb-14 pt-6 sm:pb-20">
      <div className="relative overflow-hidden bg-ink p-6 text-white sm:p-10 lg:p-14">
        
        <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/60">Lista VESTE</p>
            <h2 className="mt-3 max-w-[14ch] font-display text-[clamp(2.6rem,6vw,4.8rem)] font-bold leading-[0.95]">Novidade boa, sem encher sua caixa.</h2>
            <p className="mt-4 max-w-lg leading-7 text-white/80">Cadastro demonstrativo deste portfólio. Nenhum e-mail é enviado para servidor nesta versão.</p>
          </div>
          {sent ? (
            <p role="status" className="flex items-center gap-3 bg-white p-5 font-semibold text-ink"><CheckCircle2 aria-hidden="true" className="text-ink" /> Cadastro registrado nesta tela. Obrigado.</p>
          ) : (
            <form onSubmit={submit} className="grid gap-3">
              <label htmlFor="newsletter-email" className="font-semibold">Seu e-mail</label>
              <div className="relative">
                <Mail aria-hidden="true" className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink/45" />
                <input id="newsletter-email" name="email" type="email" required autoComplete="email" placeholder="voce@exemplo.com" className="h-14 w-full rounded-full border border-transparent bg-white py-3 pl-12 pr-4 font-medium text-ink placeholder:text-ink/45" />
              </div>
              <button type="submit" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold uppercase tracking-[0.08em] text-ink transition hover:bg-bone">
                Quero receber <ArrowRight aria-hidden="true" className="size-5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
