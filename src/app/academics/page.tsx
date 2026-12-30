import type { Metadata } from "next";
import { BookMarked, CalendarClock, Cpu, FileDown, GraduationCap } from "lucide-react";
import { AdjacentRoutes } from "@/components/inner/AdjacentRoutes";
import { PageBanner } from "@/components/inner/PageBanner";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Academics",
  description: `Academic programmes, curriculum structure, and learning resources for the ${SITE_CONFIG.department}, ${SITE_CONFIG.college}, ${SITE_CONFIG.location}.`,
};

const programmeBlocks = [
  {
    code: "PRG-01",
    level: "Programme Track Slot 01",
    title: "[Degree Programme Name — To Be Confirmed]",
    summary:
      "[Insert verified programme overview, duration, academic stream, eligibility requirements, and career pathways once officially supplied.]",
    fields: [
      ["Duration", "Pending"],
      ["Level / Stream", "Pending"],
      ["Eligibility", "Pending"],
    ],
    dark: true,
  },
  {
    code: "PRG-02",
    level: "Programme Track Slot 02",
    title: "[Additional Programme Name — To Be Confirmed]",
    summary:
      "[Insert verified details for any additional undergraduate, postgraduate, or add-on programme offered by the department.]",
    fields: [
      ["Duration", "Pending"],
      ["Level / Stream", "Pending"],
      ["Eligibility", "Pending"],
    ],
    dark: false,
  },
];

const resourceSlots = [
  {
    code: "RES-01",
    title: "Official Syllabus Documents",
    note: "[Verified semester-wise syllabus PDFs will be linked here.]",
    icon: FileDown,
  },
  {
    code: "RES-02",
    title: "Academic Regulations & Scheme",
    note: "[Approved credit structure and examination guidelines pending.]",
    icon: BookMarked,
  },
  {
    code: "RES-03",
    title: "Timetable & Academic Calendar",
    note: "[Verified term schedules and important academic dates pending.]",
    icon: CalendarClock,
  },
  {
    code: "RES-04",
    title: "Lab Manuals & Courseware",
    note: "[Approved practical guides and departmental learning resources pending.]",
    icon: Cpu,
  },
];

