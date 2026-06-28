// Gallery data — to add/replace photos:
// 1. Run: lovable-assets create --file <path> --filename <name>.jpg > src/assets/gallery/<name>.jpg.asset.json
// 2. Import the .asset.json below and add an entry to `galleryItems`.

import sinkPlumbing from "@/assets/gallery/undersink.jpg";
import ceilingPipeInstall from "@/assets/gallery/ceiling_pipe.png";
import concreteWaterproofing from "@/assets/gallery/concrete-waterproofing.png";
import teamOnsite from "@/assets/gallery/team-onsite-renovation.jpg";
// import ceilingPipe from "@/assets/gallery/ceiling_pipe.png";

export type GalleryItem = {
  id: string;
  title: string;
  category: "Plumbing" | "Renovation" | "Electrical";
  image: string;
  beforeImage?: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "sink-plumbing",
    title: "Under-sink plumbing repair",
    category: "Plumbing",
    image: sinkPlumbing,
  },
  {
    id: "ceiling-pipe-install",
    title: "Overhead pipe installation",
    category: "Plumbing",
    image: ceilingPipeInstall,
  },
  {
    id: "concrete-waterproofing",
    title: "Concrete & waterproofing works",
    category: "Renovation",
    image: concreteWaterproofing,
  },
  {
    id: "team-onsite",
    title: "On-site team work",
    category: "Renovation",
    image: teamOnsite,
  },
];

export const beforeAfter: {
  id: string;
  title: string;
  before: string;
  after: string;
}[] = [];
