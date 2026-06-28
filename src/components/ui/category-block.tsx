import { Check } from "lucide-react";
import type { ServiceCategory } from "@/data/services";

export function CategoryBlock({ category }: { category: ServiceCategory }) {
  const Icon = category.icon;
  return (
    <article className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Icon className="h-6 w-6" />
        </span>
        <div>
          <h3 className="font-display text-xl font-bold text-foreground">
            {category.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{category.description}</p>
        </div>
      </div>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {category.services.map((s) => (
          <li key={s} className="flex items-start gap-2 text-sm text-foreground">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-trust" />
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
