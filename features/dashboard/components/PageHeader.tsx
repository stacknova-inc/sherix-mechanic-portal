interface PageHeaderProps {
  title: string;
  description: string;
  actions?: React.ReactNode;
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h1 className="text-[30px] font-bold tracking-tight text-brand-dark dark:text-white md:text-[36px]">
          {title}
        </h1>
        <p className="mt-2 text-[15px] text-[var(--text-muted)] dark:text-white/55">{description}</p>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
    </div>
  );
}
