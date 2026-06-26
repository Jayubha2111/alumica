import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { company } from "../../data/company";

export function CtaBanner() {
  return (
    <section className="container-wide pb-20">
      <div className="relative overflow-hidden rounded-3xl bg-primary-700 px-8 py-14 text-center dark:bg-accent-600 sm:px-16">
        <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
          Ready to furnish with something that lasts?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-secondary-100/80 sm:text-base">
          Talk to our team about WPC furniture, UPVC doors, panels or windows for your home
          or project get a free site visit and quote.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary-700 transition-transform duration-300 ease-smooth hover:-translate-y-0.5"
          >
            Get a Free Quote <ArrowRight size={16} />
          </Link>
          <a
            href={`tel:${company.phoneRaw}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <Phone size={16} /> {company.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
