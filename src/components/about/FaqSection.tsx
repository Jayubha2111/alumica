"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";

const faqs = [
  {
    q: "Is WPC furniture really waterproof?",
    a: "Yes. WPC (Wood Plastic Composite) contains no organic wood fibre that can absorb water. It will not swell, warp or rot even after prolonged exposure to moisture — ideal for bathrooms, kitchens and outdoor use.",
  },
  {
    q: "How does WPC compare to MDF or plywood?",
    a: "MDF and plywood both contain organic material that attracts termites and absorbs humidity over time. WPC has no organic fibre, so pests have nothing to eat and moisture has nothing to swell. It also does not need periodic polishing or treatment.",
  },
  {
    q: "Do you do custom sizes and colours?",
    a: "Absolutely. We manufacture to your exact measurements and offer a wide range of finishes — wood-grain textures, solid colours and matte or gloss surfaces — so the final product matches your interior design.",
  },
  {
    q: "What is your installation timeline?",
    a: "For standard orders, manufacturing takes 7–10 working days after design approval. Installation is typically completed in 1–3 days depending on the scope of the project.",
  },
  {
    q: "Do you serve cities outside Ahmedabad?",
    a: "Yes, we currently serve 12+ cities across Gujarat and are expanding. Contact us with your location and we will confirm availability and logistics.",
  },
  {
    q: "What does the 10-year warranty cover?",
    a: "The warranty covers structural failure, warping, termite damage and delamination on all WPC products manufactured and installed by us. Normal wear and deliberate misuse are excluded.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="container-wide py-20">
      <SectionHeading
        align="center"
        eyebrow="FAQs"
        title="Questions we hear most often"
      />
      <div className="mx-auto mt-12 max-w-3xl divide-y divide-primary-200 dark:divide-primary-700">
        {faqs.map((faq, i) => (
          <div key={i}>
            <button
              type="button"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="text-sm font-semibold text-primary-900 sm:text-base dark:text-secondary-100">
                {faq.q}
              </span>
              <ChevronDown
                size={18}
                className={`shrink-0 text-accent-500 transition-transform duration-300 ${
                  openIndex === i ? "rotate-180" : ""
                }`}
              />
            </button>
            {openIndex === i && (
              <p className="pb-5 text-sm leading-relaxed text-primary-700/70 dark:text-secondary-300/60">
                {faq.a}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}