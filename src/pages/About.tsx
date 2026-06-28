import { ShieldCheck, Timer, BadgeCheck, Heart } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { CallButton, MessageButton } from "@/components/ui/call-button";

const badges = [
  { icon: Timer, title: "On-time arrival" },
  { icon: ShieldCheck, title: "Workmanship guarantee" },
  { icon: BadgeCheck, title: "Years of experience" },
  { icon: Heart, title: "Honest, friendly service" },
];

export function AboutPage() {
  return (
    <>
      <section className="bg-surface-muted">
        <div className="container-page py-14 md:py-20">
          <SectionHeading
            eyebrow="About us"
            title="A local team you can trust"
            subtitle="We're a Bulacan-based crew serving NCR, with years of hands-on experience in plumbing, renovation, finishing, and electrical work. Our goal is simple: do the job right, keep things clean, and make sure you're happy with the result."
          />
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl font-bold text-foreground">Our promise</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Every job — big or small — gets our full attention. We arrive on time, explain the problem clearly,
              quote a fair price before starting, and clean up after ourselves. If something isn't right, we make it right.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CallButton />
              <MessageButton type="sms" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {badges.map(({ icon: Icon, title }) => (
              <div key={title} className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <Icon className="h-6 w-6 text-trust" />
                <p className="mt-3 text-sm font-semibold text-foreground">{title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceArea />
    </>
  );
}
