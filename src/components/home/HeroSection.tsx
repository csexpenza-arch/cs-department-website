import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, Layers } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/config/site";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="ds-surface-abyss ds-bg-mesh-navy ds-grain relative overflow-x-clip border-b border-[rgba(148,184,255,0.16)]"
    >
      {/* Drafting Grid Overlay */}
      <div
        aria-hidden="true"
        className="ds-bg-grid-dark pointer-events-none absolute inset-0 opacity-65"
      />

      {/* Architectural Orbital Geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[6%] h-[440px] w-[440px] rounded-full border border-[rgba(34,211,238,0.14)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-[12%] h-[280px] w-[280px] rounded-full border border-dashed border-[rgba(91,146,255,0.2)]"
      />

      <div className="ds-container relative z-[1] py-14 md:py-20 lg:py-24">
        {/* Top Metadata Telemetry Rail */}
        <Reveal immediate y={10}>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(148,184,255,0.16)] pb-5">
            <div className="inline-flex items-center gap-3">
              <span className="ds-pulse-dot h-2.5 w-2.5 rounded-full bg-[var(--cyan-400)]" />
              <span className="ds-type-label text-[var(--cyan-300)]">
                {SITE_CONFIG.college} &middot; {SITE_CONFIG.location}
              </span>
            </div>
            <span className="ds-type-label text-[var(--ink-dark-muted)]">
              OFFICIAL DEPARTMENTAL PORTAL
            </span>
          </div>
        </Reveal>

        {/* Asymmetric 12-Column Editorial Hero */}
        <div className="ds-editorial-grid items-center gap-y-12 pt-12 pb-10 md:pt-16 lg:pt-20">
          {/* Left: Monumental Typography & Actions */}
          <div className="col-span-12 lg:col-span-7">
            <Reveal immediate delay={0.06}>
              <p className="ds-type-label mb-5 text-[var(--electric-300)]">
                DEPARTMENT OF
              </p>
              <h1
                id="hero-heading"
                className="ds-type-masthead text-[var(--ink-dark-primary)]"
              >
                Computer{" "}
                <span className="ds-type-serif-accent ds-gradient-text-signal font-normal">
                  Science
                </span>
              </h1>
            </Reveal>

            <Reveal immediate delay={0.14}>
              <p className="mt-7 max-w-[38rem] text-[length:var(--text-lead)] leading-[var(--leading-body)] text-[var(--ink-dark-secondary)]">
                Official digital home for the {SITE_CONFIG.department},{" "}
                {SITE_CONFIG.college}, {SITE_CONFIG.location}.{" "}
                <span className="text-[var(--ink-dark-muted)]">
                  [Departmental tagline and verified introductory statement to
                  be inserted upon approval.]
                </span>
              </p>
            </Reveal>

            <Reveal immediate delay={0.22}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/academics"
                  className="group inline-flex items-center gap-2.5 rounded-[var(--radius-sm)] border border-[var(--electric-500)] bg-[var(--electric-600)] px-6 py-3 text-[var(--text-body-sm)] font-semibold text-white transition-colors duration-[var(--duration-fast)] hover:border-[var(--electric-400)] hover:bg-[var(--electric-500)]"
                >
                  <span>Explore Academics</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5"
                  />
                </Link>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[rgba(148,184,255,0.28)] bg-[rgba(16,32,66,0.5)] px-6 py-3 text-[var(--text-body-sm)] font-medium text-[var(--ink-dark-primary)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--cyan-400)] hover:text-[var(--cyan-300)]"
                >
                  <span>About the Department</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 text-[var(--cyan-400)] transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right: Layered Architectural Visual Plate Placeholder */}
          <div className="col-span-12 lg:col-span-5">
            <Reveal immediate delay={0.18} y={24}>
              <div className="ds-glass-dark ds-corner-ticks ds-animate-scan relative rounded-[var(--radius-md)] p-6 md:p-8">
                <div className="mb-5 flex items-center justify-between border-b border-[rgba(148,184,255,0.16)] pb-3">
                  <span className="ds-type-label text-[var(--cyan-400)]">
                    FEATURED MEDIA FRAME
                  </span>
                  <Compass
                    aria-hidden="true"
                    className="h-4 w-4 text-[var(--electric-300)]"
                  />
                </div>

                {/* Pure CSS Visual Placeholder Frame */}
                <div className="ds-bg-dots-dark flex aspect-[4/3] w-full flex-col items-center justify-center rounded-[var(--radius-sm)] border border-dashed border-[rgba(34,211,238,0.34)] bg-[rgba(3,7,18,0.68)] p-6 text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] border border-[rgba(91,146,255,0.35)] bg-[rgba(16,32,66,0.7)] text-[var(--cyan-300)]">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="ds-type-label text-[var(--ink-dark-primary)]">
                    Approved Campus / Lab Visual
                  </p>
                  <p className="mt-2 max-w-[18rem] text-[var(--text-caption)] text-[var(--ink-dark-muted)]">
                    Placeholder for official department photography or approved
                    hero artwork.
                  </p>
                </div>

                {/* Bottom Quick Index Strip */}
                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[rgba(148,184,255,0.14)] pt-4 font-mono text-[10px] uppercase tracking-[0.08em]">
                  <div>
                    <p className="text-[var(--ink-dark-muted)]">Campus</p>
                    <p className="mt-1 text-[var(--ink-dark-primary)]">
                      Palayamkottai
                    </p>
                  </div>
                  <div>
                    <p className="text-[var(--ink-dark-muted)]">Sections</p>
                    <p className="mt-1 text-[var(--cyan-300)]">08 Routes</p>
                  </div>
                  <div>
                    <p className="text-[var(--ink-dark-muted)]">Content</p>
                    <p className="mt-1 text-[var(--electric-300)]">Pending</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom Architectural Anchor Links */}
        <Reveal immediate delay={0.28}>
          <nav
            aria-label="Homepage sections"
            className="mt-4 flex flex-wrap gap-x-7 gap-y-2 border-t border-[rgba(148,184,255,0.14)] pt-5"
          >
            {[
              ["#about", "01 / About"],
              ["#programmes", "02 / Programmes"],
              ["#highlights", "03 / Highlights"],
              ["#faculty", "04 / Faculty"],
              ["#gallery", "05 / Gallery"],
              ["#contact", "06 / Contact"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="ds-type-label text-[var(--ink-dark-secondary)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--cyan-300)]"
              >
                {label}
              </a>
            ))}
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
