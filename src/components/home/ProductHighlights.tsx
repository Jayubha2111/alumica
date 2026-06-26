import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "../../components/ui/SectionHeading";

const highlights = [
  {
    title: "WPC Furniture",
    description: "Wardrobes, kitchens & TV units that resist moisture for life.",
    image: "/photos/alumica7.jpeg",
    href: "/products?category=WPC+Furniture",
  },
  {
    title: "UPVC Doors",
    description: "Weatherproof entrance & bathroom doors with secure locking.",
    image: "/photos/alumica2.jpeg",
    href: "/products?category=UPVC+Doors",
  },
  {
    title: "Wall Panels",
    description: "Textured 3D & louver panels for statement interiors.",
    image: "/photos/alumica1.jpeg",
    href: "/products?category=Wall+Panels",
  },
  {
    title: "UPVC Windows",
    description: "Sliding & casement windows that seal out dust and noise.",
    image: "/photos/alumica6.jpeg",
    href: "/products?category=UPVC+Windows",
  },
];

export function ProductHighlights() {
  return (
    <section className="bg-secondary-100 py-20 dark:bg-primary-900">
      <div className="container-wide">
        <SectionHeading eyebrow="Our Range" title="Four categories, one promise" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative block overflow-hidden rounded-2xl shadow-card"
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-primary-950/20 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                  <ArrowUpRight size={18} className="text-secondary-200 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mt-1 text-xs text-secondary-200/80">{item.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
