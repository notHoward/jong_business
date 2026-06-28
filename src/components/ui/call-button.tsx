import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";
import { trackContact, type ContactChannel } from "@/utils/analytics";
import { mailHref, messengerHref, smsHref, telHref } from "@/utils/phone";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-[48px]";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-foreground hover:bg-accent/90 shadow-[var(--shadow-cta)]",
  secondary: "bg-primary text-primary-foreground hover:bg-primary/90",
  ghost: "bg-transparent text-foreground border border-border hover:bg-muted",
};

function ContactOptions() {
  const channels: Array<{
    icon: typeof Phone;
    label: string;
    href: string;
    channel: ContactChannel;
    accent?: boolean;
    value: string;
  }> = [
    {
      icon: Phone,
      label: "Call",
      href: telHref,
      channel: "call",
      accent: true,
      value: siteConfig.phoneDisplay,
    },
    {
      icon: MessageCircle,
      label: "SMS",
      href: smsHref,
      channel: "sms",
      value: siteConfig.phoneDisplay,
    },
    { icon: Mail, label: "Email", href: mailHref, channel: "email", value: siteConfig.email },
  ];

  return (
    <div className="p-6">
      <div className="grid gap-3">
        {channels.map(({ icon: Icon, label, href, accent, channel, value }) => (
          <a
            key={label}
            href={href}
            onClick={() => trackContact(channel, "contact_modal")}
            className={cn(
              "flex items-center gap-3 rounded-xl border p-4 transition-colors",
              accent
                ? "border-accent bg-accent text-accent-foreground hover:bg-accent/90"
                : "border-border bg-card text-foreground hover:border-primary/40",
            )}
          >
            <span
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                accent ? "bg-accent-foreground/10" : "bg-primary/10 text-primary",
              )}
            >
              <Icon className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold uppercase tracking-wider opacity-80">
                {label}
              </span>
              <span className="block truncate text-sm font-semibold">{value}</span>
            </span>
          </a>
        ))}
      </div>

      {siteConfig.messengerUrl && siteConfig.messengerUrl !== "https://m.me/yourpage" && (
        <a
          href={messengerHref}
          onClick={() => trackContact("messenger", "contact_modal")}
          className="mt-3 flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-foreground transition-colors hover:border-primary/40"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <MessageCircle className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-semibold uppercase tracking-wider opacity-80">
              Messenger
            </span>
            <span className="block truncate text-sm font-semibold">Send a message</span>
          </span>
        </a>
      )}
    </div>
  );
}

export function CallButton({
  variant = "primary",
  className,
  label,
  source = "cta",
}: {
  variant?: Variant;
  className?: string;
  label?: string;
  source?: string;
}) {
  const [open, setOpen] = useState(false);

  const displayLabel = label ?? "Call now";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <a
        href={telHref}
        onClick={() => trackContact("call", `${source}_mobile`)}
        className={cn(base, variants[variant], "md:hidden", className)}
      >
        <Phone className="h-4 w-4" />
        {displayLabel}
      </a>

      <button
        type="button"
        onClick={() => {
          trackContact("call", `${source}_modal_open`);
          setOpen(true);
        }}
        className={cn(base, variants[variant], "hidden md:inline-flex", className)}
      >
        <Phone className="h-4 w-4" />
        {displayLabel}
      </button>

      <DialogContent className="max-w-sm overflow-hidden p-0">
        <div className="bg-primary p-6 text-primary-foreground">
          <DialogHeader className="space-y-2 text-center">
            <DialogTitle className="text-xl font-bold text-primary-foreground">
              Get in touch
            </DialogTitle>
            <DialogDescription className="text-primary-foreground/80">
              Choose how you want to reach us
            </DialogDescription>
          </DialogHeader>
        </div>
        <ContactOptions />
      </DialogContent>
    </Dialog>
  );
}

export function MessageButton({
  variant = "secondary",
  className,
  label = "Message Us",
  type = "sms",
  source = "cta",
}: {
  variant?: Variant;
  className?: string;
  label?: string;
  type?: "sms" | "messenger" | "email";
  source?: string;
}) {
  const href = type === "messenger" ? messengerHref : type === "email" ? mailHref : smsHref;
  const Icon = type === "email" ? Mail : MessageCircle;
  const channel: ContactChannel =
    type === "messenger" ? "messenger" : type === "email" ? "email" : "sms";
  return (
    <a
      href={href}
      onClick={() => trackContact(channel, source)}
      className={cn(base, variants[variant], className)}
    >
      <Icon className="h-4 w-4" />
      {label}
    </a>
  );
}
