import { Image as ImageIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const galleryFrames = [
  {
    id: "IMG-01",
    label: "Featured Campus / Department Frame",
    caption: "Approved high-resolution visual pending.",
    spanClass: "col-span-12 lg:col-span-7 lg:row-span-2 min-h-[20rem] lg:min-h-full",
    dark: true,
  },
  {
    id: "IMG-02",
    label: "Laboratory / Computing Frame",
    caption: "Approved lab photograph pending.",
    spanClass: "col-span-12 sm:col-span-6 lg:col-span-5 min-h-[12.5rem]",
    dark: false,
  },
  {
    id: "IMG-03",
    label: "Seminar / Event Frame",
    caption: "Approved event documentation pending.",
    spanClass: "col-span-12 sm:col-span-6 lg:col-span-5 min-h-[12.5rem]",
    dark: false,
  },
];

export function GalleryPreview() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="ds-surface-paper border-b border-[var(--color-border-subtle)] py-[var(--space-section-md)]"
    >
      <div className="ds-container">
        <div id="gallery-heading" className="sr-only">
          Gallery Preview
        </div>

        <SectionHeading
          index="05"
          eyebrow="VISUAL ARCHIVE"
          title="Gallery"
          titleAccent="Preview"
          description="Asymmetric editorial frames reserved for approved campus, laboratory, and event photography with verified captions."
          action={{ label: "Open Gallery", href: "/gallery" }}
        />

        <div className="ds-editorial-grid gap-5">
          {galleryFrames.map((frame, idx) => (
            <Reveal
              key={frame.id}
              delay={idx * 0.08}
              className={frame.spanClass}
            >
              <figure
                className={`ds-corner-ticks flex h-full w-full flex-col justify-between rounded-[var(--radius-md)] border p-6 md:p-8 ${
                  frame.dark
                    ? "ds-bg-mesh-navy ds-grain border-[rgba(148,184,255,0.22)] text-[var(--ink-dark-primary)]"
                    : "ds-corner-ticks-dark ds-bg-grid-light border-dashed border-[var(--surface-slate)] bg-[var(--surface-mist)] text-[var(--ink-950)]"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`ds-type-label ${
                      frame.dark
                        ? "text-[var(--cyan-300)]"
                        : "text-[var(--electric-700)]"
                    }`}
                  >
                    {frame.id} &mdash; PHOTO PLACEHOLDER
                  </span>
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border ${
                      frame.dark
                        ? "border-[rgba(34,211,238,0.34)] bg-[rgba(16,32,66,0.72)] text-[var(--cyan-300)]"
                        : "border-[var(--color-border-accent)] bg-[var(--surface-pure)] text-[var(--electric-700)]"
                    }`}
                  >
                    <ImageIcon className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                <figcaption className="mt-10">
                  <p className="font-display text-lg font-semibold md:text-xl">
                    {frame.label}
                  </p>
                  <p
                    className={`mt-1.5 text-[var(--text-body-sm)] ${
                      frame.dark
                        ? "text-[var(--ink-dark-secondary)]"
                        : "text-[var(--ink-500)]"
                    }`}
                  >
                    {frame.caption}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
