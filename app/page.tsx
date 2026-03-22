import { Hero } from "@/components/sections/Hero";
import { ThoughtfulApproach } from "@/components/sections/ThoughtfulApproach";
import { TrustSection } from "@/components/sections/TrustSection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { ForTutors } from "@/components/sections/ForTutors";
import { FormsSection } from "@/components/sections/FormsSection";
import { FinalCta } from "@/components/sections/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ThoughtfulApproach />
      <TrustSection />
      <HowItWorks />
      <Testimonials />
      <ForTutors />
      <FormsSection />
      <FinalCta />
    </>
  );
}
