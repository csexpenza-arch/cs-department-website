import { UserRound } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const facultySlots = [
  {
    slotId: "FAC-01",
    roleLabel: "Head of Department — Slot",
    note: "Verified name, qualifications, portrait & profile pending.",
  },
  {
    slotId: "FAC-02",
    roleLabel: "Faculty Profile — Slot",
    note: "Verified designation, areas of interest & photo pending.",
  },
  {
    slotId: "FAC-03",
    roleLabel: "Faculty Profile — Slot",
    note: "Verified designation, areas of interest & photo pending.",
  },
  {
    slotId: "FAC-04",
    roleLabel: "Faculty Profile — Slot",
    note: "Verified designation, areas of interest & photo pending.",
  },
];

export function FacultyPreview() {
  return (
    <section
      id="faculty"
      aria-labelledby="faculty-heading"
      className="ds-surface-pure border-b border-[var(--color-border-subtle)] py-[var(--space-section-md)]"
    >
      <div className="ds-container">
        <div id="faculty-heading" className="sr-only">
          Faculty Introduction
        </div>

        <SectionHeading
          index="04"
          eyebrow="ACADEMIC LEADERSHIP"
          title="Meet Our"
          titleAccent="Faculty"
          description="Directory preview prepared for verified faculty profiles. No names, designations, photographs, or credentials are invented."
          action={{ label: "Full Faculty Directory", href: "/faculty" }}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facultySlots.map((member, idx) => (
            <Reveal key={member.slotId} delay={idx * 0.06}>
              <article className="ds-hover-lift flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--surface-porcelain)]">
                {/* Portrait Placeholder Frame */}
                <div className="ds-bg-dots-light relative flex aspect-[4/3] items-center justify-center border-b border-[var(--color-border-subtle)] bg-[var(--surface-mist)]">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-[var(--electric-600)] bg-[var(--surface-pure)] text-[var(--electric-700)]">
                    <UserRound className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <span className="absolute top-3 left-3 rounded-[var(--radius-xs)] bg-[var(--navy-900)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--cyan-300)]">
                    {member.slotId}
                  </span>
                </div>

                {/* Metadata */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-[1.0625rem] font-semibold text-[var(--ink-950)]">
                      {member.roleLabel}
                    </h3>
                    <p className="mt-2 text-[var(--text-body-sm)] leading-[var(--leading-body)] text-[var(--ink-500)]">
                      {member.note}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-[var(--color-border-subtle)] pt-3 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--cyan-700)]">
                    Profile Pending Submission
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
