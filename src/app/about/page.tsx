import type { Metadata } from "next";
import {
 AboutHero,
  StatsSection,
  MissionVision,
  ProcessSection,
  MaterialComparison,
  TeamSection,
  OwnerSection,
} from "@/src/components/about/AboutSections";
import { FaqSection } from "../../components/about/FaqSection";

export const metadata: Metadata = {
  title: "About Us | Alumica PVC World",
  description: "Learn about Alumica PVC World Ahmedabad's WPC & UPVC furniture manufacturer founded by Chirantan Patel.",
};

export default function AboutPage() {
  return (
    <>
        <AboutHero />
      <StatsSection />
      <MissionVision />
      <ProcessSection />
      <MaterialComparison />
      <TeamSection />
      <OwnerSection />
      <FaqSection />
    </>
  );
}
