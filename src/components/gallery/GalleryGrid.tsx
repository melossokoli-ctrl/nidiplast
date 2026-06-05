"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { galleryPhotos, ui, type GalleryPhoto } from "@/data/content";
import { Reveal } from "@/components/ui/AnimatedSection";

const sizeClasses: Record<GalleryPhoto["size"], string> = {
  large: "md:col-span-2 md:row-span-2",
  medium: "md:col-span-1 md:row-span-2",
  small: "md:col-span-1 md:row-span-1",
};

type GalleryGridProps = {
  showHeader?: boolean;
  className?: string;
};

export default function GalleryGrid({
  showHeader = true,
  className = "",
}: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activePhoto =
    activeIndex !== null ? galleryPhotos[activeIndex] : null;

  const goTo = useCallback((index: number) => {
    const len = galleryPhotos.length;
    setActiveIndex(((index % len) + len) % len);
  }, []);

  const close = useCallback(() => setActiveIndex(null), []);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") goTo(activeIndex - 1);
      if (e.key === "ArrowRight") goTo(activeIndex + 1);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, close, goTo]);

  return (
    <>
      {showHeader && (
        <Reveal className="text-center mb-16">
          <span className="text-brand font-semibold text-sm tracking-widest uppercase mb-4 block">
            {ui.gallery.label}
          </span>
          <h2 className="section-title text-surface-dark mb-6">
            {ui.gallery.title}{" "}
            <span className="gradient-text">{ui.gallery.titleHighlight}</span>
          </h2>
          <p className="section-subtitle mx-auto">{ui.gallery.subtitle}</p>
        </Reveal>
      )}

      <div
        className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 auto-rows-[220px] sm:auto-rows-[250px] gap-4 ${className}`}
      >
        {galleryPhotos.map((photo, i) => (
          <motion.button
            key={photo.id}
            type="button"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setActiveIndex(i)}
            className={`relative rounded-2xl overflow-hidden group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${sizeClasses[photo.size]}`}
            aria-label={`${ui.gallery.viewPhoto}: ${photo.title}`}
          >
            <Image
              src={photo.src}
              alt={photo.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/85 via-surface-dark/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
            <div className="absolute top-4 right-4 glass rounded-full p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <Expand size={16} aria-hidden />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <span className="text-brand-light text-xs font-medium tracking-wider uppercase">
                {photo.category}
              </span>
              <h3 className="font-display text-white text-base sm:text-lg font-semibold mt-1 line-clamp-2">
                {photo.title}
              </h3>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            onClick={close}
          >
            <div className="absolute inset-0 bg-surface-dark/95 backdrop-blur-xl" />

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", damping: 26 }}
              className="relative w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={close}
                className="absolute -top-10 sm:-top-12 right-0 text-white/70 hover:text-white transition-colors z-10"
                aria-label={ui.gallery.close}
              >
                <X size={28} />
              </button>

              <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden bg-black/40">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activePhoto.src}
                      alt={activePhoto.title}
                      fill
                      sizes="100vw"
                      className="object-contain"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-5">
                <div>
                  <p className="text-brand-light text-xs font-medium tracking-wider uppercase">
                    {activePhoto.category}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                    {activePhoto.title}
                  </h3>
                  <p className="text-white/50 text-sm mt-2">
                    {activeIndex + 1} {ui.gallery.of} {galleryPhotos.length}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={() => goTo(activeIndex - 1)}
                    className="p-3 rounded-full glass text-white hover:bg-white/20 transition-colors"
                    aria-label={ui.gallery.prev}
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(activeIndex + 1)}
                    className="p-3 rounded-full glass text-white hover:bg-white/20 transition-colors"
                    aria-label={ui.gallery.next}
                  >
                    <ChevronRight size={22} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
