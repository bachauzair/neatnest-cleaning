"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { GALLERY_IMAGES, type GalleryCategory, type GalleryImage } from "../lib/data";

const CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All Works" },
  { id: "home", label: "Living Areas" },
  { id: "kitchen", label: "Kitchens" },
  { id: "bathroom", label: "Bathrooms" },
  { id: "office", label: "Offices" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("all");
  
  const filteredImages = activeCategory === "all" 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter((img) => img.category === activeCategory);
  
  // Lightbox state
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  // Handle escape key to close lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedImageIndex !== null) {
        setSelectedImageIndex(null);
      } else if (e.key === "ArrowRight" && selectedImageIndex !== null) {
        setSelectedImageIndex((prev) => (prev !== null && prev < filteredImages.length - 1 ? prev + 1 : prev));
      } else if (e.key === "ArrowLeft" && selectedImageIndex !== null) {
        setSelectedImageIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImageIndex, filteredImages.length]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (selectedImageIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedImageIndex]);

  return (
    <div className="bg-warm-50 min-h-screen pb-20">
      <div className="bg-teal-900 text-white py-16 md:py-24">
        <div className="container-narrow text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Our Work</h1>
          <p className="text-lg md:text-xl text-teal-100">
            A selection of spaces maintained by our professional cleaning teams.
          </p>
        </div>
      </div>

      <div className="container-narrow py-12">
        <div className="mb-12">
          <p className="text-sm text-ink-500 text-center italic mb-8 max-w-2xl mx-auto">
            Note: The images displayed in this gallery are illustrative concepts intended to 
            demonstrate our standard of care. They do not represent completed client work.
          </p>
          
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat.id
                    ? "bg-teal-700 text-white"
                    : "bg-white text-ink-600 hover:bg-warm-100 border border-warm-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <div 
              key={image.id}
              className="group cursor-pointer rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow relative aspect-4/3 bg-warm-200"
              onClick={() => setSelectedImageIndex(index)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedImageIndex(index);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View larger image of ${image.alt}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </div>
          ))}
        </div>
      </div>

      {/* ─── Lightbox ────────────────────────────────────────────────── */}
      {selectedImageIndex !== null && (
        <div 
          className="lightbox-overlay"
          onClick={() => setSelectedImageIndex(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-white p-2"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImageIndex(null);
            }}
            aria-label="Close lightbox"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {selectedImageIndex > 0 && (
            <button
              className="absolute left-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImageIndex(selectedImageIndex - 1);
              }}
              aria-label="Previous image"
            >
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          <div 
            className="relative w-full max-w-5xl h-[80vh] px-12"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filteredImages[selectedImageIndex].src}
              alt={filteredImages[selectedImageIndex].alt}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
            <div className="absolute bottom-[-40px] left-0 w-full text-center text-white/80 text-sm">
              {filteredImages[selectedImageIndex].alt}
            </div>
          </div>

          {selectedImageIndex < filteredImages.length - 1 && (
            <button
              className="absolute right-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImageIndex(selectedImageIndex + 1);
              }}
              aria-label="Next image"
            >
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
