import heroImg from "@/assets/hero.jpg";
import { CallButton, MessageButton } from "@/components/ui/call-button";
import { Clock, MapPin, ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface-muted">
      <div className="container-page grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-trust/10 px-3 py-1 text-xs font-semibold text-trust">
            <ShieldCheck className="h-3.5 w-3.5" />
            Trusted local service — Bulacan & NCR
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl md:text-6xl">
            Plumbing & home repair, done right.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            From leaks and clogs to renovation and electrical — fast response, fair pricing, quality
            workmanship. Tawag na lang kayo.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <CallButton label="Call now" />
            <MessageButton type="sms" label="Text / SMS" />
          </div>
          <ul className="mt-6 grid gap-2 text-sm text-muted-foreground sm:grid-cols-3">
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" /> Same-day response
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" /> Bulacan & NCR
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" /> Workmanship guarantee
            </li>
          </ul>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-primary/5" />
          <img
            src={heroImg}
            alt="Professional plumber fixing a kitchen sink"
            className="aspect-[4/5] w-full rounded-2xl object-cover shadow-[var(--shadow-card)]"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
