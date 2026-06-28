import { MapPin } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { SectionHeading } from "@/components/ui/section-heading";

export function ServiceArea() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading
          eyebrow="Service area"
          title="Serving homes across Bulacan & NCR"
          subtitle="Don't see your town? Call us — we likely cover it too."
        />
        <div className="mt-8 flex flex-wrap gap-2">
          {siteConfig.serviceAreas.map((area) => (
            <span
              key={area}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground"
            >
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
