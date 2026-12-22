import { TypographyP } from './Typography/TypographyP';
interface HeaderTopPromoProps { textPromo: string; textSignUp: string; onSignUp?: () => void; }
export const HeaderTopPromo: React.FC<HeaderTopPromoProps> = ({ textPromo, textSignUp, onSignUp }) => (
  <aside className="bg-ink px-4 py-2 text-center text-paper">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
      <TypographyP text={textPromo} className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] leading-5" />
      <button type="button" onClick={onSignUp} className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ffb59d] underline underline-offset-4">
        {textSignUp}
      </button>
    </div>
  </aside>
);
