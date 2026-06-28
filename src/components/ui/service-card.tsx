import type { LucideIcon } from "lucide-react";

export function ServiceCard({
  icon: Icon,
  name,
}: {
  icon: LucideIcon;
  name: string;
}) {
  return (
    <div className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-5 text-center shadow-[var(--shadow-card)] transition-colors hover:border-primary/30">
      <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-6 w-6" />
      </span>
      <p className="text-sm font-semibold text-foreground">{name}</p>
    </div>
  );
}
