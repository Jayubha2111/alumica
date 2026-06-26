// // src/components/Hero.tsx
// import Image from "next/image";
// import Link from "next/link";
// import { ArrowRight, ShieldCheck } from "lucide-react";

// // ─── Config ───────────────────────────────────────────────
// // Yahan sirf src change karo — image ya video dono chalega
// const DESKTOP_MEDIA = "/photos/alumicavideo3.mp4";   // ya "/videos/hero-desktop.mp4"
// const MOBILE_MEDIA  = "/photos/alumicavideo3.mp4";  // ya "/videos/hero-mobile.mp4"
// // ──────────────────────────────────────────────────────────

// function isVideo(src: string) {
//   return /\.(mp4|webm|ogg)$/i.test(src);
// }

// interface MediaProps {
//   src: string;
//   alt: string;
//   className?: string;
// }

// function HeroMedia({ src, alt, className = "" }: MediaProps) {
//   if (isVideo(src)) {
//     return (
//       <video
//         src={src}
//         autoPlay
//         muted
//         loop
//         playsInline
//         aria-label={alt}
//         className={`absolute inset-0 h-full w-full object-cover ${className}`}
//       />
//     );
//   }
//   return (
//     <Image
//       src={src}
//       alt={alt}
//       fill
//       priority
//       className={`object-cover ${className}`}
//       sizes="100vw"
//     />
//   );
// }

// export function Hero() {
//   return (
//     <section className="relative min-h-screen overflow-hidden flex items-center">

//       {/* Desktop Media — hidden on mobile */}
//       <div className="absolute inset-0 hidden md:block">
//         <HeroMedia
//           src={DESKTOP_MEDIA}
//           alt="Modern WPC modular furniture installation"
//         />
//       </div>

//       {/* Mobile Media — hidden on desktop */}
//       <div className="absolute inset-0 block md:hidden">
//         <HeroMedia
//           src={MOBILE_MEDIA}
//           alt="Modern WPC modular furniture installation"
//           className="object-center"
//         />
//       </div>

//       {/* Overlay */}
//       <div className="absolute inset-0 bg-black/50 md:bg-black/45" />

//       {/* Content */}
//       <div className="relative z-10 w-full px-6 sm:px-10 lg:px-24 py-28 lg:py-36">
//         <div className="max-w-2xl">

//           <p className="mb-4 text-accent-300 dark:text-white tracking-[0.3em] text-xs uppercase font-semibold">
//             Ahmedabad's WPC &amp; UPVC Specialist
//           </p>

//           <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
//             Furniture that never fears
//             <span className="block mt-2 text-accent-300 dark:text-white">
//               water, termites or time.
//             </span>
//           </h1>

//           <div className="mt-8 flex flex-col sm:flex-row gap-4">
//             <Link
//               href="/products"
//               className="btn-primary inline-flex items-center justify-center gap-2"
//             >
//               Explore Products
//               <ArrowRight size={18} />
//             </Link>

//             <Link
//               href="/contact"
//               className="inline-flex items-center justify-center rounded-full border border-white/50 px-6 py-3 text-white font-medium transition hover:bg-white/10"
//             >
//               Get a Free Quote
//             </Link>
//           </div>

//           <div className="mt-8 flex items-center gap-3 text-white/70">
//             <ShieldCheck size={20} className="text-accent-300 dark:text-white shrink-0" />
//             <span className="text-sm sm:text-base">
//               10-Year Warranty on all WPC products
//             </span>
//           </div>

//         </div>
//       </div>

//     </section>
//   );
// }

// src/components/Hero.tsx
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

// ─── Config ───────────────────────────────────────────────
// Yahan sirf src change karo — image ya video dono chalega
const DESKTOP_MEDIA = "/photos/alumicavideo3.mp4";   // ya "/videos/hero-desktop.mp4"
const MOBILE_MEDIA  = "/photos/alumicavideo3.mp4";  // ya "/videos/hero-mobile.mp4"
// ──────────────────────────────────────────────────────────

function isVideo(src: string) {
  return /\.(mp4|webm|ogg)$/i.test(src);
}

interface MediaProps {
  src: string;
  alt: string;
  className?: string;
}

function HeroMedia({ src, alt, className = "" }: MediaProps) {
  if (isVideo(src)) {
    return (
      <video
        src={src}
        autoPlay
        muted
        loop
        playsInline
        aria-label={alt}
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
      />
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority
      className={`object-cover ${className}`}
      sizes="100vw"
    />
  );
}

export function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden flex items-center">

      {/* Desktop Media — hidden on mobile */}
      <div className="absolute inset-0 hidden md:block">
        <HeroMedia
          src={DESKTOP_MEDIA}
          alt="Modern WPC modular furniture installation"
        />
      </div>

      {/* Mobile Media — hidden on desktop */}
      <div className="absolute inset-0 block md:hidden">
        <HeroMedia
          src={MOBILE_MEDIA}
          alt="Modern WPC modular furniture installation"
          className="object-center"
        />
      </div>

      {/* Overlay — only on desktop, mobile gets clean video with no overlay/content */}
      <div className="absolute inset-0 hidden md:block bg-black/50 md:bg-black/45" />

      {/* Content — hidden on mobile, visible from desktop (md) up */}
      <div className="relative z-10 hidden md:block w-full px-6 sm:px-10 lg:px-24">
        <div className="max-w-2xl">

          <p className="mb-3 text-accent-300 dark:text-white tracking-[0.3em] text-xs uppercase font-semibold">
            Ahmedabad's WPC &amp; UPVC Specialist
          </p>

          <h1 className="font-display text-3xl leading-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
            Furniture that never fears
            <span className="block mt-1 text-accent-300 dark:text-white">
              water, termites or time.
            </span>
          </h1>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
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

          <div className="mt-6 flex items-center gap-3 text-white/70">
            <ShieldCheck size={20} className="text-accent-300 dark:text-white shrink-0" />
            <span className="text-sm sm:text-base">
              10-Year Warranty on all WPC products
            </span>
          </div>

        </div>
      </div>

    </section>
  );
}