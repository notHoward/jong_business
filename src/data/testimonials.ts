export type Testimonial = {
  name: string;
  location: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Maria S.",
    location: "Malolos, Bulacan",
    quote:
      "Mabilis at maayos ang trabaho. Tinawagan ko sa umaga, hapon ayos na ang leak namin. Highly recommended!",
  },
  {
    name: "Jonathan R.",
    location: "Meycauayan, Bulacan",
    quote:
      "Pinaayos ko ang water pump at tile works. Sulit ang presyo at malinis ang pagkakagawa.",
  },
  {
    name: "Aileen D.",
    location: "Sta. Maria, Bulacan",
    quote:
      "Magalang at propesyonal. Ipinaliwanag nila kung ano ang problema bago mag-start. Salamat po!",
  },
];
