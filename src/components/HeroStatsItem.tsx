interface HeroStatsItemProps {
  statsItem?: Array<{ text?: string; description?: string; fullWidth?: boolean; isDivider?: boolean }>;
}
export const HeroStatsItem: React.FC<HeroStatsItemProps> = ({ statsItem }) => (
  <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/15 bg-ink/15 sm:grid-cols-3">
    {statsItem?.filter(stats => !stats.isDivider).map((stats, index) => (
      <li key={`${stats.text}-${index}`} data-testid="lista-disable" className={`bg-paper/85 p-4 sm:p-5 ${stats.fullWidth ? 'col-span-2 sm:col-span-1' : ''}`}>
        <p className="font-display text-3xl font-bold leading-none">{stats.text}</p>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.13em] text-ink/60">{stats.description}</p>
      </li>
    ))}
  </ul>
);
