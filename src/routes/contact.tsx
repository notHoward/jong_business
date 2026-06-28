import { createFileRoute } from "@tanstack/react-router";
import { MainLayout } from "@/layouts/MainLayout";
import { ContactPage } from "@/pages/Contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Bulacan Plumbing & Home Repair" },
      {
        name: "description",
        content:
          "Call 0977 481 2906 or message us for plumbing, renovation, and electrical services in Bulacan & NCR.",
      },
      { property: "og:title", content: "Contact — Bulacan Plumbing & Home Repair" },
      {
        property: "og:description",
        content: "Call, text, or message us. Fast response.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactRoute,
});

function ContactRoute() {
  return (
    <MainLayout>
      <ContactPage />
    </MainLayout>
  );
}
