"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/config/site";
import { CollegeLogo } from "./CollegeLogo";

interface MobileNavProps {
  isOpen: boolean;
  activePath: string;
  onClose: () => void;
}

export function MobileNav({ isOpen, activePath, onClose }: MobileNavProps) {
  const prefersReducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const panelTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-[var(--z-modal)] lg:hidden"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.22 }}
            onClick={onClose}
            aria-hidden="true"
            className="absolute inset-0 bg-[rgba(3,7,18,0.78)] backdrop-blur-sm"
          />

          {/* Slide-over Monolith Navy Drawer */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={panelTransition}
            className="ds-surface-abyss ds-bg-grid-dark absolute top-0 right-0 flex h-full w-full max-w-[26rem] flex-col border-l border-[rgba(148,184,255,0.2)] shadow-[var(--elevation-depth-dark)]"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[rgba(148,184,255,0.16)] px-5 py-4">
              <CollegeLogo tone="dark" showSubtitle={false} onClick={onClose} />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[rgba(148,184,255,0.22)] bg-[rgba(16,32,66,0.65)] text-[var(--ink-dark-primary)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--cyan-400)] hover:text-[var(--cyan-300)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Route Links */}
            <nav
              aria-label="Mobile primary navigation"
              className="flex-1 overflow-y-auto px-5 py-6"
            >
              <p className="ds-type-label mb-4 text-[var(--cyan-400)]">
                SITE INDEX &mdash; {NAV_ITEMS.length} ROUTES
              </p>
              <ul className="divide-y divide-[rgba(148,184,255,0.12)] border-y border-[rgba(148,184,255,0.12)]">
                {NAV_ITEMS.map((item) => {
                  const isActive = activePath === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={isActive ? "page" : undefined}
                        className={`group flex items-center justify-between gap-4 py-4 transition-colors duration-[var(--duration-fast)] ${
                          isActive
                            ? "text-[var(--cyan-300)]"
                            : "text-[var(--ink-dark-primary)] hover:text-[var(--cyan-300)]"
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`font-mono text-[var(--text-micro)] tabular-nums ${
                              isActive
                                ? "text-[var(--cyan-400)]"
                                : "text-[var(--ink-dark-muted)]"
                            }`}
                          >
                            {item.index}
                          </span>
                          <div>
                            <span className="block font-display text-[1.1875rem] font-medium tracking-[-0.015em]">
                              {item.label}
                            </span>
                            <span className="mt-0.5 block text-[var(--text-caption)] text-[var(--ink-dark-muted)]">
                              {item.subtitle}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight
                          aria-hidden="true"
                          className={`h-4 w-4 shrink-0 transition-transform duration-[var(--duration-fast)] ${
                            isActive
                              ? "text-[var(--cyan-400)]"
                              : "text-[var(--ink-dark-muted)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--cyan-300)]"
                          }`}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Drawer Footer */}
            <div className="border-t border-[rgba(148,184,255,0.14)] bg-[rgba(7,16,34,0.92)] px-5 py-4">
              <p className="ds-type-label text-[var(--ink-dark-muted)]">
                {SITE_CONFIG.college}, {SITE_CONFIG.location}
              </p>
              <p className="mt-1 text-[var(--text-caption)] text-[var(--ink-dark-secondary)]">
                {SITE_CONFIG.contactPlaceholders.email}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
