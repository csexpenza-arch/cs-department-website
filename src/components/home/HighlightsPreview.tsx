import Link from "next/link";
import { ArrowUpRight, CalendarDays, Landmark } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const activities = [
  {
    date: "20 SEP 2025",
    title: "Freshers' Fiesta 2025",
    note: "A welcome programme for the new students of the department.",
    category: "STUDENT WELCOME",
  },
  {
    date: "29 SEP 2026",
    title: "Google's 28th Anniversary",
    note: "Celebrated by the Department of Computer Science and Droids Association.",
    category: "TECHNOLOGY CELEBRATION",
  },
  {
    date: "13 OCT 2026",
    title: "Non-Violence Day & Teachers' Day",
    note: "A departmental programme recognising the values of non-violence and teachers.",
    category: "DEPARTMENT EVENT",
  },
];

const milestones = [
  {
    year: "1991",
    title: "B.Sc. Computer Science",
    note: "Undergraduate programme established.",
  },
  {
    year: "2018",
    title: "M.Sc. Computer Science",
    note: "Postgraduate programme established.",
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
        <div id="highlights-heading" className="sr-only">Department Activities and Academic Milestones</div>
        <SectionHeading
          tone="dark"
          index="03"
          eyebrow="DEPARTMENT LIFE & ACADEMIC JOURNEY"
          title="Activities &"
          titleAccent="Milestones"
          description="Selected departmental programmes and the academic milestones of Computer Science at St. John's College."
        />

        <div className="ds-editorial-grid gap-y-8">
          <Reveal className="col-span-12 lg:col-span-7">
            <div className="ds-glass-dark ds-corner-ticks flex h-full flex-col rounded-[var(--radius-md)] p-6 md:p-8">
              <div className="mb-5 flex items-center justify-between gap-4 border-b border-[rgba(148,184,255,0.16)] pb-4">
                <div className="flex items-center gap-3">
                  <CalendarDays aria-hidden="true" className="h-5 w-5 text-[var(--cyan-400)]" />
                  <h3 className="font-display text-xl font-semibold text-[var(--ink-dark-primary)]">Department Activities</h3>
                </div>
                <Link href="/activities" className="group inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--cyan-300)] transition-colors hover:text-white">
                  All Activities
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>

              <ul className="divide-y divide-[rgba(148,184,255,0.12)]">
                {activities.map((item) => (
                  <li key={item.date} className="py-5 first:pt-1 last:pb-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--cyan-300)]">{item.category}</span>
                      <time className="font-mono text-[10px] tracking-[0.08em] text-[var(--ink-dark-muted)]">{item.date}</time>
                    </div>
                    <p className="mt-2 font-display text-lg font-medium text-[var(--ink-dark-primary)]">{item.title}</p>
                    <p className="mt-1.5 text-[var(--text-body-sm)] leading-relaxed text-[var(--ink-dark-muted)]">{item.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-5" delay={0.1}>
            <div className="ds-glass-dark ds-corner-ticks flex h-full flex-col rounded-[var(--radius-md)] p-6 md:p-8">
              <div className="mb-5 flex items-center gap-3 border-b border-[rgba(148,184,255,0.16)] pb-4">
                <Landmark aria-hidden="true" className="h-5 w-5 text-[var(--electric-300)]" />
                <h3 className="font-display text-xl font-semibold text-[var(--ink-dark-primary)]">Academic Milestones</h3>
              </div>
              <div className="space-y-5">
                {milestones.map((item) => (
                  <div key={item.year} className="flex gap-4">
                    <span className="font-mono text-sm font-semibold text-[var(--cyan-300)]">{item.year}</span>
                    <div>
                      <p className="font-display text-base font-medium text-[var(--ink-dark-primary)]">{item.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--ink-dark-muted)]">{item.note}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-auto border-t border-[rgba(148,184,255,0.16)] pt-6">
                <p className="text-sm leading-relaxed text-[var(--ink-dark-secondary)]">
                  Student awards, faculty recognitions and research achievements will be featured when the corresponding official records are available.
                </p>
                <Link href="/achievements" className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--electric-300)] transition-colors hover:text-white">
                  Explore Achievements
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
