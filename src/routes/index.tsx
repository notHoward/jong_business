import { createFileRoute } from "@tanstack/react-router";
import { MainLayout } from "@/layouts/MainLayout";
import { HomePage } from "@/pages/Home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bulacan Plumbing & Home Repair — Trusted Local Service" },
      {
        name: "description",
        content:
          "Fast, reliable plumbing, water systems, renovation, and electrical services across Bulacan & NCR. Call 0977 481 2906.",
      },
      { property: "og:title", content: "Bulacan Plumbing & Home Repair" },
      {
        property: "og:description",
        content:
          "Trusted local plumbing and home repair in Bulacan & NCR. Fast response, fair pricing, quality workmanship.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: IndexRoute,
});

function IndexRoute() {
  return (
    <MainLayout>
      <HomePage />
    </MainLayout>
  );
}
