
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { faculty } from "@/content/faculty";

export function FacultyPreview() {
  const featuredFaculty = faculty
    .filter((member) => member.image)
    .slice(0, 3);

  return (
    <section
      id="faculty"
      aria-labelledby="faculty-heading"
      className="ds-surface-pure border-b border-[var(--color-border-subtle)] py-14 md:py-16"
    >
      <div className="ds-container">

        {/* Compact Section Heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 border-b border-[var(--color-border-subtle)] pb-6 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--electric-700)]">
              § 04 — Academic Leadership
            </p>

            <h2
              id="faculty-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[var(--ink-950)] md:text-5xl"
            >
              Meet Our{" "}
              <span className="font-editorial italic font-normal text-[var(--electric-700)]">
                Faculty
              </span>
            </h2>
          </div>

          <Link
            href="/faculty"
            className="inline-flex w-fit items-center gap-2 border-b border-[var(--color-border-default)] pb-2 font-mono text-xs font-medium uppercase tracking-wider text-[var(--ink-950)] transition-colors hover:border-[var(--electric-700)] hover:text-[var(--electric-700)]"
          >
            Full Faculty Directory
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {/* Compact Faculty Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {featuredFaculty.map((member, idx) => (
            <Reveal key={member.id} delay={idx * 0.06}>
              <Link
                href={`/faculty/${member.slug}`}
                className="group flex h-full items-center gap-4 rounded-xl border border-[var(--color-border-default)] bg-[var(--surface-porcelain)] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-border-accent)] hover:shadow-lg"
              >
                {/* Small Faculty Portrait */}
                <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-[var(--surface-mist)]">
                  <Image
                    src={member.image}
                    alt={`Portrait of ${member.name}`}
                    fill
                    sizes="96px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />

                  {member.isHod && (
                    <span className="absolute inset-x-1 bottom-1 rounded bg-[#071426]/90 px-1 py-1 text-center font-mono text-[8px] font-semibold uppercase tracking-wide text-cyan-200">
                      HOD
                    </span>
                  )}
                </div>

                {/* Faculty Information */}
                <div className="min-w-0 flex-1 py-1">
                  <p className="mb-2 font-mono text-[9px] uppercase tracking-widest text-[var(--electric-700)]">
                    {member.isHod ? "Department Head" : "Faculty Member"}
                  </p>

                  <h3 className="font-display text-sm font-semibold leading-snug text-[var(--ink-950)] transition-colors group-hover:text-[var(--electric-700)]">
                    {member.name}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-700)]">
                    {member.role}
                  </p>

                  <div className="mt-2 flex items-start gap-1.5">
                    <GraduationCap
                      size={14}
                      className="mt-0.5 shrink-0 text-[var(--electric-700)]"
                    />
                    <p className="text-[10px] leading-relaxed text-[var(--ink-500)]">
                      {member.qualification}
                    </p>
                  </div>

                  <span className="mt-3 inline-flex items-center gap-1 font-mono text-[9px] font-semibold uppercase tracking-wider text-[var(--electric-700)]">
                    View Profile
                    <ArrowUpRight
                      size={12}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
