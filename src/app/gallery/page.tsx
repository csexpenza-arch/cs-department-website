import type { Metadata } from "next";
import { AdjacentRoutes } from "@/components/inner/AdjacentRoutes";
import { GalleryGrid } from "@/components/inner/GalleryGrid";
import { PageBanner } from "@/components/inner/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Visual archive and campus gallery of the ${SITE_CONFIG.department}, ${SITE_CONFIG.college}, ${SITE_CONFIG.location}.`,
};

export default function GalleryPage() {
  return (
    <div className="flex flex-1 flex-col">
      <PageBanner
        route="/gallery"
        eyebrow="VISUAL ARCHIVE"
        heading="Photo"
        headingAccent="Gallery"
        summary="Responsive, filterable editorial gallery with interactive lightbox inspection. All frames await approved department photography."
      />

      <section className="ds-surface-paper py-[var(--space-section-md)]">
        <div className="ds-container">
          <SectionHeading
            index="01"
            eyebrow="MEDIA COLLECTION"
            title="Approved"
            titleAccent="Archive"
            description="Filter placeholder frames by category or click any frame to preview the responsive lightbox viewer."
          />

          <GalleryGrid />
        </div>
      </section>

      <AdjacentRoutes route="/gallery" />
    </div>
  );
}
