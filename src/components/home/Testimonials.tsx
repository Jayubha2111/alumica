import { Quote } from "lucide-react";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { testimonials } from "../../data/testimonials";

export function Testimonials() {
  return (
    <section className="bg-secondary-100 py-20 dark:bg-primary-900">
      <div className="container-wide">
        <SectionHeading align="center" eyebrow="Client Voices" title="Trusted across Ahmedabad" />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="card p-7">
              <Quote size={24} className="text-accent-400" />
              <p className="mt-4 text-sm leading-relaxed text-primary-700/80 dark:text-secondary-200/70">
                "{t.quote}"
              </p>
              <div className="mt-6 border-t border-primary-500/10 pt-4 dark:border-secondary-300/10">
                <p className="font-semibold text-primary-900 dark:text-secondary-100">{t.name}</p>
                <p className="text-xs text-primary-600/60 dark:text-secondary-300/50">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
