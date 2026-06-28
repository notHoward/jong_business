import { Hero } from "@/components/sections/Hero";
import { ServicesSummary } from "@/components/sections/ServicesSummary";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { Testimonials } from "@/components/sections/Testimonials";
import { GalleryTeaser } from "@/components/sections/GalleryTeaser";
import { ContactCTA } from "@/components/sections/ContactCTA";

export function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSummary />
      <WhyChooseUs />
      <ServiceArea />
      <Testimonials />
      <GalleryTeaser />
      <ContactCTA />
    </>
  );
}
