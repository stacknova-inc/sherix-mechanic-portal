import { Lock } from "lucide-react";

interface PermissionDeniedStateProps {
  title: string;
  description: string;
}

export function PermissionDeniedState({ title, description }: PermissionDeniedStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-[var(--border-muted)] bg-white px-6 py-14 text-center dark:border-white/10 dark:bg-black"
    >
      <span className="flex size-10 items-center justify-center rounded-lg bg-white text-[var(--text-muted)] dark:bg-white/10" aria-hidden="true">
        <Lock className="size-5" />
      </span>
      <p className="font-extrabold text-brand-dark dark:text-white">{title}</p>
      <p className="max-w-md text-sm text-[var(--text-muted)] dark:text-white/55">{description}</p>
    </div>
  );
}
