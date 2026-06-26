import Link from "next/link";
import { Facebook, Instagram, Youtube, MessageCircle, MapPin, Phone, Globe } from "lucide-react";
import { company, navLinks, socialLinks } from "../../data/company";

const iconMap: Record<string, any> = {
  Facebook,
  Instagram,
  YouTube: Youtube,
  WhatsApp: MessageCircle,
};

export function Footer() {
  return (
    <footer className="border-t border-primary-500/10 bg-[#4D5F7F] text-[#D6D8D5] dark:bg-black dark:border-white/10">
      <div className="container-wide grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="font-display text-2xl font-bold text-secondary-50">{company.name}</span>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent-300 dark:text-white">
            {company.tagline}
          </p>
          <p className="mt-4 max-w-xs text-sm text-secondary-300/70">
            Waterproof, termite-proof WPC &amp; UPVC furniture, doors, panels and windows
            engineered for Indian homes.
          </p>
          <div className="mt-5 flex gap-3">
            {socialLinks.map((s) => {
              const Icon = iconMap[s.name] ?? Globe;
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-secondary-300/20 text-secondary-200 transition-colors hover:border-white/50 hover:text-white"
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-50">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-secondary-300/70">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-accent-300 dark:hover:text-white">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-50">
            Products
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-secondary-300/70">
            <li>WPC Furniture</li>
            <li>UPVC Doors</li>
            <li>Wall Panels</li>
            <li>UPVC Windows</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-50">
            Get in Touch
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-secondary-300/70">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-accent-300 dark:text-white" />
              <span>{company.address.full}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-accent-300 dark:text-white" />
              <a href={`tel:${company.phoneRaw}`}>{company.phone}</a>
            </li>
            <li className="flex items-center gap-2">
              <Globe size={16} className="shrink-0 text-accent-300 dark:text-white" />
              <a href={`https://${company.website}`} target="_blank" rel="noopener noreferrer">
                {company.website}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-secondary-300/10 py-6">
        <p className="container-wide text-center text-xs text-secondary-400/60">
          © {new Date().getFullYear()} {company.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
