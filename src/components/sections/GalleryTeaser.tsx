import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { galleryItems } from "@/data/gallery";

export function GalleryTeaser() {
  const items = galleryItems.slice(0, 4);
  return (
    <section className="section-y">
      <div className="container-page">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading eyebrow="Our work" title="Recent projects" />
          <Link
            to="/gallery"
            className="hidden items-center gap-2 text-sm font-semibold text-primary hover:underline sm:inline-flex"
          >
            View gallery <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {items.map((item) => (
            <figure key={item.id} className="group overflow-hidden rounded-xl border border-border bg-card">
              <img
                src={item.image}
                alt={item.title}
                className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              <figcaption className="px-3 py-2 text-xs font-medium text-muted-foreground">
                {item.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
