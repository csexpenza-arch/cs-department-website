import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { NAV_ITEMS, SITE_CONFIG } from "@/config/site";

interface BannerAnchor {
  readonly label: string;
  readonly href: string;
}

interface PageBannerProps {
  /** Route path matching NAV_ITEMS (e.g. "/about"). */
  route: string;
  eyebrow: string;
  heading: string;
  headingAccent: string;
  summary: string;
  anchors?: readonly BannerAnchor[];
}

/**
 * Shared deep-navy editorial masthead banner for all inner pages.
 */
export function PageBanner({
  route,
  eyebrow,
  heading,
  headingAccent,
  summary,
  anchors,
}: PageBannerProps) {
  const currentIndex = NAV_ITEMS.findIndex((item) => item.href === route);
  const currentItem = NAV_ITEMS[currentIndex] ?? NAV_ITEMS[0];

  return (
    <section className="ds-surface-abyss ds-bg-mesh-navy ds-grain relative overflow-x-clip border-b border-[rgba(148,184,255,0.16)]">
      <div
        aria-hidden="true"
        className="ds-bg-grid-dark pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] h-[360px] w-[360px] rounded-full border border-[rgba(34,211,238,0.13)]"
      />

      <div className="ds-container relative z-[1] py-12 md:py-20">
        {/* Breadcrumb & Index Strip */}
        <Reveal immediate y={8}>
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(148,184,255,0.16)] pb-5"
          >
            <ol className="ds-type-label flex items-center gap-2 text-[var(--ink-dark-muted)]">
              <li>
                <Link
                  href="/"
                  className="transition-colors duration-[var(--duration-fast)] hover:text-[var(--cyan-300)]"
                >
                  {SITE_CONFIG.shortDepartment}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[var(--cyan-300)]">
                {currentItem.label}
              </li>
            </ol>

            <span className="ds-type-label ds-tabular text-[var(--electric-300)]">
              ROUTE {currentItem.index} /{" "}
              {String(NAV_ITEMS.length).padStart(2, "0")}
            </span>
          </nav>
        </Reveal>

        {/* Asymmetric Heading */}
        <div className="ds-editorial-grid items-end gap-y-6">
          <div className="col-span-12 lg:col-span-8">
            <Reveal immediate delay={0.05}>
              <p className="ds-type-label mb-4 text-[var(--cyan-400)]">
                {eyebrow}
              </p>
              <h1 className="ds-type-masthead text-[var(--ink-dark-primary)]">
                {heading}{" "}
                <span className="ds-type-serif-accent ds-gradient-text-signal font-normal">
                  {headingAccent}
                </span>
              </h1>
            </Reveal>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:pb-2">
            <Reveal immediate delay={0.12}>
              <p className="text-[length:var(--text-lead)] leading-[var(--leading-body)] text-[var(--ink-dark-secondary)]">
                {summary}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Optional In-Page Section Anchors */}
        {anchors && anchors.length > 0 && (
          <Reveal immediate delay={0.2}>
            <nav
              aria-label={`${currentItem.label} sections`}
              className="mt-10 flex flex-wrap gap-x-7 gap-y-2 border-t border-[rgba(148,184,255,0.14)] pt-5"
            >
              {anchors.map((anchor) => (
                <a
                  key={anchor.href}
                  href={anchor.href}
                  className="ds-type-label text-[var(--ink-dark-secondary)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--cyan-300)]"
                >
                  {anchor.label}
                </a>
              ))}
            </nav>
          </Reveal>
        )}
      </div>
    </section>
  );
}
