import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/config/site";
import { CollegeLogo } from "./CollegeLogo";

const academicNav = NAV_ITEMS.slice(0, 4);
const communityNav = NAV_ITEMS.slice(4);

export function SiteFooter() {
  return (
    <footer className="ds-surface-abyss ds-bg-grid-dark relative border-t border-[rgba(148,184,255,0.16)]">
      <div className="ds-rule-signal opacity-50" aria-hidden="true" />

      <div className="ds-container py-14 md:py-20">
        <div className="ds-editorial-grid gap-y-12">
          {/* Column 1: Departmental Identity */}
          <div className="col-span-12 lg:col-span-5">
            <CollegeLogo tone="dark" />
            <p className="mt-5 max-w-[26rem] text-[var(--text-body-sm)] leading-[var(--leading-body)] text-[var(--ink-dark-secondary)]">
              Official website architecture for the {SITE_CONFIG.department} at{" "}
              {SITE_CONFIG.college}, {SITE_CONFIG.location}. Departmental
              profiles, academic programmes, and verified institutional copy
              will be added in upcoming phases.
            </p>
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-[var(--radius-pill)] border border-[rgba(34,211,238,0.28)] bg-[rgba(16,32,66,0.55)] px-3.5 py-1.5">
              <span className="ds-pulse-dot h-2 w-2 rounded-full bg-[var(--cyan-400)]" />
              <span className="ds-type-label text-[var(--cyan-300)]">
                PHASE 03 ARCHITECTURE
              </span>
            </div>
          </div>

          {/* Column 2: Primary Sections */}
          <div className="col-span-6 sm:col-span-4 lg:col-span-2">
            <h2 className="ds-type-label mb-4 text-[var(--electric-300)]">
              SECTIONS
            </h2>
            <ul className="space-y-2.5">
              {academicNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[var(--text-body-sm)] text-[var(--ink-dark-secondary)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--cyan-300)]"
                  >
                    <span className="font-mono text-[10px] text-[var(--ink-dark-muted)]">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Department Life & Reach */}
          <div className="col-span-6 sm:col-span-4 lg:col-span-2">
            <h2 className="ds-type-label mb-4 text-[var(--electric-300)]">
              EXPLORE
            </h2>
            <ul className="space-y-2.5">
              {communityNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[var(--text-body-sm)] text-[var(--ink-dark-secondary)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--cyan-300)]"
                  >
                    <span className="font-mono text-[10px] text-[var(--ink-dark-muted)]">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Honest Contact Placeholders */}
          <div className="col-span-12 sm:col-span-4 lg:col-span-3">
            <h2 className="ds-type-label mb-4 text-[var(--cyan-400)]">
              CONTACT DETAILS
            </h2>
            <dl className="space-y-3 text-[var(--text-body-sm)] text-[var(--ink-dark-muted)]">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-dark-secondary)]">
                  Address
                </dt>
                <dd className="mt-0.5">
                  {SITE_CONFIG.contactPlaceholders.address}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-dark-secondary)]">
                  Email
                </dt>
                <dd className="mt-0.5">
                  {SITE_CONFIG.contactPlaceholders.email}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-dark-secondary)]">
                  Phone
                </dt>
                <dd className="mt-0.5">
                  {SITE_CONFIG.contactPlaceholders.phone}
                </dd>
              </div>
            </dl>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-1.5 font-mono text-[var(--text-micro)] uppercase tracking-[0.1em] text-[var(--cyan-300)] transition-colors duration-[var(--duration-fast)] hover:text-white"
            >
              <span>Go to Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Bottom Legal / Attribution Hairline */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(148,184,255,0.14)] pt-6">
          <p className="text-[var(--text-caption)] text-[var(--ink-dark-muted)]">
            &copy; {SITE_CONFIG.department}, {SITE_CONFIG.college},{" "}
            {SITE_CONFIG.location}. All content pending official submission.
          </p>
          <p className="ds-type-label text-[var(--ink-dark-muted)]">
            LOGO &amp; CONTACT PLACEHOLDERS ACTIVE
          </p>
        </div>
      </div>
    </footer>
  );
}
