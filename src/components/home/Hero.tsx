import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center">

      {/* Desktop Image */}
      <div className="absolute inset-0 hidden md:block">
        <Image
          src="/photos/alumica8.jpg"
          alt="Modern WPC modular furniture installation"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>

      {/* Mobile Image */}
      <div className="absolute inset-0 md:hidden">
        <Image
          src="/photos/alumica9.jpg"
          alt="Modern WPC modular furniture installation"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 md:bg-black/45" />

      {/* Content */}
      <div className="relative z-10 w-full px-6 sm:px-10 lg:px-24 py-28 lg:py-36">
        <div className="max-w-2xl">

          <p className="mb-4 text-accent-300 tracking-[0.3em] text-xs uppercase font-semibold">
            Ahmedabad's WPC &amp; UPVC Specialist
          </p>

          <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            Furniture that never fears
            <span className="block mt-2 text-accent-300">
              water, termites or time.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-white/80 text-base leading-8 sm:text-lg">
            Alumica PVC World engineers WPC furniture, UPVC doors,
            wall panels and windows built for Indian heat, humidity
            and pests without compromising on a wood-grade finish.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">

            <Link
              href="/products"
              className="btn-primary inline-flex items-center justify-center gap-2"
            >
              Explore Products
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/50 px-6 py-3 text-white font-medium transition hover:bg-white/10"
            >
              Get a Free Quote
            </Link>

          </div>

          <div className="mt-8 flex items-center gap-3 text-white/70">
            <ShieldCheck
              size={20}
              className="text-accent-300 shrink-0"
            />

            <span className="text-sm sm:text-base">
              10-Year Warranty on all WPC products
            </span>
          </div>

        </div>
      </div>

    </section>
  );
}