import type { Metadata } from "next";
import {
  AboutHero,
  MissionVision,
  MaterialComparison,
  OwnerSection,
} from "@/src/components/about/AboutSections";

export const metadata: Metadata = {
  title: "About Us | Alumica PVC World",
  description: "Learn about Alumica PVC World Ahmedabad's WPC & UPVC furniture manufacturer founded by Chirantan Patel.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionVision />
      <MaterialComparison />
      <OwnerSection />
    </>
  );
}
