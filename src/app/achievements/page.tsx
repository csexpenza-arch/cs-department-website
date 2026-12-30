import type { Metadata } from "next";
import { Award, BookText, Medal, Trophy } from "lucide-react";
import { AdjacentRoutes } from "@/components/inner/AdjacentRoutes";
import { PageBanner } from "@/components/inner/PageBanner";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Achievements",
  description: `Verified student and department achievements at the ${SITE_CONFIG.department}, ${SITE_CONFIG.college}, ${SITE_CONFIG.location}.`,
};

const studentHonours = [
  {
    code: "STU-01",
    category: "University Rank / Academic Distinction",
    title: "[Verified Recognition Title — Pending]",
    note: "[Student name, year, and verified award citation to be added only after official approval.]",
    icon: Trophy,
  },
  {
    code: "STU-02",
    category: "Competition / Hackathon Award",
    title: "[Verified Award Title — Pending]",
    note: "[Verified organising institution, position secured, and date pending.]",
    icon: Medal,
  },
  {
    code: "STU-03",
    category: "Project / Paper Presentation",
    title: "[Verified Distinction Title — Pending]",
    note: "[Documented conference, symposium, or innovation recognition pending.]",
    icon: Award,
  },
];

const deptHonours = [
  {
    code: "DEP-01",
    title: "Faculty Publications & Scholarly Output",
    note: "[Verified peer-reviewed publications, ISBN books, and conference proceedings pending.]",
  },
  {
    code: "DEP-02",
    title: "Grants, Projects & Academic Honours",
    note: "[Verified institutional recognitions, funded projects, and awards pending.]",
  },
  {
    code: "DEP-03",
    title: "Institutional Milestones",
    note: "[Verified departmental benchmarks and quality recognitions pending.]",
  },
];

export default function AchievementsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <PageBanner
        route="/achievements"
        eyebrow="DISTINCTIONS & RECOGNITION"
        heading="Honours &"
        headingAccent="Achievements"
        summary="Reserved for verified student awards, university ranks, scholarly publications, and institutional recognitions. Zero fabricated claims."
        anchors={[
          { label: "01 / Student Achievements", href: "#student" },
          { label: "02 / Department & Research", href: "#department" },
        ]}
      />

      {/* 01. Student Achievements */}
      <section
        id="student"
        className="ds-surface-paper border-b border-[var(--color-border-subtle)] py-[var(--space-section-md)]"
      >
        <div className="ds-container">
          <SectionHeading
            index="01"
            eyebrow="STUDENT EXCELLENCE"
            title="Student"
            titleAccent="Achievements"
            description="Structured recognition plates prepared for verified academic, technical, and co-curricular awards."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {studentHonours.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.code} delay={idx * 0.07}>
                  <article className="ds-hover-lift ds-corner-ticks ds-corner-ticks-dark flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--surface-pure)] p-7">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="ds-type-label text-[var(--electric-700)]">
                          {item.code}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-accent)] bg-[var(--electric-100)] text-[var(--electric-700)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>
                      <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--cyan-700)]">
                        {item.category}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[var(--ink-950)]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[var(--text-body-sm)] leading-[var(--leading-body)] text-[var(--ink-500)]">
                        {item.note}
                      </p>
                    </div>
                    <p className="mt-7 border-t border-[var(--color-border-subtle)] pt-4 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-500)]">
                      Verification Pending
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02. Department & Research Achievements */}
      <section
        id="department"
        className="ds-surface-dark ds-bg-mesh-navy ds-grain relative py-[var(--space-section-md)]"
      >
        <div
          aria-hidden="true"
          className="ds-bg-grid-dark pointer-events-none absolute inset-0 opacity-50"
        />
        <div className="ds-container relative z-[1]">
          <SectionHeading
            tone="dark"
            index="02"
            eyebrow="INSTITUTIONAL & SCHOLARLY"
            title="Department"
            titleAccent="Milestones"
            description="Highlights prepared for verified publications, grants, and institutional recognitions."
          />

          <div className="ds-editorial-grid gap-5">
            {deptHonours.map((item, idx) => (
              <Reveal
                key={item.code}
                delay={idx * 0.08}
                className="col-span-12 lg:col-span-4"
              >
                <article className="ds-glass-dark ds-corner-ticks flex h-full flex-col justify-between rounded-[var(--radius-md)] p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="ds-type-label text-[var(--cyan-300)]">
                        {item.code}
                      </span>
                      <BookText
                        className="h-4 w-4 text-[var(--electric-300)]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-[var(--ink-dark-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[var(--text-body-sm)] leading-[var(--leading-body)] text-[var(--ink-dark-secondary)]">
                      {item.note}
                    </p>
                  </div>
                  <p className="mt-7 border-t border-[rgba(148,184,255,0.16)] pt-4 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--cyan-400)]">
                    Status: Pending Records
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AdjacentRoutes route="/achievements" />
    </div>
  );
}
