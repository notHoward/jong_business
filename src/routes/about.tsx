import { createFileRoute } from "@tanstack/react-router";
import { MainLayout } from "@/layouts/MainLayout";
import { AboutPage } from "@/pages/About";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Bulacan Plumbing & Home Repair" },
      {
        name: "description",
        content:
          "Bulacan-based team with years of experience in plumbing, renovation, and electrical work. Serving Bulacan & NCR. Honest, on-time, guaranteed.",
      },
      { property: "og:title", content: "About Us — Bulacan Plumbing & Home Repair" },
      {
        property: "og:description",
        content: "Meet the local team behind the work.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutRoute,
});

function AboutRoute() {
  return (
    <MainLayout>
      <AboutPage />
    </MainLayout>
  );
}
