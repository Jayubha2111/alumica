import Image from "next/image";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { company } from "../../data/company";

// ─── Data ─────────────────────────────────────────────────

const comparisons = [
  { wood: "Swells & warps in humidity", wpc: "100% waterproof, zero swelling" },
  { wood: "Vulnerable to termites & borers", wpc: "No organic fibre — pests have nothing to eat" },
  { wood: "Needs annual polishing & treatment", wpc: "Wipe-clean, virtually zero maintenance" },
  { wood: "Cuts forest timber", wpc: "Made from recycled wood fibre & PVC" },
];

const stats = [
  { value: "8+", label: "Years in Business" },
  { value: "1200+", label: "Projects Completed" },
  { value: "12+", label: "Cities Served" },
  { value: "50+", label: "Product Variants" },
];

const steps = [
  {
    number: "01",
    title: "Free Consultation",
    description:
      "Share your space requirements and we'll suggest the right WPC or UPVC solution — no obligation, no sales pitch.",
  },
  {
    number: "02",
    title: "Site Measurement",
    description:
      "Our team visits your site, takes precise measurements and factors in humidity, ventilation and usage patterns.",
  },
  {
    number: "03",
    title: "Design & Quote",
    description:
      "We prepare a detailed design layout with material specs and a transparent, itemised quotation within 48 hours.",
  },
  {
    number: "04",
    title: "Manufacturing",
    description:
      "Every piece is cut, pressed and finished in our Ahmedabad facility under strict quality checks before dispatch.",
  },
  {
    number: "05",
    title: "Installation",
    description:
      "Our trained installation crew fits everything on-site, cleans up and walks you through maintenance care.",
  },
  {
    number: "06",
    title: "10-Year Warranty",
    description:
      "All WPC products carry a 10-year warranty against warping, termite damage and structural failure.",
  },
];

const team = [
  {
    name: "Chirantan Patel",
    role: "Founder & MD",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Reena Shah",
    role: "Head of Design",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Manoj Verma",
    role: "Production Manager",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Priya Desai",
    role: "Client Relations",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
  },
];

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

// ─── Existing Sections ────────────────────────────────────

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
          from our facility in Ahmedabad — built to outlast traditional wood in heat,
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
            material — one bathroom door, kitchen and feature wall at a time.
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
              className={`grid grid-cols-2 ${
                i % 2 === 0 ? "bg-white dark:bg-primary-900" : "bg-secondary-50 dark:bg-primary-800"
              }`}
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
          <p className="mt-1 text-sm text-accent-500 dark:text-accent-300">
            Founder, {company.fullName}
          </p>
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

// ─── NEW: Stats Section ───────────────────────────────────

export function StatsSection() {
  return (
    <section className="bg-primary-700 py-16 dark:bg-primary-800">
      <div className="container-wide">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-4xl font-bold text-white sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium text-white/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── NEW: Process Section ─────────────────────────────────

export function ProcessSection() {
  return (
    <section className="container-wide py-20">
      <SectionHeading
        align="center"
        eyebrow="How We Work"
        title="From enquiry to installation in 6 steps"
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.number}
            className="card group p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="font-display text-4xl font-bold text-accent-500/30 dark:text-accent-400/20">
              {step.number}
            </span>
            <h3 className="mt-3 font-display text-lg font-semibold text-primary-900 dark:text-secondary-100">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-primary-700/70 dark:text-secondary-300/60">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── NEW: Team Section ────────────────────────────────────

export function TeamSection() {
  return (
    <section className="bg-secondary-100 py-20 dark:bg-primary-900">
      <div className="container-wide">
        <SectionHeading
          align="center"
          eyebrow="Our People"
          title="The team behind every product"
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div key={member.name} className="text-center">
              <div className="relative mx-auto aspect-square w-40 overflow-hidden rounded-2xl shadow-card">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-primary-900 dark:text-secondary-100">
                {member.name}
              </h3>
              <p className="mt-1 text-sm text-accent-500 dark:text-accent-300">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

