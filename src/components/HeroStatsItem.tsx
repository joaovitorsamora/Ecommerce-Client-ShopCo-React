interface HeroStatsItemProps {
  statsItem?: Array<{ text?: string; description?: string; fullWidth?: boolean; isDivider?: boolean }>;
}
export const HeroStatsItem: React.FC<HeroStatsItemProps> = ({ statsItem }) => (
  <ul className="grid grid-cols-3 divide-x divide-ink/15 border-y border-ink/15 bg-white/70 backdrop-blur">
    {statsItem?.filter(stats => !stats.isDivider).map((stats, index) => (
      <li key={`${stats.text}-${index}`} data-testid="lista-disable" className="min-w-0 px-3 py-4 sm:px-5">
        <p className="truncate font-display text-2xl font-bold leading-none sm:text-3xl">{stats.text}</p>
        <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink/55">{stats.description}</p>
      </li>
    ))}
  </ul>
);
