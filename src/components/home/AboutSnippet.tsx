import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutSnippet() {
  return (
    <section className="container-wide py-20">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
          <Image
            src="https://images.unsplash.com/photo-1565538810643-b5bdb714032a?q=80&w=1200&auto=format&fit=crop"
            alt="Alumica manufacturing workshop"
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="eyebrow mb-4">About Alumica</p>
          <h2 className="section-heading">
            A family business, built on material science
          </h2>
          <p className="mt-5 text-base leading-relaxed text-primary-700/80 dark:text-secondary-200/70">
            Founded by Chirantan Patel, Alumica PVC World set out to solve a problem every
            Indian household knows furniture that swells, warps or invites termites within
            a few monsoons. Today we manufacture WPC and UPVC products from our Ahmedabad
            facility, serving homeowners, builders and designers across Gujarat.
          </p>
          <Link href="/about" className="btn-outline mt-7">
            Read Our Story <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
