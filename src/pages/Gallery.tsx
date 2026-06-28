import { useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { CallButton } from "@/components/ui/call-button";
import { Lightbox } from "@/components/ui/lightbox";
import { galleryItems, beforeAfter } from "@/data/gallery";

const filters = ["All", "Plumbing", "Renovation", "Electrical"] as const;
type Filter = (typeof filters)[number];

export function GalleryPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items =
    filter === "All"
      ? galleryItems
      : galleryItems.filter((i) => i.category === filter);

  const open = (idx: number) => setLightboxIndex(idx);
  const close = () => setLightboxIndex(null);
  const prev = () =>
    setLightboxIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length));
  const next = () =>
    setLightboxIndex((i) => (i === null ? i : (i + 1) % items.length));

  return (
    <>
      <section className="bg-surface-muted">
        <div className="container-page py-14 md:py-20">
          <SectionHeading
            eyebrow="Gallery"
            title="Recent work across Bulacan & NCR"
            subtitle="A look at some of our recent jobs. Real homes, real results."
          />
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <div className="mb-8 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  filter === f
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary/40"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => open(idx)}
                className="group block overflow-hidden rounded-xl border border-border bg-card text-left focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="flex items-center justify-between px-3 py-2 text-xs">
                  <span className="truncate font-medium text-foreground">{item.title}</span>
                  <span className="ml-2 shrink-0 text-muted-foreground">{item.category}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-16">
            <SectionHeading eyebrow="Before & After" title="See the difference" />
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {beforeAfter.map((ba) => (
                <div
                  key={ba.id}
                  className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)]"
                >
                  <h4 className="mb-3 font-semibold text-foreground">{ba.title}</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <figure>
                      <img
                        src={ba.before}
                        alt={`${ba.title} before`}
                        className="aspect-square w-full rounded-lg object-cover"
                        loading="lazy"
                      />
                      <figcaption className="mt-1 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Before
                      </figcaption>
                    </figure>
                    <figure>
                      <img
                        src={ba.after}
                        alt={`${ba.title} after`}
                        className="aspect-square w-full rounded-lg object-cover"
                        loading="lazy"
                      />
                      <figcaption className="mt-1 text-center text-xs font-medium uppercase tracking-wider text-trust">
                        After
                      </figcaption>
                    </figure>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex justify-center">
            <CallButton label="Start your project — call us" />
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          items={items}
          index={lightboxIndex}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </>
  );
}
