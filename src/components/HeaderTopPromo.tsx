import { TypographyP } from './Typography/TypographyP';
interface HeaderTopPromoProps { textPromo: string; textSignUp: string; onSignUp?: () => void; }
export const HeaderTopPromo: React.FC<HeaderTopPromoProps> = ({ textPromo, textSignUp, onSignUp }) => (
  <aside className="bg-ink px-4 py-2 text-center text-paper">
    <div className="shell flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
      <TypographyP text={textPromo} className="text-[11px] font-bold uppercase tracking-[0.14em] leading-5" />
      <button type="button" onClick={onSignUp} className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-white underline underline-offset-4">
        {textSignUp}
      </button>
    </div>
  </aside>
);
