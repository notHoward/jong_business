import { SectionHeading } from "@/components/ui/section-heading";
import { CategoryBlock } from "@/components/ui/category-block";
import { CallButton } from "@/components/ui/call-button";
import { serviceCategories } from "@/data/services";

export function ServicesPage() {
  return (
    <>
      <section className="bg-surface-muted">
        <div className="container-page py-14 md:py-20">
          <SectionHeading
            eyebrow="Services"
            title="Everything for your home, under one team"
            subtitle="From a leaky faucet to a full house extension — we handle it."
          />
          <div className="mt-6">
            <CallButton />
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {serviceCategories.map((c) => (
            <CategoryBlock key={c.id} category={c} />
          ))}
        </div>

        <div className="container-page mt-12 rounded-2xl border border-border bg-card p-6 text-center shadow-[var(--shadow-card)] sm:p-10">
          <h3 className="font-display text-2xl font-bold text-foreground">
            Don't see your problem here?
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Call us — chances are, we can help.
          </p>
          <div className="mt-5 flex justify-center">
            <CallButton />
          </div>
        </div>
      </section>
    </>
  );
}
