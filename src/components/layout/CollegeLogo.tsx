import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

interface CollegeLogoProps {
  tone?: "light" | "dark";
  showSubtitle?: boolean;
  onClick?: () => void;
}

/**
 * Reusable header/footer identity mark featuring the official
 * Department of Computer Science logo from St. John's College.
 */
export function CollegeLogo({
  tone = "dark",
  showSubtitle = true,
  onClick,
}: CollegeLogoProps) {
  const isDark = tone === "dark";

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${SITE_CONFIG.department}, ${SITE_CONFIG.college}, ${SITE_CONFIG.location} — Home`}
      className="group inline-flex shrink-0 items-center gap-3 rounded-[var(--radius-sm)] py-1 pr-2 transition-opacity duration-[var(--duration-fast)] hover:opacity-95"
    >
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] border p-0.5 transition-colors duration-[var(--duration-fast)] ${
          isDark
            ? "border-[rgba(34,211,238,0.45)] bg-white group-hover:border-[var(--cyan-400)]"
            : "border-[var(--color-border-default)] bg-white group-hover:border-[var(--electric-600)]"
        }`}
      >
        <Image
          src="/images/department/comp-sci-logo.png"
          alt="Official logo of the Department of Computer Science, St. John's College"
          width={36}
          height={36}
          className="h-full w-full object-contain"
          preload
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[0.9375rem] font-semibold tracking-[-0.02em] ${
            isDark ? "text-[var(--ink-dark-primary)]" : "text-[var(--ink-950)]"
          }`}
        >
          {SITE_CONFIG.shortDepartment}
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 font-mono text-[10px] uppercase tracking-[0.1em] ${
              isDark ? "text-[var(--ink-dark-muted)]" : "text-[var(--ink-500)]"
            }`}
          >
            {SITE_CONFIG.college} &middot; {SITE_CONFIG.location}
          </span>
        )}
      </span>
    </Link>
  );
}
