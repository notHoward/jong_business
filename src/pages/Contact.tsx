import { Phone, MessageCircle, Mail, Clock, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/ui/contact-form";
import { siteConfig } from "@/data/siteConfig";
import { telHref, smsHref, mailHref, messengerHref } from "@/utils/phone";

const channels = [
  { icon: Phone, label: "Call", value: siteConfig.phoneDisplay, href: telHref, accent: true },
  { icon: MessageCircle, label: "SMS", value: siteConfig.phoneDisplay, href: smsHref },
  { icon: MessageCircle, label: "Messenger", value: "Send a message", href: messengerHref },
  { icon: Mail, label: "Email", value: siteConfig.email, href: mailHref },
];

export function ContactPage() {
  return (
    <>
      <section className="bg-surface-muted">
        <div className="container-page py-14 md:py-20">
          <SectionHeading
            eyebrow="Contact"
            title="Let's get your job done"
            subtitle="Call or message anytime during business hours. We'll respond fast."
          />
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-10 md:grid-cols-2">
          <div>
            <div className="grid gap-3 sm:grid-cols-2">
              {channels.map(({ icon: Icon, label, value, href, accent }) => (
                <a
                  key={label}
                  href={href}
                  className={`flex items-center gap-3 rounded-xl border p-4 transition-colors ${
                    accent
                      ? "border-accent bg-accent text-accent-foreground hover:bg-accent/90"
                      : "border-border bg-card text-foreground hover:border-primary/40"
                  }`}
                >
                  <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${accent ? "bg-accent-foreground/10" : "bg-primary/10 text-primary"}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider opacity-80">{label}</span>
                    <span className="block text-sm font-semibold">{value}</span>
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <h3 className="font-display text-lg font-bold text-foreground">Business hours</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> {siteConfig.hours}</li>
                <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Serving Bulacan & NCR</li>
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
            <h3 className="font-display text-xl font-bold text-foreground">Send a message</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Share the details and we'll get right back to you.
            </p>
            <div className="mt-5">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