export default function AcademicsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <PageBanner
        route="/academics"
        eyebrow="PROGRAMMES & CURRICULUM"
        heading="Academic"
        headingAccent="Framework"
        summary="Structured placeholders for approved degree programmes, curriculum outlines, laboratory facilities, and downloadable academic resources."
        anchors={[
          { label: "01 / Programmes", href: "#programmes" },
          { label: "02 / Curriculum Outline", href: "#curriculum" },
          { label: "03 / Academic Resources", href: "#resources" },
        ]}
      />

      {/* 01. Programmes Offered */}
      <section
        id="programmes"
        className="ds-surface-paper border-b border-[var(--color-border-subtle)] py-[var(--space-section-md)]"
      >
        <div className="ds-container">
          <SectionHeading
            index="01"
            eyebrow="DEGREE OFFERINGS"
            title="Academic"
            titleAccent="Programmes"
            description="Official programme titles, durations, and eligibility rules will be published strictly after verification."
          />

          <div className="ds-editorial-grid gap-y-6">
            {programmeBlocks.map((prog, idx) => (
              <Reveal
                key={prog.code}
                delay={idx * 0.08}
                className="col-span-12 lg:col-span-6"
              >
                <article
                  className={`ds-corner-ticks flex h-full flex-col justify-between rounded-[var(--radius-md)] border p-7 md:p-9 ${
                    prog.dark
                      ? "ds-surface-dark border-[rgba(148,184,255,0.22)]"
                      : "ds-corner-ticks-dark border-[var(--color-border-default)] bg-[var(--surface-pure)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`ds-type-label ${
                          prog.dark
                            ? "text-[var(--cyan-400)]"
                            : "text-[var(--electric-700)]"
                        }`}
                      >
                        {prog.code} &mdash; {prog.level}
                      </span>
                      <GraduationCap
                        aria-hidden="true"
                        className={`h-5 w-5 ${
                          prog.dark
                            ? "text-[var(--cyan-300)]"
                            : "text-[var(--electric-700)]"
                        }`}
                      />
                    </div>
                    <h3
                      className={`mt-6 font-display text-[length:var(--text-h2)] font-semibold leading-[var(--leading-tight)] ${
                        prog.dark
                          ? "text-[var(--ink-dark-primary)]"
                          : "text-[var(--ink-950)]"
                      }`}
                    >
                      {prog.title}
                    </h3>
                    <p
                      className={`mt-4 text-[var(--text-body)] leading-[var(--leading-body)] ${
                        prog.dark
                          ? "text-[var(--ink-dark-secondary)]"
                          : "text-[var(--ink-700)]"
                      }`}
                    >
                      {prog.summary}
                    </p>
                  </div>

                  <dl
                    className={`mt-8 grid grid-cols-3 gap-4 border-t pt-5 font-mono text-[var(--text-caption)] ${
                      prog.dark
                        ? "border-[rgba(148,184,255,0.16)]"
                        : "border-[var(--color-border-subtle)]"
                    }`}
                  >
                    {prog.fields.map(([label, val]) => (
                      <div key={label}>
                        <dt
                          className={`text-[10px] uppercase tracking-[0.08em] ${
                            prog.dark
                              ? "text-[var(--ink-dark-muted)]"
                              : "text-[var(--ink-500)]"
                          }`}
                        >
                          {label}
                        </dt>
                        <dd
                          className={`mt-1 ${
                            prog.dark
                              ? "text-[var(--cyan-300)]"
                              : "text-[var(--ink-950)]"
                          }`}
                        >
                          {val}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02. Curriculum Structure Placeholder Table */}
      <section
        id="curriculum"
        className="ds-surface-mist ds-bg-grid-light border-b border-[var(--color-border-subtle)] py-[var(--space-section-md)]"
      >
        <div className="ds-container">
          <SectionHeading
            index="02"
            eyebrow="SYLLABUS ARCHITECTURE"
            title="Curriculum"
            titleAccent="Outline"
            description="Responsive tabular template ready for verified semester-wise course codes, titles, and credit distributions."
          />

          <Reveal>
            <div className="overflow-x-auto rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--surface-pure)]">
              <table className="w-full min-w-[36rem] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--color-border-default)] bg-[var(--navy-900)] text-[var(--ink-dark-primary)]">
                    <th className="px-5 py-3.5 font-mono text-[var(--text-micro)] uppercase tracking-[0.1em]">
                      Semester
                    </th>
                    <th className="px-5 py-3.5 font-mono text-[var(--text-micro)] uppercase tracking-[0.1em]">
                      Course Code
                    </th>
                    <th className="px-5 py-3.5 font-mono text-[var(--text-micro)] uppercase tracking-[0.1em]">
                      Paper / Subject Title
                    </th>
                    <th className="px-5 py-3.5 font-mono text-[var(--text-micro)] uppercase tracking-[0.1em]">
                      Credits
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border-subtle)] text-[var(--text-body-sm)]">
                  {[
                    "Semester I",
                    "Semester II",
                    "Semester III",
                    "Semester IV",
                  ].map((sem) => (
                    <tr
                      key={sem}
                      className="transition-colors hover:bg-[var(--surface-porcelain)]"
                    >
                      <td className="px-5 py-4 font-display font-semibold text-[var(--ink-950)]">
                        {sem}
                      </td>
                      <td className="px-5 py-4 font-mono text-[var(--text-caption)] text-[var(--ink-500)]">
                        [Pending]
                      </td>
                      <td className="px-5 py-4 text-[var(--ink-700)]">
                        [Verified course listing to be provided]
                      </td>
                      <td className="px-5 py-4 font-mono text-[var(--text-caption)] text-[var(--cyan-700)]">
                        [Pending]
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 03. Academic Resources */}
      <section
        id="resources"
        className="ds-surface-paper py-[var(--space-section-md)]"
      >
        <div className="ds-container">
          <SectionHeading
            index="03"
            eyebrow="DOCUMENTS & LEARNING SUPPORT"
            title="Academic"
            titleAccent="Resources"
            description="Reserved repository slots for officially approved syllabus files, schedules, and lab documentation."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {resourceSlots.map((res, idx) => {
              const Icon = res.icon;
              return (
                <Reveal key={res.code} delay={idx * 0.06}>
                  <article className="ds-hover-lift flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--surface-pure)] p-6">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="ds-type-label text-[var(--electric-700)]">
                          {res.code}
                        </span>
                        <div className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-accent)] bg-[var(--electric-100)] text-[var(--electric-700)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>
                      <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-[var(--ink-950)]">
                        {res.title}
                      </h3>
                      <p className="mt-2.5 text-[var(--text-body-sm)] leading-[var(--leading-body)] text-[var(--ink-500)]">
                        {res.note}
                      </p>
                    </div>
                    <p className="mt-6 border-t border-[var(--color-border-subtle)] pt-3 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--cyan-700)]">
                      File Link Pending
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <AdjacentRoutes route="/academics" />
    </div>
  );
}
