"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { company, navLinks, socialLinks } from "../../data/company";
import { ThemeToggle } from "../../components/ui/ThemeToggle";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();
  const isHome = pathname === "/";

  // Transparent hoga jab home page pe ho aur scroll nahi kiya
  const isTransparent = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        isTransparent
          ? "bg-transparent"
          : "border-b border-primary-500/10 bg-white/95 shadow-lg backdrop-blur-xl dark:bg-primary-950/95"
      }`}
    >
      <div className="container-wide flex h-24 items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex flex-col leading-none"
        >
          <span
            className={`font-display text-2xl font-bold tracking-tight transition-all duration-300 ${
              isTransparent ? "text-white" : "text-[#4D5F7F]"
            }`}
          >
            {company.name}
          </span>
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.25em] transition-all duration-300 ${
              isTransparent ? "text-white/80" : "text-accent-500"
            }`}
          >
            {company.tagline}
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium transition-all duration-300 ${
                  active
                    ? isTransparent
                      ? "text-white"
                      : "text-primary-700"
                    : isTransparent
                    ? "text-white/80 hover:text-white"
                    : "text-primary-600/70 hover:text-primary-700"
                }`}
              >
                {link.name}
                {active && (
                  <span className="absolute -bottom-2 left-0 h-0.5 w-full bg-accent-500" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Side — Phone + ThemeToggle + CTA */}
        <div className="hidden items-center gap-3 lg:flex">

          {/* Phone number + icon — yahan fix kiya */}
          <a
            href={`tel:${company.phoneRaw}`}
            className={`flex items-center gap-2 text-sm font-semibold transition-all duration-300 ${
              isTransparent
                ? "text-white hover:text-white/80"
                : "text-primary-700 dark:text-secondary-100"
            }`}
          >
            <Phone size={16} />
            {company.phone}
          </a>

          <ThemeToggle />

          <Link href="/contact" className="btn-primary">
            Get a Quote
          </Link>
        </div>

        {/* Mobile — Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
              isTransparent ? "text-white" : "text-primary-700"
            }`}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {open && (
        <div
          className={`border-t px-5 pb-6 pt-2 lg:hidden ${
            isTransparent
              ? "border-white/20 bg-black/40 backdrop-blur-xl"
              : "border-primary-500/10 bg-white"
          }`}
        >
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-3 text-base font-medium transition-all ${
                  pathname === link.href
                    ? isTransparent
                      ? "bg-white/10 text-white"
                      : "bg-primary-500/10 text-primary-700"
                    : isTransparent
                    ? "text-white/80"
                    : "text-primary-600/80"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="btn-primary mt-4 w-full"
          >
            Get a Quote
          </Link>
          <Link
            href="https://www.instagram.com/alumica_pvc_world__ahmedabad?igsh=MXh6cGhqeG0yb2R3aw=="
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="btn-outline mt-3 w-full"
          >
            Follow on Instagram
          </Link>
        </div>
      )}
    </header>
  );
}