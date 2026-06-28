import {
  Wrench,
  Droplets,
  ShowerHead,
  Flame,
  Hammer,
  PaintBucket,
  Plug,
  type LucideIcon,
} from "lucide-react";

export type ServiceCategory = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  services: string[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "plumbing",
    title: "Plumbing & Water Systems",
    description: "Leaks, clogs, lines, drainage — fixed right the first time.",
    icon: Droplets,
    services: [
      "General plumbing",
      "Water line & sanitary line",
      "Water leak tracing",
      "Overflow repair",
      "Tanggal bara (declogging)",
      "Floor drain installation",
    ],
  },
  {
    id: "fixtures",
    title: "Fixtures & Repairs",
    description: "Showers, faucets, toilets, and sinks — repaired or replaced.",
    icon: ShowerHead,
    services: [
      "Shower repair",
      "Faucet / gripo repair",
      "Bowl (toilet) repair",
      "Lababo (sink) repair",
    ],
  },
  {
    id: "pump-heater",
    title: "Water Pump & Heater",
    description: "Reliable installation and repair for daily comfort.",
    icon: Flame,
    services: [
      "Water pump installation",
      "Water pump repair",
      "Water heater installation",
    ],
  },
  {
    id: "renovation",
    title: "Renovation & Construction",
    description: "From small upgrades to full extensions.",
    icon: Hammer,
    services: [
      "Renovation",
      "House extension",
      "Masonry",
      "Tile works",
      "Plastering",
      "Flooring",
    ],
  },
  {
    id: "finishing",
    title: "Carpentry & Finishing",
    description: "Clean, durable finishes that last.",
    icon: PaintBucket,
    services: [
      "Carpentry",
      "Cabinet works",
      "Ceiling works",
      "Painting",
      "Repainting",
    ],
  },
  {
    id: "electrical",
    title: "Electrical",
    description: "Safe installations and dependable repairs.",
    icon: Plug,
    services: ["Electrician repair", "Electrical installation"],
  },
];

export const topServices = [
  { name: "Leak Repair", icon: Droplets },
  { name: "Declogging", icon: Wrench },
  { name: "Water Pump", icon: Flame },
  { name: "Water Heater", icon: Flame },
  { name: "Tile Works", icon: Hammer },
  { name: "Painting", icon: PaintBucket },
  { name: "Electrical", icon: Plug },
  { name: "Renovation", icon: Hammer },
];
