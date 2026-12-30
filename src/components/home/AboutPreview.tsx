import { BookOpen, Compass, Target } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE_CONFIG } from "@/config/site";

const identityPillars = [
  {
    icon: Compass,
    index: "01",
    label: "Vision Statement",
    placeholder:
      "[Official departmental vision statement to be added upon verification.]",
  },
  {
    icon: Target,
    index: "02",
    label: "Mission Statement",
    placeholder:
      "[Official departmental mission statement and academic goals to be provided.]",
  },
  {
    icon: BookOpen,
    index: "03",
    label: "Academic Heritage",
    placeholder:
      "[Verified establishment details, milestones, and institutional background pending.]",
  },
];

export function AboutPreview() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="ds-surface-paper border-b border-[var(--color-border-subtle)] py-[var(--space-section-md)]"
    >
      <div className="ds-container">
        <SectionHeading
          index="01"
          eyebrow="DEPARTMENT INTRODUCTION"
          title="About the"
          titleAccent="Department"
          description={`Introducing the ${SITE_CONFIG.department} at ${SITE_CONFIG.college}, ${SITE_CONFIG.location}.`}
          action={{ label: "Read Full Profile", href: "/about" }}
        />

        <div className="ds-rule-light mb-10" />

        <div className="ds-editorial-grid items-stretch gap-y-8">
          {/* Left Asymmetric Editorial Statement Plate */}
          <Reveal className="col-span-12 lg:col-span-5">
            <article className="ds-corner-ticks ds-corner-ticks-dark flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--surface-pure)] p-7 md:p-9">
              <div>
                <span className="ds-type-label text-[var(--cyan-700)]">
                  OFFICIAL OVERVIEW &mdash; PLACEHOLDER
                </span>
                <h3
                  id="about-heading"
                  className="mt-4 font-display text-[length:var(--text-h2)] font-semibold leading-[var(--leading-tight)] text-[var(--ink-950)]"
                >
                  A dedicated space for verified institutional storytelling.
                </h3>
                <p className="mt-4 text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--ink-700)]">
                  [Replace this block with the official introductory narrative
                  describing the department&apos;s founding, academic ethos,
                  learning environment, and role within {SITE_CONFIG.college}.]
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border-subtle)] pt-5">
                <span className="font-mono text-[var(--text-micro)] uppercase tracking-[0.08em] text-[var(--ink-500)]">
                  STATUS: AWAITING OFFICIAL COPY
                </span>
                <span className="rounded-[var(--radius-pill)] border border-[var(--color-border-accent)] bg-[var(--electric-100)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--electric-700)]">
                  Placeholder
                </span>
              </div>
            </article>
          </Reveal>

          {/* Right Offset Editorial Pillars Stack */}
          <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:col-start-7">
            {identityPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.index} delay={idx * 0.08}>
                  <div className="ds-hover-lift flex items-start gap-5 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--surface-pure)] p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-accent)] bg-[var(--electric-100)] text-[var(--electric-700)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-lg font-semibold text-[var(--ink-950)]">
                          {pillar.label}
                        </h3>
                        <span className="font-mono text-[var(--text-micro)] text-[var(--cyan-700)]">
                          {pillar.index}
                        </span>
                      </div>
                      <p className="mt-2 text-[var(--text-body-sm)] leading-[var(--leading-body)] text-[var(--ink-500)]">
                        {pillar.placeholder}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
