import { createFileRoute } from "@tanstack/react-router";
import { MainLayout } from "@/layouts/MainLayout";
import { ServicesPage } from "@/pages/Services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Bulacan Plumbing & Home Repair" },
      {
        name: "description",
        content:
          "Plumbing, water pump & heater, renovation, tile works, carpentry, painting, and electrical services in Bulacan & NCR.",
      },
      { property: "og:title", content: "Services — Bulacan Plumbing & Home Repair" },
      {
        property: "og:description",
        content: "Full list of services we offer across Bulacan & NCR.",
      },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesRoute,
});

function ServicesRoute() {
  return (
    <MainLayout>
      <ServicesPage />
    </MainLayout>
  );
}
