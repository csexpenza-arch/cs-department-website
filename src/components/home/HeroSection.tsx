import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/config/site";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="ds-surface-abyss ds-bg-mesh-navy ds-grain relative overflow-hidden border-b border-[rgba(148,184,255,0.16)]"
    >
      <div aria-hidden="true" className="ds-bg-grid-dark pointer-events-none absolute inset-0 opacity-65" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-28 right-[6%] h-[440px] w-[440px] rounded-full border border-[rgba(34,211,238,0.14)]" />
      <div aria-hidden="true" className="pointer-events-none absolute top-20 right-[12%] h-[280px] w-[280px] rounded-full border border-dashed border-[rgba(91,146,255,0.2)]" />

      <div className="ds-container relative z-[1] py-14 md:py-20 lg:py-24">
        <Reveal immediate y={10}>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(148,184,255,0.16)] pb-5">
            <div className="inline-flex items-center gap-3">
              <span className="ds-pulse-dot h-2.5 w-2.5 rounded-full bg-[var(--cyan-400)]" />
              <span className="ds-type-label text-[var(--cyan-300)]">
                {SITE_CONFIG.college} · {SITE_CONFIG.location}
              </span>
            </div>
            <span className="ds-type-label text-[var(--ink-dark-muted)]">
              OFFICIAL DEPARTMENTAL PORTAL
            </span>
          </div>
        </Reveal>

        <div className="ds-editorial-grid items-center gap-y-12 pt-12 pb-10 md:pt-16 lg:pt-20">
          <div className="col-span-12 lg:col-span-7">
            <Reveal immediate delay={0.06}>
              <p className="ds-type-label mb-5 text-[var(--electric-300)]">DEPARTMENT OF</p>
              <h1 id="hero-heading" className="ds-type-masthead text-[var(--ink-dark-primary)]">
                Computer{" "}
                <span className="ds-type-serif-accent ds-gradient-text-signal font-normal">Science</span>
              </h1>
            </Reveal>

            <Reveal immediate delay={0.14}>
              <p className="mt-7 max-w-[40rem] text-[length:var(--text-lead)] leading-[var(--leading-body)] text-[var(--ink-dark-secondary)]">
                Empowering young minds through knowledge, technology, innovation and excellence.
              </p>
              <p className="mt-4 max-w-[38rem] text-[var(--text-body-sm)] leading-relaxed text-[var(--ink-dark-muted)]">
                Explore the academic programmes, faculty, activities and learning opportunities offered by the Department of Computer Science at {SITE_CONFIG.college}, {SITE_CONFIG.location}.
              </p>
            </Reveal>

            <Reveal immediate delay={0.22}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link href="/academics" className="group inline-flex items-center gap-2.5 rounded-[var(--radius-sm)] border border-[var(--electric-500)] bg-[var(--electric-600)] px-6 py-3 text-[var(--text-body-sm)] font-semibold text-white transition-colors duration-[var(--duration-fast)] hover:border-[var(--electric-400)] hover:bg-[var(--electric-500)]">
                  <span>Explore Academics</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link href="/about" className="group inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[rgba(148,184,255,0.28)] bg-[rgba(16,32,66,0.5)] px-6 py-3 text-[var(--text-body-sm)] font-medium text-[var(--ink-dark-primary)] transition-colors hover:border-[var(--cyan-400)] hover:text-[var(--cyan-300)]">
                  <span>About the Department</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[var(--cyan-400)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <Reveal immediate delay={0.18} y={24}>
              <div className="ds-glass-dark ds-corner-ticks relative rounded-[var(--radius-md)] p-6 md:p-8">
                <div className="mb-6 flex items-center justify-between border-b border-[rgba(148,184,255,0.16)] pb-4">
                  <span className="ds-type-label text-[var(--cyan-400)]">ACADEMIC PATHWAY</span>
                  <BookOpen aria-hidden="true" className="h-4 w-4 text-[var(--electric-300)]" />
                </div>
                <div className="space-y-4">
                  <div className="rounded-[var(--radius-sm)] border border-[rgba(34,211,238,0.25)] bg-[rgba(16,32,66,0.62)] p-5">
                    <div className="flex items-center gap-3">
                      <GraduationCap className="h-5 w-5 text-[var(--cyan-300)]" aria-hidden="true" />
                      <span className="ds-type-label text-[var(--cyan-300)]">UNDERGRADUATE</span>
                    </div>
                    <p className="mt-3 font-display text-xl font-semibold text-[var(--ink-dark-primary)]">B.Sc. Computer Science</p>
                    <p className="mt-1 text-sm text-[var(--ink-dark-muted)]">Established in 1991</p>
                  </div>
                  <div className="rounded-[var(--radius-sm)] border border-[rgba(148,184,255,0.18)] bg-[rgba(3,7,18,0.38)] p-5">
                    <div className="flex items-center gap-3">
                      <GraduationCap className="h-5 w-5 text-[var(--electric-300)]" aria-hidden="true" />
                      <span className="ds-type-label text-[var(--electric-300)]">POSTGRADUATE</span>
                    </div>
                    <p className="mt-3 font-display text-xl font-semibold text-[var(--ink-dark-primary)]">M.Sc. Computer Science</p>
                    <p className="mt-1 text-sm text-[var(--ink-dark-muted)]">Established in 2018</p>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[rgba(148,184,255,0.14)] pt-4 font-mono text-[10px] uppercase tracking-[0.08em]">
                  <div>
                    <p className="text-[var(--ink-dark-muted)]">Affiliation</p>
                    <p className="mt-1 leading-relaxed text-[var(--ink-dark-primary)]">Manonmaniam Sundaranar University</p>
                  </div>
                  <div>
                    <p className="text-[var(--ink-dark-muted)]">Campus</p>
                    <p className="mt-1 text-[var(--cyan-300)]">Palayamkottai</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal immediate delay={0.28}>
          <nav aria-label="Homepage sections" className="mt-4 flex flex-wrap gap-x-7 gap-y-2 border-t border-[rgba(148,184,255,0.14)] pt-5">
            {[
              ["#about", "01 / About"],
              ["#programmes", "02 / Programmes"],
              ["#highlights", "03 / Activities"],
              ["#faculty", "04 / Faculty"],
              ["#gallery", "05 / Gallery"],
              ["#contact", "06 / Contact"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="ds-type-label text-[var(--ink-dark-secondary)] transition-colors hover:text-[var(--cyan-300)]">{label}</a>
            ))}
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
