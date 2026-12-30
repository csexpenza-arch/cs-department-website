import Link from "next/link";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/config/site";

export function ContactCta() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-cta-heading"
      className="ds-surface-mist py-[var(--space-section-md)]"
    >
      <div className="ds-container">
        <Reveal>
          <div className="ds-bg-mesh-navy ds-grain ds-corner-ticks relative overflow-hidden rounded-[var(--radius-lg)] border border-[rgba(148,184,255,0.24)] px-7 py-12 text-[var(--ink-dark-primary)] md:px-14 md:py-16">
            <div
              aria-hidden="true"
              className="ds-bg-grid-dark pointer-events-none absolute inset-0 opacity-50"
            />

            <div className="ds-editorial-grid relative z-[1] items-center gap-y-10">
              <div className="col-span-12 lg:col-span-7">
                <p className="ds-type-label mb-4 text-[var(--cyan-300)]">
                  &sect; 06 &mdash; ENQUIRIES &amp; CORRESPONDENCE
                </p>
                <h2
                  id="contact-cta-heading"
                  className="ds-type-display text-[var(--ink-dark-primary)]"
                >
                  Connect with the{" "}
                  <span className="ds-type-serif-accent ds-gradient-text-signal font-normal">
                    Department
                  </span>
                </h2>
                <p className="mt-5 max-w-[34rem] text-[length:var(--text-lead)] leading-[var(--leading-body)] text-[var(--ink-dark-secondary)]">
                  Direct departmental correspondence details, office hours, and
                  official enquiry instructions will be published once verified.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2.5 rounded-[var(--radius-sm)] border border-[var(--cyan-400)] bg-[var(--cyan-400)] px-6 py-3 text-[var(--text-body-sm)] font-semibold text-[var(--navy-950)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--cyan-300)] hover:bg-[var(--cyan-300)]"
                  >
                    <span>Visit Contact Page</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5"
                    />
                  </Link>
                  <Link
                    href="/academics"
                    className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[rgba(148,184,255,0.28)] bg-[rgba(16,32,66,0.5)] px-6 py-3 text-[var(--text-body-sm)] font-medium text-[var(--ink-dark-primary)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--cyan-400)] hover:text-[var(--cyan-300)]"
                  >
                    <span>Academic Information</span>
                  </Link>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-5">
                <div className="ds-glass-dark rounded-[var(--radius-md)] p-6">
                  <p className="ds-type-label mb-5 text-[var(--electric-300)]">
                    CONTACT PLACEHOLDERS
                  </p>
                  <div className="space-y-4 text-[var(--text-body-sm)]">
                    <div className="flex items-start gap-3">
                      <MapPin
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--cyan-400)]"
                      />
                      <div>
                        <p className="font-medium text-[var(--ink-dark-primary)]">
                          {SITE_CONFIG.college}, {SITE_CONFIG.location}
                        </p>
                        <p className="text-[var(--ink-dark-muted)]">
                          {SITE_CONFIG.contactPlaceholders.address}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--cyan-400)]"
                      />
                      <div>
                        <p className="font-medium text-[var(--ink-dark-primary)]">
                          Official Email
                        </p>
                        <p className="text-[var(--ink-dark-muted)]">
                          {SITE_CONFIG.contactPlaceholders.email}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
