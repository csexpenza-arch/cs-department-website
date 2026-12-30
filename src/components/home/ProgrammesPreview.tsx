import Link from "next/link";
import { ArrowUpRight, Cpu, FileText, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const programmeSlots = [
  {
    index: "01",
    icon: GraduationCap,
    category: "Degree Track Slot",
    title: "Programme Title — To Be Confirmed",
    detail:
      "[Reserved for official programme name, duration, eligibility criteria, and syllabus summary once verified.]",
    meta: "Duration / Intake: Pending",
    featured: true,
  },
  {
    index: "02",
    icon: Cpu,
    category: "Additional Track / Lab Slot",
    title: "Academic Pathway — To Be Confirmed",
    detail:
      "[Reserved for additional approved degree programmes, specialisations, or core laboratory infrastructure details.]",
    meta: "Structure: Pending",
    featured: false,
  },
  {
    index: "03",
    icon: FileText,
    category: "Curriculum & Regulations",
    title: "Syllabus & Resources — To Be Provided",
    detail:
      "[Reserved for official syllabus PDFs, academic regulations, course outcomes, and semester calendars.]",
    meta: "Documents: Pending",
    featured: false,
  },
];

export function ProgrammesPreview() {
  return (
    <section
      id="programmes"
      aria-labelledby="programmes-heading"
      className="ds-surface-mist ds-bg-grid-light border-b border-[var(--color-border-subtle)] py-[var(--space-section-md)]"
    >
      <div className="ds-container">
        <div id="programmes-heading" className="sr-only">
          Academic Programmes Overview
        </div>
        <SectionHeading
          index="02"
          eyebrow="ACADEMIC FRAMEWORK"
          title="Academic"
          titleAccent="Programmes"
          description="Structured placeholders prepared for officially verified courses, laboratories, and curriculum documentation."
          action={{ label: "View Academics", href: "/academics" }}
        />

        {/* Asymmetric 12-Col Programme Layout */}
        <div className="ds-editorial-grid gap-y-5">
          {programmeSlots.map((slot, idx) => {
            const Icon = slot.icon;
            if (slot.featured) {
              return (
                <Reveal
                  key={slot.index}
                  className="col-span-12 lg:col-span-6"
                  delay={idx * 0.08}
                >
                  <article className="ds-surface-dark ds-corner-ticks flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[rgba(148,184,255,0.2)] p-7 md:p-9">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="ds-type-label text-[var(--cyan-400)]">
                          {slot.index} / {slot.category}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[rgba(34,211,238,0.35)] bg-[rgba(16,32,66,0.85)] text-[var(--cyan-300)]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="mt-8 font-display text-[length:var(--text-h2)] font-semibold leading-[var(--leading-tight)] text-[var(--ink-dark-primary)]">
                        {slot.title}
                      </h3>
                      <p className="mt-4 max-w-[32rem] text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--ink-dark-secondary)]">
                        {slot.detail}
                      </p>
                    </div>

                    <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(148,184,255,0.16)] pt-5">
                      <span className="font-mono text-[var(--text-micro)] uppercase tracking-[0.08em] text-[var(--ink-dark-muted)]">
                        {slot.meta}
                      </span>
                      <Link
                        href="/academics"
                        className="group inline-flex items-center gap-1.5 font-mono text-[var(--text-micro)] uppercase tracking-[0.1em] text-[var(--cyan-300)] transition-colors duration-[var(--duration-fast)] hover:text-white"
                      >
                        <span>Configure Slot</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            }

            return (
              <Reveal
                key={slot.index}
                className="col-span-12 md:col-span-6 lg:col-span-3"
                delay={idx * 0.08}
              >
                <article className="ds-hover-lift flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--surface-pure)] p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="ds-type-label text-[var(--electric-700)]">
                        {slot.index}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-accent)] bg-[var(--electric-100)] text-[var(--electric-700)]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>
                    <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--cyan-700)]">
                      {slot.category}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[var(--ink-950)]">
                      {slot.title}
                    </h3>
                    <p className="mt-3 text-[var(--text-body-sm)] leading-[var(--leading-body)] text-[var(--ink-500)]">
                      {slot.detail}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-[var(--color-border-subtle)] pt-4 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-500)]">
                    {slot.meta}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
