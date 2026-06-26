import type { Metadata } from "next";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { ContactForm } from "@/src/components/contact/ContactForm";
import { ContactInfo } from "@/src/components/contact/ContactInfo";

export const metadata: Metadata = {
  title: "Contact Us | Alumica PVC World",
  description: "Get in touch with Alumica PVC World in Ahmedabad for WPC furniture, UPVC doors, panels and windows.",
};

export default function ContactPage() {
  return (
    <section className="py-16">
      <div className="container-wide">
        <SectionHeading
          align="center"
          eyebrow="Get In Touch"
          title="Let's plan your next project"
          description="Reach out for a free site visit, product samples, or a custom quote."
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />
          <ContactInfo />
        </div>
      </div>
    </section>
  );
}
