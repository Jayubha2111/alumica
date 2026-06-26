import { Hero } from "../components/home/Hero";
import { WhyChooseUs } from "../components/home/WhyChooseUs";
import { ProductHighlights } from "../components/home/ProductHighlights";
import { AboutSnippet } from "../components/home/AboutSnippet";
import { Testimonials } from "../components/home/Testimonials";
import { CtaBanner } from "../components/home/CtaBanner";
import { GallerySection } from "../components/Gallery/GallerySection";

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
