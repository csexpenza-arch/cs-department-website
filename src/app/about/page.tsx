
import type { Metadata } from "next";
import {
  BookOpen,
  GraduationCap,
  Clock3,
  Languages,
  Users,
  Laptop,
} from "lucide-react";

import { AdjacentRoutes } from "@/components/inner/AdjacentRoutes";
import { PageBanner } from "@/components/inner/PageBanner";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Academics",
  description: `Academic programmes offered by the Department of Computer Science at ${SITE_CONFIG.college}.`,
};

const programmes = [
  {
    level: "UNDERGRADUATE PROGRAMME",
    short: "UG",
    name: "B.Sc. Computer Science",
    established: "1991",
    description:
      "The undergraduate programme provides students with a foundation in Computer Science, developing their theoretical understanding and practical computing skills.",
    icon: BookOpen,
  },
  {
    level: "POSTGRADUATE PROGRAMME",
    short: "PG",
    name: "M.Sc. Computer Science",
    established: "2018",
    description:
      "The postgraduate programme offers advanced academic learning in Computer Science, encouraging analytical thinking, technical competence and professional development.",
    icon: GraduationCap,
  },
];

const programmeDetails = [
  { label: "Programme Category", value: "Self-Finance / Unaided", icon: BookOpen },
  { label: "Medium of Instruction", value: "English", icon: Languages },
  { label: "Eligibility by Gender", value: "Open to Both Genders", icon: Users },
  { label: "Academic Hours", value: "5 Hours per Day", icon: Clock3 },
];

export default function AcademicsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <PageBanner
        route="/academics"
        eyebrow={`${SITE_CONFIG.college} · DEPARTMENT OF COMPUTER SCIENCE`}
        heading="Academic"
        headingAccent="Programmes"
        summary="Explore the undergraduate and postgraduate programmes offered by the Department of Computer Science."
        anchors={[
          { label: "01 / Programmes", href: "#programmes" },
          { label: "02 / Details", href: "#details" },
          { label: "03 / Learning", href: "#learning" },
        ]}
      />

      {/* Programmes */}
      <section
        id="programmes"
        className="ds-surface-paper border-b border-[var(--color-border-subtle)] py-[var(--space-section-md)]"
      >
        <div className="ds-container">
          <SectionHeading
            index="01"
            eyebrow="COURSES OFFERED"
            title="Our Academic"
            titleAccent="Programmes"
            description="The department offers undergraduate and postgraduate education in Computer Science."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {programmes.map((programme, index) => {
              const Icon = programme.icon;

              return (
                <Reveal key={programme.short} delay={index * 0.08}>
                  <article className="ds-hover-lift ds-corner-ticks ds-corner-ticks-dark flex h-full flex-col rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--surface-pure)] p-7 md:p-9">
                    <div className="flex items-center justify-between">
                      <span className="ds-type-label text-[var(--cyan-700)]">
                        {programme.level}
                      </span>
                      <span className="font-mono text-sm text-[var(--electric-700)]">
                        {programme.short}
                      </span>
                    </div>

                    <div className="mt-8 flex h-14 w-14 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-accent)] bg-[var(--electric-100)] text-[var(--electric-700)]">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-semibold text-[var(--ink-950)] md:text-3xl">
                      {programme.name}
                    </h3>

                    <p className="mt-4 flex-1 text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--ink-700)]">
                      {programme.description}
                    </p>

                    <div className="mt-8 border-t border-[var(--color-border-subtle)] pt-5">
                      <span className="font-mono text-xs uppercase tracking-wider text-[var(--ink-500)]">
                        Year Established
                      </span>
                      <p className="mt-1 font-display text-3xl font-semibold text-[var(--electric-700)]">
                        {programme.established}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Programme Details */}
      <section
        id="details"
        className="ds-surface-dark ds-bg-dots-dark border-b border-[var(--color-border-subtle)] py-[var(--space-section-md)]"
      >
        <div className="ds-container">
          <SectionHeading
            index="02"
            eyebrow="PROGRAMME INFORMATION"
            title="Academic"
            titleAccent="Details"
            description="Common academic information published for the department's programmes."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {programmeDetails.map((detail, index) => {
              const Icon = detail.icon;

              return (
                <Reveal key={detail.label} delay={index * 0.06}>
                  <article className="flex h-full items-start gap-5 rounded-[var(--radius-md)] border border-[rgba(148,184,255,0.2)] bg-[rgba(16,32,66,0.55)] p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[rgba(34,211,238,0.3)] text-[var(--cyan-300)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-[var(--ink-dark-muted)]">
                        {detail.label}
                      </p>
                      <p className="mt-2 font-display text-lg font-semibold text-[var(--ink-dark-primary)]">
                        {detail.value}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Approach */}
      <section
        id="learning"
        className="ds-surface-paper py-[var(--space-section-md)]"
      >
        <div className="ds-container">
          <SectionHeading
            index="03"
            eyebrow="LEARNING EXPERIENCE"
            title="Learning Beyond"
            titleAccent="Theory"
            description="The department emphasises the connection between academic understanding and practical learning."
          />

          <div className="ds-editorial-grid gap-y-6">
            <Reveal className="col-span-12 md:col-span-6">
              <article className="ds-hover-lift h-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--surface-pure)] p-7">
                <Laptop className="h-8 w-8 text-[var(--electric-700)]" aria-hidden="true" />
                <h3 className="mt-5 font-display text-xl font-semibold text-[var(--ink-950)]">
                  Practical Learning
                </h3>
                <p className="mt-3 text-[var(--text-body-sm)] leading-relaxed text-[var(--ink-700)]">
                  Practical sessions and projects help students connect
                  theoretical concepts with computing applications.
                </p>
              </article>
            </Reveal>

            <Reveal className="col-span-12 md:col-span-6" delay={0.08}>
              <article className="ds-hover-lift h-full rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--surface-pure)] p-7">
                <GraduationCap className="h-8 w-8 text-[var(--electric-700)]" aria-hidden="true" />
                <h3 className="mt-5 font-display text-xl font-semibold text-[var(--ink-950)]">
                  Academic Development
                </h3>
                <p className="mt-3 text-[var(--text-body-sm)] leading-relaxed text-[var(--ink-700)]">
                  Seminars, workshops and Value-Added Courses support
                  professional development and lifelong learning.
                </p>
              </article>
            </Reveal>
          </div>

          <p className="mt-8 text-sm leading-relaxed text-[var(--ink-500)]">
            Note: Detailed syllabi and admission requirements will be added

            after the department&apos;s official documents are verified.

          </p>
        </div>
      </section>

      <AdjacentRoutes route="/academics" />
    </div>
  );
}
