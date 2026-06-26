import { Hero } from "@/src/components/home/Hero";
import { WhyChooseUs } from "@/src/components/home/WhyChooseUs";
import { ProductHighlights } from "@/src/components/home/ProductHighlights";
import { AboutSnippet } from "@/src/components/home/AboutSnippet";
import { Testimonials } from "@/src/components/home/Testimonials";
import { CtaBanner } from "@/src/components/home/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <ProductHighlights />
      <AboutSnippet />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
