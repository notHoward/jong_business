import { Clock, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { telHref } from "@/utils/phone";
import { ContactForm } from "@/components/ui/contact-form";
import { CallButton, MessageButton } from "@/components/ui/call-button";

export function ContactCTA() {
  return (
    <section className="section-y bg-primary text-primary-foreground">
      <div className="container-page grid gap-10 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Get in touch
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            Need help? Tawag na.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-primary-foreground/80">
            Call or message us anytime during business hours. We'll get back to you fast.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <CallButton />
            <MessageButton type="sms" variant="ghost" label="Send SMS" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" />
          </div>

          <ul className="mt-8 space-y-3 text-sm text-primary-foreground/85">
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-accent" />
              <a href={telHref} className="hover:underline">{siteConfig.phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-accent" />
              {siteConfig.hours}
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-accent" />
              Based in Bulacan · Serving NCR
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-card p-6 text-card-foreground shadow-[var(--shadow-card)]">
          <h3 className="font-display text-lg font-bold">Send an inquiry</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Tell us about the job and we'll get right back to you.
          </p>
          <div className="mt-5">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
