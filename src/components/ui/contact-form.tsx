import { useState, type FormEvent } from "react";
import { z } from "zod";
import { siteConfig } from "@/data/siteConfig";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(80, "Name is too long"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20, "Phone number is too long")
    .regex(/^[0-9+\-()\s]+$/, "Phone can only contain digits and + - ( )"),
  message: z
    .string()
    .trim()
    .min(10, "Please add a bit more detail (10+ characters)")
    .max(1000, "Message is too long (max 1000 characters)"),
});

type Errors = Partial<Record<"name" | "phone" | "message", string>>;

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const parsed = contactSchema.safeParse({
      name: data.get("name"),
      phone: data.get("phone"),
      message: data.get("message"),
    });

    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    const { name, phone, message } = parsed.data;
    const subject = encodeURIComponent("Service Inquiry");
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\n\n${message}`,
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
  }

  const inputCls =
    "w-full rounded-lg border bg-surface px-3 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";
  const fieldBorder = (err?: string) =>
    err ? "border-destructive" : "border-input focus:border-primary";

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="sr-only">Name</label>
          <input
            id="cf-name"
            name="name"
            maxLength={80}
            placeholder="Your name"
            aria-invalid={!!errors.name}
            className={`${inputCls} ${fieldBorder(errors.name)}`}
          />
          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="cf-phone" className="sr-only">Phone</label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            maxLength={20}
            placeholder="Phone number"
            aria-invalid={!!errors.phone}
            className={`${inputCls} ${fieldBorder(errors.phone)}`}
          />
          {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" className="sr-only">Message</label>
        <textarea
          id="cf-message"
          name="message"
          rows={4}
          maxLength={1000}
          placeholder="Tell us about the job (e.g. leak under sink, water heater install)"
          aria-invalid={!!errors.message}
          className={`${inputCls} ${fieldBorder(errors.message)}`}
        />
        {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
      </div>
      <button
        type="submit"
        className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground hover:bg-accent/90"
      >
        Send Inquiry
      </button>
      {sent && (
        <p className="text-xs text-muted-foreground">
          Opening your email app… If nothing happens, please call {siteConfig.phoneDisplay}.
        </p>
      )}
    </form>
  );
}
