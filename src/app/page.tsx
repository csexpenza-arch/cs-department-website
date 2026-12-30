import { AboutPreview } from "@/components/home/AboutPreview";
import { ContactCta } from "@/components/home/ContactCta";
import { FacultyPreview } from "@/components/home/FacultyPreview";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { HeroSection } from "@/components/home/HeroSection";
import { HighlightsPreview } from "@/components/home/HighlightsPreview";
import { ProgrammesPreview } from "@/components/home/ProgrammesPreview";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ProgrammesPreview />
      <HighlightsPreview />
      <FacultyPreview />
      <GalleryPreview />
      <ContactCta />
    </>
  );
}
