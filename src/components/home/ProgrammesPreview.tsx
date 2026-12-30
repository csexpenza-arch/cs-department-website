import Link from "next/link";
import { ArrowUpRight, BookOpen, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const programmes = [
  {
    index: "01",
    icon: GraduationCap,
    level: "UNDERGRADUATE PROGRAMME",
    title: "B.Sc. Computer Science",
    established: "Established 1991",
    duration: "3 years",
    featured: true,
  },
  {
    index: "02",
    icon: GraduationCap,
    level: "POSTGRADUATE PROGRAMME",
    title: "M.Sc. Computer Science",
    established: "Established 2018",
    duration: "2 years",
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
        <div id="programmes-heading" className="sr-only">Academic Programmes</div>
        <SectionHeading
          index="02"
          eyebrow="ACADEMIC FRAMEWORK"
          title="Academic"
          titleAccent="Programmes"
          description="Explore the undergraduate and postgraduate programmes offered by the Department of Computer Science."
          action={{ label: "View Academics", href: "/academics" }}
        />

        <div className="ds-editorial-grid gap-5">
          {programmes.map((programme, idx) => {
            const Icon = programme.icon;
            return (
              <Reveal
                key={programme.index}
                className={`col-span-12 ${programme.featured ? "lg:col-span-7" : "lg:col-span-5"}`}
                delay={idx * 0.08}
              >
                <article className={`ds-corner-ticks flex h-full flex-col justify-between rounded-[var(--radius-md)] border p-7 md:p-9 ${
                  programme.featured
                    ? "ds-surface-dark border-[rgba(148,184,255,0.2)]"
                    : "border-[var(--color-border-default)] bg-[var(--surface-pure)]"
                }`}>
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className={`ds-type-label ${programme.featured ? "text-[var(--cyan-400)]" : "text-[var(--electric-700)]"}`}>
                        {programme.index} / {programme.level}
                      </span>
                      <div className={`flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border ${
                        programme.featured
                          ? "border-[rgba(34,211,238,0.35)] bg-[rgba(16,32,66,0.85)] text-[var(--cyan-300)]"
                          : "border-[var(--color-border-accent)] bg-[var(--electric-100)] text-[var(--electric-700)]"
                      }`}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className={`mt-8 font-display text-[length:var(--text-h2)] font-semibold leading-[var(--leading-tight)] ${
                      programme.featured ? "text-[var(--ink-dark-primary)]" : "text-[var(--ink-950)]"
                    }`}>
                      {programme.title}
                    </h3>
                    <p className={`mt-3 text-[var(--text-body)] ${
                      programme.featured ? "text-[var(--ink-dark-secondary)]" : "text-[var(--ink-700)]"
                    }`}>
                      {programme.established}
                    </p>
                  </div>

                  <div className={`mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-5 ${
                    programme.featured ? "border-[rgba(148,184,255,0.16)]" : "border-[var(--color-border-subtle)]"
                  }`}>
                    <div>
                      <p className={`font-mono text-[10px] uppercase tracking-[0.08em] ${
                        programme.featured ? "text-[var(--ink-dark-muted)]" : "text-[var(--ink-500)]"
                      }`}>Programme duration</p>
                      <p className={`mt-1 text-sm font-semibold ${
                        programme.featured ? "text-[var(--ink-dark-primary)]" : "text-[var(--ink-950)]"
                      }`}>{programme.duration}</p>
                    </div>
                    <Link
                      href="/academics"
                      className={`group inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                        programme.featured ? "text-[var(--cyan-300)] hover:text-white" : "text-[var(--electric-700)] hover:text-[var(--electric-500)]"
                      }`}
                    >
                      Programme details
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--surface-pure)] p-5">
          <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[var(--electric-700)]" aria-hidden="true" />
          <div>
            <h3 className="font-display font-semibold text-[var(--ink-950)]">Syllabus & academic resources</h3>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-700)]">Refer to the Academics page for curriculum and resource updates. Official documents will be linked when the approved files are available.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
