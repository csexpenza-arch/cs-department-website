import { BookOpen, Compass, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE_CONFIG } from "@/config/site";

const identityPillars = [
  {
    icon: Compass,
    index: "01",
    label: "Our Vision",
    description:
      "To emerge as a centre of excellence in Computer Science education by nurturing technically competent, innovative and socially responsible professionals.",
  },
  {
    icon: GraduationCap,
    index: "02",
    label: "Academic Heritage",
    description:
      "The department's undergraduate programme, B.Sc. Computer Science, was established in 1991. The M.Sc. Computer Science programme followed in 2018.",
  },
  {
    icon: BookOpen,
    index: "03",
    label: "Academic Affiliation",
    description:
      "The college is affiliated with Manonmaniam Sundaranar University, Tirunelveli.",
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
          description={`Learn about the ${SITE_CONFIG.department} at ${SITE_CONFIG.college}, ${SITE_CONFIG.location}.`}
          action={{ label: "Read Full Profile", href: "/about" }}
        />

        <div className="ds-rule-light mb-10" />

        <div className="ds-editorial-grid items-stretch gap-y-8">
          <Reveal className="col-span-12 lg:col-span-5">
            <article className="ds-corner-ticks ds-corner-ticks-dark flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--surface-pure)] p-7 md:p-9">
              <div>
                <span className="ds-type-label text-[var(--cyan-700)]">KNOW THE DEPARTMENT</span>
                <h3 id="about-heading" className="mt-4 font-display text-[length:var(--text-h2)] font-semibold leading-[var(--leading-tight)] text-[var(--ink-950)]">
                  Learning, technology and innovation.
                </h3>
                <p className="mt-4 text-[var(--text-body)] leading-[var(--leading-body)] text-[var(--ink-700)]">
                  The Department of Computer Science at St. John&apos;s College, Palayamkottai, offers undergraduate and postgraduate study in Computer Science. Its academic journey includes the B.Sc. programme established in 1991 and the M.Sc. programme established in 2018.
                </p>
              </div>
              <div className="mt-8 border-t border-[var(--color-border-subtle)] pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-500)]">DEPARTMENT MOTTO</p>
                <p className="mt-2 font-display text-lg font-medium leading-snug text-[var(--electric-700)]">
                  Empowering Young Minds through Knowledge, Technology, Innovation and Excellence.
                </p>
              </div>
            </article>
          </Reveal>

          <div className="col-span-12 flex flex-col gap-4 lg:col-span-6 lg:col-start-7">
            {identityPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.index} delay={idx * 0.08}>
                  <article className="ds-hover-lift flex items-start gap-5 rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--surface-pure)] p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-accent)] bg-[var(--electric-100)] text-[var(--electric-700)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-lg font-semibold text-[var(--ink-950)]">{pillar.label}</h3>
                        <span className="font-mono text-[var(--text-micro)] text-[var(--cyan-700)]">{pillar.index}</span>
                      </div>
                      <p className="mt-2 text-[var(--text-body-sm)] leading-[var(--leading-body)] text-[var(--ink-500)]">{pillar.description}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
