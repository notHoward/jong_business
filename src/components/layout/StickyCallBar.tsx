import { trackContact } from "@/utils/analytics";
import { smsHref, telHref } from "@/utils/phone";
import { MessageCircle, Phone } from "lucide-react";

export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2 p-2">
        <a
          href={telHref}
          onClick={() => trackContact("call", "sticky_bar")}
          className="flex items-center justify-center gap-2 rounded-lg bg-accent px-3 py-3 text-sm font-semibold text-accent-foreground"
        >
          <Phone className="h-4 w-4" />
          Call now
        </a>
        <a
          href={smsHref}
          onClick={() => trackContact("sms", "sticky_bar")}
          className="flex items-center justify-center gap-2 rounded-lg bg-primary px-3 py-3 text-sm font-semibold text-primary-foreground"
        >
          <MessageCircle className="h-4 w-4" />
          Text Us
        </a>
      </div>
    </div>
  );
}
