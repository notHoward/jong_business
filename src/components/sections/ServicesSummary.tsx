import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";
import { topServices } from "@/data/services";

export function ServicesSummary() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading
          eyebrow="What we do"
          title="Services we offer"
          subtitle="One team for plumbing, renovation, finishing, and electrical work."
        />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {topServices.map((s) => (
            <ServiceCard key={s.name} icon={s.icon} name={s.name} />
          ))}
        </div>
        <div className="mt-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            See all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
