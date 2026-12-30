
import type { Metadata } from "next";
import { Users } from "lucide-react";

import { AdjacentRoutes } from "@/components/inner/AdjacentRoutes";
import { FacultyGrid } from "@/components/inner/FacultyGrid";
import { PageBanner } from "@/components/inner/PageBanner";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faculty } from "@/content/faculty";

export const metadata: Metadata = {
  title: "Our Faculty | Department of Computer Science",
  description:
    "Meet the faculty members of the Department of Computer Science, St. John's College, Palayamkottai.",
};

export default function FacultyPage() {
  return (
    <>
      <PageBanner
        route="/faculty"
        eyebrow="THE PEOPLE BEHIND THE LEARNING"
        heading="Meet Our"
        headingAccent="Faculty"
        summary="Dedicated educators inspiring curiosity, developing skills and shaping the next generation of computer science professionals."
        anchors={[{ label: "Our Faculty", href: "#faculty" }]}
      />

      <section
        id="faculty"
        className="relative overflow-hidden bg-[#071426] py-20 md:py-28"
      >
        <div className="pointer-events-none absolute -right-40 top-20 size-96 rounded-full bg-cyan-400/5 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 bottom-20 size-96 rounded-full bg-violet-500/5 blur-3xl" />

        <div className="ds-container relative z-10">
          <Reveal>
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <SectionHeading
                  index="01"
                  eyebrow="OUR ACADEMIC TEAM"
                  title="People who make"
                  titleAccent="a difference."
                  description="Meet the educators guiding our students through knowledge, technology and innovation."
                  tone="dark"
                />
              </div>

              <div className="flex shrink-0 items-center gap-3 rounded-xl border border-cyan-300/20 bg-[#101f36] p-4">
                <div className="flex size-12 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300">
                  <Users size={23} />
                </div>

                <div>
                  <p className="text-2xl font-bold text-white">
                    {faculty.length.toString().padStart(2, "0")}
                  </p>
                  <p className="font-mono text-[10px] tracking-widest text-cyan-300">
                    FACULTY MEMBERS
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <FacultyGrid faculty={faculty} />

          <Reveal>
            <div className="mt-14 border-t border-white/10 pt-7 text-center">
              <p className="text-sm leading-7 text-slate-400">
                Our faculty members are committed to guiding students towards
                academic excellence, innovation and professional growth.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <AdjacentRoutes route="/faculty" />
    </>
  );
}
