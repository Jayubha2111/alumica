import type { Metadata } from "next";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { ProductGrid } from "@/src/components/products/ProductGrid";

export const metadata: Metadata = {
  title: "Products | Alumica PVC World",
  description: "Browse WPC furniture, UPVC doors, wall panels and UPVC windows by Alumica PVC World, Ahmedabad.",
};

export default function ProductsPage() {
  return (
    <section className="py-16">
      <div className="container-wide">
        <SectionHeading
          align="center"
          eyebrow="Our Range"
          title="Products built to outlast wood"
          description="Filter by category to find the right WPC or UPVC solution for your home or project."
        />
        <div className="mt-12">
          <ProductGrid />
        </div>
      </div>
    </section>
  );
}
