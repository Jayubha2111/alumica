import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { company } from "../../data/company";

const comparisons = [
  { wood: "Swells & warps in humidity", wpc: "100% waterproof, zero swelling" },
  { wood: "Vulnerable to termites & borers", wpc: "No organic fibre pests have nothing to eat" },
  { wood: "Needs annual polishing & treatment", wpc: "Wipe-clean, virtually zero maintenance" },
  { wood: "Cuts forest timber", wpc: "Made from recycled wood fibre & PVC" },
];

export function AboutHero() {
  return (
    <section className="bg-secondary-100 py-16 dark:bg-primary-900">
      <div className="container-wide text-center">
        <p className="eyebrow mb-4">Our Story</p>
        <h1 className="section-heading mx-auto max-w-3xl">
          Engineering furniture that survives Indian conditions
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-primary-700/80 dark:text-secondary-200/70">
          {company.fullName} manufactures WPC &amp; UPVC furniture, doors, panels and windows
          from our facility in Ahmedabad built to outlast traditional wood in heat,
          humidity and pest-prone conditions.
        </p>
      </div>
    </section>
  );
}

export function MissionVision() {
  return (
    <section className="container-wide py-20">
      <div className="grid gap-8 sm:grid-cols-2">
        <div className="card p-8">
          <h3 className="font-display text-2xl font-semibold text-primary-900 dark:text-secondary-100">
            Our Mission
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-primary-700/70 dark:text-secondary-300/60">
            To replace moisture-prone, termite-vulnerable wood furniture across Indian homes
            with WPC and UPVC alternatives that look just as warm, but last for decades
            without upkeep.
          </p>
        </div>
        <div className="card p-8">
          <h3 className="font-display text-2xl font-semibold text-primary-900 dark:text-secondary-100">
            Our Vision
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-primary-700/70 dark:text-secondary-300/60">
            To become Gujarat's most trusted name in sustainable, weather-resistant building
            material one bathroom door, kitchen and feature wall at a time.
          </p>
        </div>
      </div>
    </section>
  );
}

export function MaterialComparison() {
  return (
    <section className="bg-secondary-100 py-20 dark:bg-primary-900">
      <div className="container-wide">
        <SectionHeading
          align="center"
          eyebrow="The Material Difference"
          title="Why WPC/UPVC outperforms solid wood"
        />
        <div className="mt-12 overflow-hidden rounded-2xl shadow-card">
          <div className="grid grid-cols-2 bg-primary-700 text-white dark:bg-accent-600">
            <div className="px-6 py-4 text-sm font-semibold sm:text-base">Traditional Wood</div>
            <div className="px-6 py-4 text-sm font-semibold sm:text-base">Alumica WPC/UPVC</div>
          </div>
          {comparisons.map((row, i) => (
            <div
              key={i}
              className={`grid grid-cols-2 ${i % 2 === 0 ? "bg-white dark:bg-primary-900" : "bg-secondary-50 dark:bg-primary-800"}`}
            >
              <div className="px-6 py-5 text-sm text-primary-700/70 dark:text-secondary-300/60">
                {row.wood}
              </div>
              <div className="flex items-start gap-2 px-6 py-5 text-sm font-medium text-primary-900 dark:text-secondary-100">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent-500 dark:text-accent-300" />
                {row.wpc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OwnerSection() {
  return (
    <section className="container-wide py-20">
      <div className="grid items-center gap-10 lg:grid-cols-[280px_1fr]">
        <div className="relative aspect-square w-full max-w-xs overflow-hidden rounded-3xl shadow-card">
          <Image
            src="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=600&auto=format&fit=crop"
            alt="Chirantan Patel, founder of Alumica PVC World"
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="eyebrow mb-3">Founder's Note</p>
          <h2 className="font-display text-2xl font-semibold text-primary-900 sm:text-3xl dark:text-secondary-100">
            {company.owner}
          </h2>
          <p className="mt-1 text-sm text-accent-500 dark:text-accent-300">Founder, {company.fullName}</p>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-primary-700/80 sm:text-base dark:text-secondary-200/70">
            "I started this business after watching too many families redo their kitchens
            and wardrobes within five years because of termite damage and water seepage.
            Every product we make is tested against exactly those two failures. If it can't
            survive a Gujarat monsoon and a decade of borers, it doesn't leave our facility."
          </p>
        </div>
      </div>
    </section>
  );
}
