
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Camera,
  Images,
  X,
  Sparkles,
} from "lucide-react";
import { galleryYears } from "@/content/gallery";

type ActivePhoto = {
  title: string;
  year: string;
  images: string[];
  index: number;
};

export function GalleryGrid() {
  const [selectedYear, setSelectedYear] = useState(galleryYears[0].year);
  const [activePhoto, setActivePhoto] = useState<ActivePhoto | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const currentYear =
    galleryYears.find((year) => year.year === selectedYear) ?? galleryYears[0];

  const totalPhotos = currentYear.items.reduce(
    (total, item) => total + item.images.length,
    0
  );

  const closeLightbox = () => setActivePhoto(null);

  const showNext = () => {
    setActivePhoto((current) => {
      if (!current) return null;

      return {
        ...current,
        index: (current.index + 1) % current.images.length,
      };
    });
  };

  const showPrevious = () => {
    setActivePhoto((current) => {
      if (!current) return null;

      return {
        ...current,
        index:
          (current.index - 1 + current.images.length) %
          current.images.length,
      };
    });
  };

  useEffect(() => {
    if (!activePhoto) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePhoto(null);
      }

      if (event.key === "ArrowRight") {
        setActivePhoto((current) => {
          if (!current) return null;
          return {
            ...current,
            index: (current.index + 1) % current.images.length,
          };
        });
      }

      if (event.key === "ArrowLeft") {
        setActivePhoto((current) => {
          if (!current) return null;
          return {
            ...current,
            index:
              (current.index - 1 + current.images.length) %
              current.images.length,
          };
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePhoto !== null]);

  return (
    <div className="space-y-8">
      {/* Year Selection */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-5">
        <div className="mb-4 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#081426] text-cyan-400">
            <CalendarDays size={17} />
          </div>

          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-cyan-700">
              EXPLORE THE ARCHIVE
            </p>
            <h2 className="text-sm font-bold text-[#081426]">
              Select Academic Year
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {galleryYears.map((year, index) => {
            const isSelected = selectedYear === year.year;

            return (
              <button
                key={year.year}
                type="button"
                onClick={() => {
                  setSelectedYear(year.year);
                  setActivePhoto(null);
                }}
                className={`rounded-xl border px-3 py-4 text-left transition-all ${isSelected
                    ? "border-cyan-500 bg-[#081426] text-white shadow-lg shadow-cyan-950/10"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-300 hover:bg-cyan-50"
                  }`}
              >
                <span
                  className={`mb-2 block font-mono text-[9px] tracking-[0.2em] ${isSelected ? "text-cyan-300" : "text-slate-400"
                    }`}
                >
                  ACADEMIC YEAR 0{index + 1}
                </span>

                <span className="block text-sm font-bold sm:text-base">
                  {year.year}
                </span>

                <span
                  className={`mt-1 block text-[10px] ${isSelected ? "text-slate-300" : "text-slate-500"
                    }`}
                >
                  {year.items.length} Events
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Year Summary */}
      <div className="relative overflow-hidden rounded-2xl bg-[#081426] p-5 text-white sm:p-7">
        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border border-cyan-400/10" />
        <div className="absolute -right-2 -top-8 h-32 w-32 rounded-full border border-cyan-400/10" />

        <div className="relative">
          <div className="mb-3 flex items-center gap-2 text-cyan-300">
            <Sparkles size={15} />
            <span className="font-mono text-[10px] tracking-[0.2em]">
              SELECTED ACADEMIC YEAR
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {currentYear.year}
          </h2>

          <p className="mt-2 max-w-lg text-xs leading-relaxed text-slate-400">
            Explore the events, celebrations and memorable moments of our
            department throughout this academic year.
          </p>

          <div className="mt-6 flex flex-wrap gap-6">
            <div>
              <p className="text-2xl font-bold text-cyan-300">
                {currentYear.items.length.toString().padStart(2, "0")}
              </p>
              <p className="mt-1 text-[10px] tracking-wider text-slate-400">
                EVENTS
              </p>
            </div>

            <div className="h-10 w-px bg-white/10" />

            <div>
              <p className="text-2xl font-bold text-cyan-300">
                {totalPhotos.toString().padStart(2, "0")}
              </p>
              <p className="mt-1 text-[10px] tracking-wider text-slate-400">
                PHOTOGRAPHS
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Events of Selected Year */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedYear}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="space-y-12"
        >
          {currentYear.items.map((item, eventIndex) => (
            <motion.article
              key={item.id}
              id={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.35 }}
              className="scroll-mt-24"
            >
              {/* Event Heading */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-cyan-600">
                    {String(eventIndex + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#081426] sm:text-lg">
                      {item.title}
                    </h3>

                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                      {item.date && (
                        <span className="flex items-center gap-1">
                          <CalendarDays size={11} />
                          {item.date}
                        </span>
                      )}

                      <span className="rounded-full bg-cyan-50 px-2 py-0.5 text-cyan-700">
                        {item.category}
                      </span>
                    </div>
                  </div>
                </div>

                <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-600">
                  <Images size={13} />
                  {item.images.length} Photos
                </span>
              </div>

              {/* Photo Grid */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 md:grid-cols-4 lg:grid-cols-5">
                {item.images.map((image, imageIndex) => (
                  <motion.button
                    key={image}
                    type="button"
                    onClick={() =>
                      setActivePhoto({
                        title: item.title,
                        year: currentYear.year,
                        images: item.images,
                        index: imageIndex,
                      })
                    }
                    whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                    className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 bg-slate-100 text-left shadow-sm transition hover:border-cyan-400 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                    aria-label={`View photo ${imageIndex + 1} of ${item.title}`}
                  >
                    <Image
                      src={image}
                      alt={`${item.title} - Photo ${imageIndex + 1}`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#081426]/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                    <span className="absolute bottom-2 left-2 rounded bg-[#081426]/80 px-2 py-1 font-mono text-[9px] text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                      PHOTO {String(imageIndex + 1).padStart(2, "0")}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030914]/95 p-3 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${activePhoto.title} photo viewer`}
            onClick={closeLightbox}
          >
            <div
              className="relative flex h-full max-h-[850px] w-full max-w-6xl flex-col"
              onClick={(event) => event.stopPropagation()}
            >
              {/* Header */}
              <div className="mb-3 flex items-center justify-between gap-3 text-white">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-cyan-300">
                    {activePhoto.title}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    {activePhoto.year} · Photo {activePhoto.index + 1} of{" "}
                    {activePhoto.images.length}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close gallery"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-cyan-400 hover:text-cyan-300"
                >
                  <X size={19} />
                </button>
              </div>

              {/* Main Image */}
              <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl border border-white/10 bg-black/40">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.images[activePhoto.index]}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activePhoto.images[activePhoto.index]}
                      alt={`${activePhoto.title} photo ${activePhoto.index + 1}`}
                      fill
                      priority
                      sizes="100vw"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur transition hover:border-cyan-400 hover:text-cyan-300"
                >
                  <ArrowLeft size={19} />
                </button>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur transition hover:border-cyan-400 hover:text-cyan-300"
                >
                  <ArrowRight size={19} />
                </button>
              </div>

              {/* Footer */}
              <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400">
                <span className="flex items-center gap-2">
                  <Camera size={13} />
                  DEPARTMENT PHOTO ARCHIVE
                </span>

                <span className="font-mono text-cyan-300">
                  {String(activePhoto.index + 1).padStart(2, "0")} /{" "}
                  {String(activePhoto.images.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
