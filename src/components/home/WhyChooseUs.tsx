import { Droplets, Bug, Leaf, Wrench } from "lucide-react";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { whyChooseUs } from "../../data/testimonials";

const icons = [Droplets, Bug, Leaf, Wrench];

export function WhyChooseUs() {
  return (
    <section className="container-wide py-20">
      <SectionHeading
        eyebrow="Why Alumica"
        title="Built for what wood can't survive"
        description="Every product is engineered around four properties that matter most in Indian homes."
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {whyChooseUs.map((item, i) => {
          const Icon = icons[i];
          return (
            <div key={item.title} className="card p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:bg-accent-500/15 dark:text-accent-300">
                <Icon size={22} />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-primary-900 dark:text-secondary-100">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-700/70 dark:text-secondary-300/60">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
