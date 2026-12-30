"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Expand, Image as ImageIcon, X } from "lucide-react";

type GalleryCategory = "All" | "Campus" | "Laboratories" | "Events" | "Seminars";

interface GallerySlotItem {
  readonly id: string;
  readonly category: Exclude<GalleryCategory, "All">;
  readonly title: string;
  readonly caption: string;
  readonly aspectClass: string;
  readonly dark?: boolean;
}

const CATEGORIES: readonly GalleryCategory[] = [
  "All",
  "Campus",
  "Laboratories",
  "Events",
  "Seminars",
];

const GALLERY_SLOTS: readonly GallerySlotItem[] = [
  {
    id: "GAL-01",
    category: "Campus",
    title: "Department Block Exterior — Slot",
    caption:
      "[Approved campus or department building photograph, verified credit, and date pending.]",
    aspectClass: "sm:col-span-2 lg:col-span-7 min-h-[20rem]",
    dark: true,
  },
  {
    id: "GAL-02",
    category: "Laboratories",
    title: "Computing Laboratory — Slot",
    caption:
      "[Approved photograph of primary computing laboratory facilities pending.]",
    aspectClass: "lg:col-span-5 min-h-[20rem]",
  },
  {
    id: "GAL-03",
    category: "Events",
    title: "Annual Department Event — Slot",
    caption:
      "[Approved event photography with verified event title and date pending.]",
    aspectClass: "lg:col-span-4 min-h-[16rem]",
  },
  {
    id: "GAL-04",
    category: "Seminars",
    title: "Guest Lecture / Seminar — Slot",
    caption:
      "[Approved photograph from a verified technical seminar or workshop pending.]",
    aspectClass: "lg:col-span-4 min-h-[16rem]",
    dark: true,
  },
  {
    id: "GAL-05",
    category: "Events",
    title: "Student Association Activity — Slot",
    caption:
      "[Approved group or activity photograph pending institutional clearance.]",
    aspectClass: "lg:col-span-4 min-h-[16rem]",
  },
  {
    id: "GAL-06",
    category: "Laboratories",
    title: "Practical / Project Session — Slot",
    caption:
      "[Approved image documenting laboratory coursework or student projects pending.]",
    aspectClass: "lg:col-span-6 min-h-[16rem]",
  },
  {
    id: "GAL-07",
    category: "Campus",
    title: "Academic Environment — Slot",
    caption:
      "[Approved classroom, library, or seminar hall photograph pending.]",
    aspectClass: "lg:col-span-6 min-h-[16rem]",
    dark: true,
  },
];

export function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [activeItem, setActiveItem] = useState<GallerySlotItem | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const filteredItems =
    selectedCategory === "All"
      ? GALLERY_SLOTS
      : GALLERY_SLOTS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (!activeItem) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveItem(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeItem]);

  return (
    <div>
      {/* Category Filter Strip */}
      <div
        role="tablist"
        aria-label="Filter gallery placeholders by category"
        className="mb-10 flex flex-wrap gap-2.5 border-b border-[var(--color-border-default)] pb-6"
      >
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-[var(--radius-sm)] border px-4 py-2 font-mono text-[var(--text-micro)] uppercase tracking-[0.1em] transition-colors duration-[var(--duration-fast)] ${
                isActive
                  ? "border-[var(--navy-900)] bg-[var(--navy-900)] text-[var(--cyan-300)]"
                  : "border-[var(--color-border-default)] bg-[var(--surface-pure)] text-[var(--ink-700)] hover:border-[var(--electric-600)] hover:text-[var(--electric-700)]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Responsive Asymmetric Placeholder Grid */}
      <div className="ds-editorial-grid gap-5">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.28 }}
              className={`col-span-12 ${item.aspectClass}`}
            >
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                className={`group ds-corner-ticks flex h-full w-full flex-col justify-between rounded-[var(--radius-md)] border p-6 text-left transition-colors duration-[var(--duration-fast)] md:p-8 ${
                  item.dark
                    ? "ds-bg-mesh-navy ds-grain border-[rgba(148,184,255,0.22)] text-[var(--ink-dark-primary)] hover:border-[var(--cyan-400)]"
                    : "ds-corner-ticks-dark ds-bg-grid-light border-dashed border-[var(--surface-slate)] bg-[var(--surface-pure)] text-[var(--ink-950)] hover:border-[var(--electric-600)]"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-3">
                  <span
                    className={`ds-type-label ${
                      item.dark
                        ? "text-[var(--cyan-300)]"
                        : "text-[var(--electric-700)]"
                    }`}
                  >
                    {item.id} &middot; {item.category}
                  </span>
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border transition-transform duration-[var(--duration-fast)] group-hover:scale-105 ${
                      item.dark
                        ? "border-[rgba(34,211,238,0.34)] bg-[rgba(16,32,66,0.72)] text-[var(--cyan-300)]"
                        : "border-[var(--color-border-accent)] bg-[var(--electric-100)] text-[var(--electric-700)]"
                    }`}
                  >
                    <Expand aria-hidden="true" className="h-4 w-4" />
                  </span>
                </div>

                <div className="mt-8 flex flex-col gap-2">
                  <div className="inline-flex items-center gap-2 opacity-75">
                    <ImageIcon className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em]">
                      Photo Placeholder — Pending Approved Media
                    </span>
                  </div>
                  <p className="font-display text-lg font-semibold md:text-xl">
                    {item.title}
                  </p>
                  <p
                    className={`max-w-[34rem] text-[var(--text-body-sm)] leading-[var(--leading-body)] ${
                      item.dark
                        ? "text-[var(--ink-dark-secondary)]"
                        : "text-[var(--ink-500)]"
                    }`}
                  >
                    {item.caption}
                  </p>
                </div>
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {activeItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
            className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.2 }}
              onClick={() => setActiveItem(null)}
              aria-hidden="true"
              className="absolute inset-0 bg-[rgba(3,7,18,0.84)] backdrop-blur-md"
            />
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.24 }}
              className="ds-surface-abyss ds-corner-ticks relative z-[1] w-full max-w-2xl rounded-[var(--radius-md)] border border-[rgba(148,184,255,0.28)] p-6 md:p-8"
            >
              <div className="mb-5 flex items-center justify-between gap-4 border-b border-[rgba(148,184,255,0.16)] pb-4">
                <span className="ds-type-label text-[var(--cyan-300)]">
                  {activeItem.id} &middot; {activeItem.category}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActiveItem(null)}
                  aria-label="Close image preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[rgba(148,184,255,0.25)] bg-[rgba(16,32,66,0.75)] text-[var(--ink-dark-primary)] transition-colors hover:border-[var(--cyan-400)] hover:text-[var(--cyan-300)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="ds-bg-dots-dark flex aspect-[16/10] w-full flex-col items-center justify-center rounded-[var(--radius-sm)] border border-dashed border-[rgba(34,211,238,0.34)] bg-[rgba(3,7,18,0.7)] p-6 text-center">
                <ImageIcon
                  className="mb-3 h-8 w-8 text-[var(--cyan-400)]"
                  aria-hidden="true"
                />
                <p className="ds-type-label text-[var(--ink-dark-primary)]">
                  Approved High-Resolution Asset Pending
                </p>
              </div>

              <h3
                id="gallery-lightbox-title"
                className="mt-5 font-display text-xl font-semibold text-[var(--ink-dark-primary)]"
              >
                {activeItem.title}
              </h3>
              <p className="mt-2 text-[var(--text-body-sm)] leading-[var(--leading-body)] text-[var(--ink-dark-secondary)]">
                {activeItem.caption}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
