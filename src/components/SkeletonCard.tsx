import { Skeleton } from './ui/Skeleton';
export const SkeletonCard = () => (
  <div role="status" aria-label="Carregando produtos" className="overflow-hidden rounded-[1.6rem] border border-ink/10 bg-paper">
    <Skeleton className="aspect-[4/5] w-full rounded-none" />
    <div className="grid gap-3 p-5">
      <Skeleton className="h-5 w-4/5" />
      <Skeleton className="h-4 w-2/5" />
      <Skeleton className="h-6 w-1/3" />
    </div>
  </div>
);
