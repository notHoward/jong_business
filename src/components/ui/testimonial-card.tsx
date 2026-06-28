import { Quote } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
      <Quote className="h-6 w-6 text-accent" />
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground">
        "{t.quote}"
      </blockquote>
      <figcaption className="mt-4 border-t border-border pt-4">
        <p className="text-sm font-semibold text-foreground">{t.name}</p>
        <p className="text-xs text-muted-foreground">{t.location}</p>
      </figcaption>
    </figure>
  );
}
