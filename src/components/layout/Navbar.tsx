"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Phone, Instagram, ChevronRight } from "lucide-react";
import { company, navLinks } from "../../data/company";
import { ThemeToggle } from "../../components/ui/ThemeToggle";
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled;
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  return (
    <>
   <header
  style={isTransparent ? { backgroundColor: "transparent" } : undefined}
  className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
    isTransparent
      ? "bg-transparent"
      : "border-b border-primary-500/10 bg-white/95 shadow-lg backdrop-blur-xl dark:bg-black dark:border-white/10"
  }`}
>
        <div className="container-wide flex h-24 items-center justify-between">
          {/* Logo */}
          <Link href="/" onClick={() => setOpen(false)} className="flex flex-col leading-none">
            <span className={`font-display text-2xl font-bold tracking-tight transition-all duration-300 ${
              isTransparent ? "text-white" : "text-[#4D5F7F] dark:text-white"
            }`}>
              {company.name}
            </span>
            <span className={`text-[10px] font-semibold uppercase tracking-[0.25em] transition-all duration-300 ${
              isTransparent ? "text-white/80" : "text-accent-500 dark:text-white/70"
            }`}>
              {company.tagline}
            </span>
          </Link>
          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm font-medium transition-all duration-300 ${
                    active
                      ? isTransparent ? "text-white" : "text-primary-700 dark:text-white"
                      : isTransparent
                      ? "text-white/80 hover:text-white"
                      : "text-primary-600/70 hover:text-primary-700 dark:text-white/60 dark:hover:text-white"
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute -bottom-2 left-0 h-0.5 w-full bg-accent-500 dark:bg-white" />
                  )}
                </Link>
              );
            })}
          </nav>
          {/* Desktop Right */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${company.phoneRaw}`}
              className={`flex items-center gap-2 text-sm font-semibold transition-all duration-300 ${
                isTransparent ? "text-white hover:text-white/80" : "text-primary-700 dark:text-white"
              }`}
            >
              <Phone size={16} />
              {company.phone}
            </a>
            <ThemeToggle />
            <Link href="/contact" className="btn-primary">Get a Quote</Link>
          </div>
          {/* Mobile Right — only ThemeToggle + Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 ${
                isTransparent
                  ? "text-white hover:bg-white/10"
                  : "text-primary-700 hover:bg-primary-100 dark:text-white dark:hover:bg-white/10"
              }`}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>
      {/* ── Backdrop ── */}
      <div
        onClick={() => setOpen(false)}
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden transition-opacity duration-300"
        style={{ opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none" }}
      />
      {/* ── Slide-in Drawer ── */}
      <aside
        className="fixed top-0 right-0 z-50 h-full w-[82vw] max-w-[320px] lg:hidden flex flex-col bg-white dark:bg-black shadow-2xl transition-transform duration-300 ease-out"
        style={{ transform: open ? "translateX(0)" : "translateX(100%)" }}
      >
        {/* Drawer Top Bar */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-primary-100 dark:border-white/10">
          <span className="font-display text-base font-bold text-[#4D5F7F] dark:text-white tracking-tight">
            Menu
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 dark:bg-white/10 text-primary-700 dark:text-white transition-colors hover:bg-primary-200 dark:hover:bg-white/20"
          >
            <X size={18} />
          </button>
        </div>
        {/* Nav Links */}
        <nav className="flex flex-col gap-1 px-4 py-4 flex-1 overflow-y-auto">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`group flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] font-medium transition-all duration-200 ${
                  active
                    ? "bg-primary-900 text-white dark:bg-white dark:text-black"
                    : "text-primary-700 dark:text-white/70 hover:bg-primary-50 dark:hover:bg-white/10"
                }`}
              >
                <span>{link.name}</span>
                <ChevronRight
                  size={16}
                  className={`transition-transform duration-200 group-hover:translate-x-1 ${
                    active ? "opacity-100" : "opacity-30"
                  }`}
                />
              </Link>
            );
          })}
        </nav>
        {/* Bottom Actions */}
        <div className="flex flex-col gap-3 border-t border-primary-100 dark:border-white/10 px-5 py-5">
          {/* Phone */}
          <a
            href={`tel:${company.phoneRaw}`}
            className="flex items-center gap-3 rounded-xl bg-primary-50 dark:bg-white/5 px-4 py-3 text-sm font-semibold text-primary-700 dark:text-white transition-colors hover:bg-primary-100 dark:hover:bg-white/10"
          >
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary-900 dark:bg-white text-white dark:text-black">
              <Phone size={14} />
            </div>
            {company.phone}
          </a>
          {/* Get a Quote */}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="btn-primary w-full text-center"
          >
            Get a Quote
          </Link>
          {/* Instagram */}
          <a
            href="https://www.instagram.com/alumica_pvc_world__ahmedabad?igsh=MXh6cGhqeG0yb2R3aw=="
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 rounded-xl border border-primary-200 dark:border-white/15 py-2.5 text-sm font-semibold text-primary-700 dark:text-white transition-colors hover:bg-primary-50 dark:hover:bg-white/10"
          >
            <Instagram size={15} />
            Follow on Instagram
          </a>
        </div>
      </aside>
    </>
  );
}