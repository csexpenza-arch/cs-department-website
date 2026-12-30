import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/config/site";

interface PlaceholderSlot {
  readonly label: string;
  readonly note: string;
  readonly span: "wide" | "half" | "narrow";
}

interface RouteFrameProps {
  /** Route path matching an entry in NAV_ITEMS (e.g. "/about"). */
  route: string;
  /** Primary display word(s). */
  heading: string;
  /** Italic editorial serif accent word(s). */
  headingAccent: string;
  /** Honest structural summary — no invented college facts. */
  summary: string;
  /** Blueprint placeholder regions indicating future phase layout. */
  slots: readonly PlaceholderSlot[];
}

export function RouteFrame({
  route,
  heading,
  headingAccent,
  summary,
  slots,
}: RouteFrameProps) {
  const currentIndex = NAV_ITEMS.findIndex((item) => item.href === route);
  const currentItem = NAV_ITEMS[currentIndex] ?? NAV_ITEMS[0];
  const prevItem = currentIndex > 0 ? NAV_ITEMS[currentIndex - 1] : null;
  const nextItem =
    currentIndex >= 0 && currentIndex < NAV_ITEMS.length - 1
      ? NAV_ITEMS[currentIndex + 1]
      : null;

  return (
    <div className="flex flex-1 flex-col">
      {/* Dark Navy Architectural Route Masthead */}
      <section className="ds-surface-abyss ds-bg-mesh-navy ds-grain relative border-b border-[rgba(148,184,255,0.16)]">
        <div className="ds-bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />

        <div className="ds-container relative z-[1] py-14 md:py-24">
          {/* Breadcrumb & Route Index */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(148,184,255,0.14)] pb-5"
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

          {/* Asymmetric Heading Layout */}
          <div className="ds-editorial-grid items-end gap-y-6">
            <div className="col-span-12 lg:col-span-8">
              <p className="ds-type-label mb-4 text-[var(--cyan-400)]">
                {SITE_CONFIG.college} &middot; {SITE_CONFIG.location}
              </p>
              <h1 className="ds-type-masthead text-[var(--ink-dark-primary)]">
                {heading}{" "}
                <span className="ds-type-serif-accent ds-gradient-text-signal font-normal">
                  {headingAccent}
                </span>
              </h1>
            </div>
            <div className="col-span-12 lg:col-span-4 lg:pb-2">
              <p className="text-[length:var(--text-lead)] leading-[var(--leading-body)] text-[var(--ink-dark-secondary)]">
                {summary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Light Porcelain Structural Wireframe Slots */}
      <section className="ds-surface-paper flex-1 py-[var(--space-section-sm)]">
        <div className="ds-container">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <span className="ds-type-label text-[var(--electric-700)]">
              &sect; STRUCTURAL ROUTE SHELL &mdash; CONTENT PENDING
            </span>
            <span className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-border-default)] bg-[var(--surface-pure)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-500)]">
              No placeholder facts invented
            </span>
          </div>

          <div className="ds-rule-light mb-10" />

          <div className="ds-editorial-grid">
            {slots.map((slot) => {
              const spanClass =
                slot.span === "wide"
                  ? "col-span-12 lg:col-span-7"
                  : slot.span === "narrow"
                    ? "col-span-12 lg:col-span-5"
                    : "col-span-12 md:col-span-6";

              return (
                <div
                  key={slot.label}
                  className={`${spanClass} ds-corner-ticks ds-corner-ticks-dark flex min-h-[12rem] flex-col justify-between rounded-[var(--radius-md)] border border-dashed border-[var(--surface-slate)] bg-[var(--surface-pure)] p-6 md:p-8`}
                >
                  <span className="ds-type-label text-[var(--cyan-700)]">
                    {slot.label}
                  </span>
                  <div className="mt-6">
                    <p className="font-display text-lg font-medium text-[var(--ink-800)]">
                      Section slot reserved
                    </p>
                    <p className="mt-1.5 text-[var(--text-body-sm)] text-[var(--ink-500)]">
                      {slot.note}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Route Traversal Footer Strip */}
      <nav
        aria-label="Adjacent pages"
        className="ds-surface-mist border-t border-[var(--color-border-subtle)]"
      >
        <div className="ds-container flex flex-wrap items-center justify-between gap-4 py-6">
          <div>
            {prevItem ? (
              <Link
                href={prevItem.href}
                className="group inline-flex items-center gap-2.5 text-[var(--text-body-sm)] font-medium text-[var(--ink-800)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--electric-700)]"
              >
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>
                  <span className="mr-2 font-mono text-[10px] text-[var(--ink-500)]">
                    {prevItem.index}
                  </span>
                  {prevItem.label}
                </span>
              </Link>
            ) : (
              <span className="ds-type-label text-[var(--ink-500)]">
                START OF INDEX
              </span>
            )}
          </div>

          <div>
            {nextItem ? (
              <Link
                href={nextItem.href}
                className="group inline-flex items-center gap-2.5 text-[var(--text-body-sm)] font-medium text-[var(--ink-800)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--electric-700)]"
              >
                <span>
                  <span className="mr-2 font-mono text-[10px] text-[var(--ink-500)]">
                    {nextItem.index}
                  </span>
                  {nextItem.label}
                </span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ) : (
              <Link
                href="/"
                className="group inline-flex items-center gap-2.5 text-[var(--text-body-sm)] font-medium text-[var(--ink-800)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--electric-700)]"
              >
                <span>Return to Home</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
}
