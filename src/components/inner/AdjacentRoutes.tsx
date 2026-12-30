import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { NAV_ITEMS } from "@/config/site";

interface AdjacentRoutesProps {
  /** Route path matching NAV_ITEMS (e.g. "/about"). */
  route: string;
}

/**
 * Sequential Previous / Next traversal bar connecting all 8 website routes.
 */
export function AdjacentRoutes({ route }: AdjacentRoutesProps) {
  const currentIndex = NAV_ITEMS.findIndex((item) => item.href === route);
  const prevItem = currentIndex > 0 ? NAV_ITEMS[currentIndex - 1] : null;
  const nextItem =
    currentIndex >= 0 && currentIndex < NAV_ITEMS.length - 1
      ? NAV_ITEMS[currentIndex + 1]
      : null;

  return (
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
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:-translate-x-0.5"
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
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5"
              />
            </Link>
          ) : (
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5 text-[var(--text-body-sm)] font-medium text-[var(--ink-800)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--electric-700)]"
            >
              <span>Return to Home</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5"
              />
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
