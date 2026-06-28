import { createFileRoute } from "@tanstack/react-router";
import { MainLayout } from "@/layouts/MainLayout";
import { GalleryPage } from "@/pages/Gallery";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Recent Projects in Bulacan & NCR" },
      {
        name: "description",
        content:
          "See recent plumbing, renovation, and electrical projects we've completed across Bulacan & NCR.",
      },
      { property: "og:title", content: "Gallery — Bulacan Plumbing & Home Repair" },
      {
        property: "og:description",
        content: "Real homes, real results. Browse our recent work.",
      },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryRoute,
});

function GalleryRoute() {
  return (
    <MainLayout>
      <GalleryPage />
    </MainLayout>
  );
}
