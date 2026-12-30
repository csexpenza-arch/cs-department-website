"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu } from "lucide-react";
import { CONTACT_NAV_ITEM, HEADER_PRIMARY_LINKS } from "@/config/site";
import { CollegeLogo } from "./CollegeLogo";
import { MobileNav } from "./MobileNav";

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const prefersReducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  const isContactActive = pathname === CONTACT_NAV_ITEM.href;

  return (
    <>
      <header
        data-theme="dark"
        className="sticky top-0 z-[var(--z-sticky)] w-full border-b border-[rgba(148,184,255,0.16)] bg-[rgba(3,7,18,0.88)] text-[var(--ink-dark-primary)] backdrop-blur-xl"
      >
        {/* Top subtle signal hairline */}
        <div className="ds-rule-signal opacity-60" aria-hidden="true" />

        <div className="ds-container flex h-[4.5rem] items-center justify-between gap-4">
          <CollegeLogo tone="dark" />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {HEADER_PRIMARY_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-[var(--radius-sm)] px-3 py-2 text-[0.875rem] font-medium whitespace-nowrap transition-colors duration-[var(--duration-fast)] ${
                    isActive
                      ? "text-[var(--cyan-300)]"
                      : "text-[var(--ink-dark-secondary)] hover:text-[var(--ink-dark-primary)]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="header-active-indicator"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.01 }
                          : {
                              type: "spring",
                              stiffness: 420,
                              damping: 36,
                            }
                      }
                      aria-hidden="true"
                      className="absolute right-3 bottom-0.5 left-3 h-[2px] rounded-full bg-[var(--cyan-400)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action / Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href={CONTACT_NAV_ITEM.href}
              aria-current={isContactActive ? "page" : undefined}
              className={`hidden items-center gap-1.5 rounded-[var(--radius-sm)] border px-4 py-2 text-[0.875rem] font-medium whitespace-nowrap transition-colors duration-[var(--duration-fast)] lg:inline-flex ${
                isContactActive
                  ? "border-[var(--cyan-400)] bg-[rgba(34,211,238,0.14)] text-[var(--cyan-300)]"
                  : "border-[var(--electric-500)] bg-[var(--electric-600)] text-white hover:border-[var(--electric-400)] hover:bg-[var(--electric-500)]"
              }`}
            >
              <span>{CONTACT_NAV_ITEM.label}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[rgba(148,184,255,0.22)] bg-[rgba(16,32,66,0.65)] text-[var(--ink-dark-primary)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--cyan-400)] hover:text-[var(--cyan-300)] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        isOpen={menuOpen}
        activePath={pathname}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
