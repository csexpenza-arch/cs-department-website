import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  description?: string;
  tone?: "light" | "dark";
  action?: {
    label: string;
    href: string;
  };
}

/**
 * Shared editorial section header combining tabular mono index markers,
 * Space Grotesk display headlines, and Instrument Serif italic contrast.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  titleAccent,
  description,
  tone = "light",
  action,
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div className="ds-editorial-grid mb-10 items-end gap-y-6 md:mb-14">
      <div className="col-span-12 lg:col-span-7">
        <p
          className={`ds-type-label ds-tabular mb-3 ${
            isDark ? "text-[var(--cyan-400)]" : "text-[var(--electric-700)]"
          }`}
        >
          &sect; {index} &mdash; {eyebrow}
        </p>
        <h2
          className={`ds-type-display ${
            isDark ? "text-[var(--ink-dark-primary)]" : "text-[var(--ink-950)]"
          }`}
        >
          {title}{" "}
          <span
            className={`ds-type-serif-accent font-normal ${
              isDark
                ? "ds-gradient-text-signal"
                : "text-[var(--electric-600)]"
            }`}
          >
            {titleAccent}
          </span>
        </h2>
      </div>

      <div className="col-span-12 flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:text-right">
        {description && (
          <p
            className={`max-w-[30rem] text-[var(--text-body)] leading-[var(--leading-body)] ${
              isDark ? "text-[var(--ink-dark-secondary)]" : "text-[var(--ink-700)]"
            }`}
          >
            {description}
          </p>
        )}
        {action && (
          <Link
            href={action.href}
            className={`group inline-flex items-center gap-2 rounded-[var(--radius-sm)] border px-4 py-2 font-mono text-[var(--text-micro)] uppercase tracking-[0.1em] transition-colors duration-[var(--duration-fast)] ${
              isDark
                ? "border-[rgba(34,211,238,0.38)] bg-[rgba(16,32,66,0.55)] text-[var(--cyan-300)] hover:border-[var(--cyan-400)] hover:bg-[rgba(34,211,238,0.14)] hover:text-white"
                : "border-[var(--color-border-strong)] bg-[var(--surface-pure)] text-[var(--ink-950)] hover:border-[var(--electric-600)] hover:text-[var(--electric-700)]"
            }`}
          >
            <span>{action.label}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        )}
      </div>
    </div>
  );
}
