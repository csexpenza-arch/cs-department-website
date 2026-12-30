import Link from "next/link";
import { ArrowUpRight, Award, CalendarDays } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const activitySlots = [
  {
    code: "ACT-01",
    title: "Upcoming Seminar / Workshop Slot",
    note: "[Event title, verified date, speaker, and summary pending.]",
  },
  {
    code: "ACT-02",
    title: "Student Association Initiative Slot",
    note: "[Approved technical club or association activity details pending.]",
  },
  {
    code: "ACT-03",
    title: "Department Symposium / Outreach Slot",
    note: "[Verified departmental programme record to be added.]",
  },
];

const achievementSlots = [
  {
    code: "ACH-01",
    title: "Academic Distinction Slot",
    note: "[Verified university rank or institutional academic honour pending.]",
  },
  {
    code: "ACH-02",
    title: "Student Competition Award Slot",
    note: "[Documented student recognition or hackathon award pending.]",
  },
  {
    code: "ACH-03",
    title: "Research & Publication Slot",
    note: "[Verified scholarly publication, grant, or faculty honour pending.]",
  },
];

export function HighlightsPreview() {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="ds-surface-dark ds-bg-grid-dark relative border-b border-[rgba(148,184,255,0.16)] py-[var(--space-section-md)]"
    >
      <div className="ds-container relative z-[1]">
        <div id="highlights-heading" className="sr-only">
          Department Activities and Achievements Highlights
        </div>

        <SectionHeading
          tone="dark"
          index="03"
          eyebrow="DEPARTMENT LIFE & RECOGNITION"
          title="Activities &"
          titleAccent="Achievements"
          description="Curated highlight slots reserved exclusively for verified events, student programmes, and documented academic honours."
        />

        <div className="ds-rule-signal mb-12 opacity-65" />

        <div className="ds-editorial-grid gap-y-10">
          {/* Activities Column */}
          <Reveal className="col-span-12 lg:col-span-6">
            <div className="ds-glass-dark ds-corner-ticks flex h-full flex-col rounded-[var(--radius-md)] p-6 md:p-8">
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-[rgba(148,184,255,0.16)] pb-4">
                <div className="flex items-center gap-3">
                  <CalendarDays
                    aria-hidden="true"
                    className="h-5 w-5 text-[var(--cyan-400)]"
                  />
                  <h3 className="font-display text-xl font-semibold text-[var(--ink-dark-primary)]">
                    Activities
                  </h3>
                </div>
                <Link
                  href="/activities"
                  className="group inline-flex items-center gap-1 font-mono text-[var(--text-micro)] uppercase tracking-[0.1em] text-[var(--cyan-300)] transition-colors duration-[var(--duration-fast)] hover:text-white"
                >
                  <span>All Activities</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>

              <ul className="divide-y divide-[rgba(148,184,255,0.12)]">
                {activitySlots.map((item) => (
                  <li key={item.code} className="py-5 first:pt-1 last:pb-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display text-[1.0625rem] font-medium text-[var(--ink-dark-primary)]">
                        {item.title}
                      </p>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--cyan-400)]">
                        {item.code}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[var(--text-body-sm)] text-[var(--ink-dark-muted)]">
                      {item.note}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Achievements Column */}
          <Reveal className="col-span-12 lg:col-span-6" delay={0.1}>
            <div className="ds-glass-dark ds-corner-ticks flex h-full flex-col rounded-[var(--radius-md)] p-6 md:p-8">
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-[rgba(148,184,255,0.16)] pb-4">
                <div className="flex items-center gap-3">
                  <Award
                    aria-hidden="true"
                    className="h-5 w-5 text-[var(--electric-300)]"
                  />
                  <h3 className="font-display text-xl font-semibold text-[var(--ink-dark-primary)]">
                    Achievements
                  </h3>
                </div>
                <Link
                  href="/achievements"
                  className="group inline-flex items-center gap-1 font-mono text-[var(--text-micro)] uppercase tracking-[0.1em] text-[var(--electric-300)] transition-colors duration-[var(--duration-fast)] hover:text-white"
                >
                  <span>All Honours</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>

              <ul className="divide-y divide-[rgba(148,184,255,0.12)]">
                {achievementSlots.map((item) => (
                  <li key={item.code} className="py-5 first:pt-1 last:pb-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display text-[1.0625rem] font-medium text-[var(--ink-dark-primary)]">
                        {item.title}
                      </p>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--electric-300)]">
                        {item.code}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[var(--text-body-sm)] text-[var(--ink-dark-muted)]">
                      {item.note}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
