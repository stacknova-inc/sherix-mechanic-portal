interface EmptyStateProps {
  title: string;
  description?: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="flex min-h-[220px] items-center justify-center rounded-2xl border border-dashed border-[var(--border-muted)] bg-white p-8 text-center dark:border-white/10 dark:bg-black">
      <div>
        <p className="font-extrabold text-brand-dark dark:text-white">{title}</p>
        {description ? <p className="mt-2 text-sm text-[var(--text-muted)] dark:text-white/55">{description}</p> : null}
      </div>
    </div>
  );
}
