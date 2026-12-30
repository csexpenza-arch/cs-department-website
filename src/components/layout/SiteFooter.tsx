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
          <div className="col-span-12 lg:col-span-5">
            <CollegeLogo tone="dark" />
            <p className="mt-5 max-w-[26rem] text-[var(--text-body-sm)] leading-[var(--leading-body)] text-[var(--ink-dark-secondary)]">
              The Department of Computer Science at {SITE_CONFIG.college}, {SITE_CONFIG.location}, offers undergraduate and postgraduate study in Computer Science. Explore departmental information, academic programmes, faculty and activities.
            </p>
          </div>

          <div className="col-span-6 sm:col-span-4 lg:col-span-2">
            <h2 className="ds-type-label mb-4 text-[var(--electric-300)]">SECTIONS</h2>
            <ul className="space-y-2.5">
              {academicNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="group inline-flex items-center gap-2 text-[var(--text-body-sm)] text-[var(--ink-dark-secondary)] transition-colors hover:text-[var(--cyan-300)]">
                    <span className="font-mono text-[10px] text-[var(--ink-dark-muted)]">{item.index}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 sm:col-span-4 lg:col-span-2">
            <h2 className="ds-type-label mb-4 text-[var(--electric-300)]">EXPLORE</h2>
            <ul className="space-y-2.5">
              {communityNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="group inline-flex items-center gap-2 text-[var(--text-body-sm)] text-[var(--ink-dark-secondary)] transition-colors hover:text-[var(--cyan-300)]">
                    <span className="font-mono text-[10px] text-[var(--ink-dark-muted)]">{item.index}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 sm:col-span-4 lg:col-span-3">
            <h2 className="ds-type-label mb-4 text-[var(--cyan-400)]">COLLEGE CONTACT</h2>
            <dl className="space-y-3 text-[var(--text-body-sm)] text-[var(--ink-dark-muted)]">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-dark-secondary)]">Address</dt>
                <dd className="mt-0.5">{SITE_CONFIG.contactPlaceholders.address}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-dark-secondary)]">Email</dt>
                <dd className="mt-0.5">
                  <a href={`mailto:${SITE_CONFIG.contactPlaceholders.email.split(" ")[0]}`} className="transition-colors hover:text-[var(--cyan-300)]">{SITE_CONFIG.contactPlaceholders.email}</a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-dark-secondary)]">Phone</dt>
                <dd className="mt-0.5">
                  <a href={`tel:${SITE_CONFIG.contactPlaceholders.phone.split(" ")[0]}`} className="transition-colors hover:text-[var(--cyan-300)]">{SITE_CONFIG.contactPlaceholders.phone}</a>
                </dd>
              </div>
            </dl>
            <Link href="/contact" className="mt-5 inline-flex items-center gap-1.5 font-mono text-[var(--text-micro)] uppercase tracking-[0.1em] text-[var(--cyan-300)] transition-colors hover:text-white">
              <span>Go to Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-[var(--ink-dark-muted)]">Contact details shown are college-wide.</p>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(148,184,255,0.14)] pt-6">
          <p className="text-[var(--text-caption)] text-[var(--ink-dark-muted)]">
            © {SITE_CONFIG.department}, {SITE_CONFIG.college}, {SITE_CONFIG.location}.
          </p>
          <p className="ds-type-label text-[var(--ink-dark-muted)]">LEARN · INNOVATE · EXCEL</p>
        </div>
      </div>
    </footer>
  );
}
