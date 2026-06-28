import { ShieldCheck, Timer, Wallet, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const items = [
  {
    icon: Timer,
    title: "Fast response",
    text: "We answer calls quickly and aim for same-day visits whenever possible.",
  },
  {
    icon: Wallet,
    title: "Fair, upfront pricing",
    text: "No surprises. We explain the job and the price before we start.",
  },
  {
    icon: ShieldCheck,
    title: "Quality workmanship",
    text: "We back our work with a service guarantee. Done right, the first time.",
  },
  {
    icon: Users,
    title: "Bulacan-based, NCR-ready",
    text: "Your neighbors in Bulacan, ready to serve NCR too. We know local homes and what works for them.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-y bg-surface-muted">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why choose us"
          title="Reliable service you can count on"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/15 text-accent-foreground">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-foreground">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
