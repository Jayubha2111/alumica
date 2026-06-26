"use client";

import Image from "next/image";
import { Play, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

interface GalleryItem {
  type: "image" | "video";
  src: string;
  alt: string;
  category: string;
}

const galleryItems: GalleryItem[] = [
  { type: "image", src: "/photos/alumica1.jpeg", alt: "WPC Wardrobe Installation", category: "WPC Furniture" },
  { type: "image", src: "/photos/alumica2.jpeg", alt: "WPC Kitchen Cabinet", category: "WPC Furniture" },
  { type: "image", src: "/photos/alumica3.jpeg", alt: "WPC TV Unit", category: "WPC Furniture" },
  { type: "image", src: "/photos/alumica4.jpeg", alt: "UPVC Main Door", category: "UPVC Doors" },
  { type: "image", src: "/photos/alumica5.jpeg", alt: "UPVC Bathroom Door", category: "UPVC Doors" },
  { type: "image", src: "/photos/alumica6.jpeg", alt: "WPC 3D Wall Panels", category: "Wall Panels" },
  { type: "image", src: "/photos/alumica7.jpeg", alt: "WPC Louver Panels", category: "Wall Panels" },
  { type: "video", src: "/photos/alumicavideo1.mp4", alt: "Alumica Product Video", category: "WPC Furniture" },
];

const categories = ["All", "WPC Furniture", "UPVC Doors", "Wall Panels"];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filtered = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  const selectedItem = selectedIndex !== null ? filtered[selectedIndex] : null;

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    document.body.style.overflow = "unset";
  }, []);

  const navigate = useCallback(
    (direction: "prev" | "next") => {
      if (selectedIndex === null) return;
      if (direction === "prev" && selectedIndex > 0) setSelectedIndex(selectedIndex - 1);
      if (direction === "next" && selectedIndex < filtered.length - 1) setSelectedIndex(selectedIndex + 1);
    },
    [selectedIndex, filtered.length]
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") navigate("prev");
      if (e.key === "ArrowRight") navigate("next");
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, closeLightbox, navigate]);

  // Reset selectedIndex when category changes
  useEffect(() => {
    setSelectedIndex(null);
  }, [activeCategory]);

  return (
    <section className="py-14 bg-secondary-50 dark:bg-primary-950">
      <div className="container-wide">

        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-10">
          <h2 className="font-display text-4xl font-bold text-primary-900 dark:text-white mb-4 leading-tight">
            Our Installation Gallery
          </h2>
          <p className="text-base text-primary-600/70 dark:text-secondary-300/60 leading-relaxed">
            Completed projects featuring WPC furniture, UPVC doors, wall panels,
            and windows across Ahmedabad and Gujarat.
          </p>
        </div>

        {/* Filter tabs — same style as ProductGrid */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-sm font-semibold border transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-primary-900 text-white border-primary-900 dark:bg-white dark:text-primary-900 dark:border-white"
                  : "bg-white dark:bg-primary-900 text-primary-700 dark:text-secondary-300 border-primary-200 dark:border-primary-700 hover:border-primary-400 dark:hover:border-primary-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid — same layout as ProductGrid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, index) => (
            <div
              key={`${item.src}-${index}`}
              onClick={() => openLightbox(index)}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-primary-900 border border-primary-100 dark:border-primary-800 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-900/10"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                {item.type === "image" ? (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <>
                    <video
                      src={item.src}
                      preload="metadata"
                      className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-primary-950/20">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-primary-800 transition-transform duration-200 group-hover:scale-110">
                        <Play size={18} fill="currentColor" />
                      </div>
                    </div>
                  </>
                )}

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Category badge — same style as ProductCard */}
                <span className="absolute left-3 top-3 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                  {item.type === "video" ? "Video" : item.category}
                </span>

                {/* Hover label */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-sm font-semibold text-white">{item.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="mt-16 flex flex-col items-center gap-3 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-800 text-2xl">
              ◻
            </div>
            <p className="text-sm text-primary-600/60 dark:text-secondary-300/50">
              No photos in this category yet.
            </p>
          </div>
        )}

        {/* Lightbox */}
        {selectedIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={closeLightbox}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              aria-label="Close"
              className="fixed right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X size={18} />
            </button>

            {/* Prev */}
            {selectedIndex > 0 && (
              <button
                onClick={(e) => { e.stopPropagation(); navigate("prev"); }}
                aria-label="Previous"
                className="fixed left-4 top-1/2 z-10 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronLeft size={22} />
              </button>
            )}

            {/* Next */}
            {selectedIndex < filtered.length - 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); navigate("next"); }}
                aria-label="Next"
                className="fixed right-4 top-1/2 z-10 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronRight size={22} />
              </button>
            )}

            {/* Media */}
            <div
              className="relative flex flex-col items-center max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedItem?.type === "image" ? (
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  width={1200}
                  height={800}
                  priority
                  className="max-h-[78vh] w-auto rounded-xl object-contain"
                />
              ) : (
                <video
                  src={selectedItem?.src}
                  controls
                  autoPlay
                  muted
                  className="max-h-[78vh] w-auto rounded-xl object-contain"
                />
              )}

              <div className="mt-4 text-center">
                <p className="text-sm font-semibold text-white">{selectedItem?.alt}</p>
                <p className="mt-1 text-xs text-white/40">
                  {selectedIndex + 1} / {filtered.length}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}