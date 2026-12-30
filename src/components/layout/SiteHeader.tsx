
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  Sun,
  Moon,
} from "lucide-react";

import {
  CONTACT_NAV_ITEM,
  HEADER_PRIMARY_LINKS,
} from "@/config/site";

import { useTheme } from "@/components/theme/ThemeProvider";
import { CollegeLogo } from "./CollegeLogo";
import { MobileNav } from "./MobileNav";

export function SiteHeader() {
  const { theme, toggleTheme } = useTheme();

  const pathname = usePathname() ?? "/";
  const prefersReducedMotion = useReducedMotion();

  const [menuOpen, setMenuOpen] = useState(false);

  const isContactActive = pathname === CONTACT_NAV_ITEM.href;

  return (
    <>
      <header
        data-theme={theme}
        className={`sticky top-0 z-[var(--z-sticky)] w-full border-b backdrop-blur-xl transition-colors duration-300 ${theme === "dark"
          ? "border-[rgba(148,184,255,0.16)] bg-[rgba(3,7,18,0.92)] text-[var(--ink-dark-primary)]"
          : "border-slate-200 bg-white/95 text-slate-900"
          }`}
      >
        {/* Top subtle signal hairline */}
        <div
          className="ds-rule-signal opacity-60"
          aria-hidden="true"
        />

        <div className="ds-container flex h-[4.5rem] items-center justify-between gap-4">

          {/* College Logo */}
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
                  className={`relative rounded-[var(--radius-sm)] px-3 py-2 text-[0.875rem] font-medium whitespace-nowrap transition-colors duration-300 ${theme === "dark"
                    ? isActive
                      ? "text-[var(--cyan-300)]"
                      : "text-[var(--ink-dark-secondary)] hover:text-white"
                    : isActive
                      ? "text-blue-700"
                      : "text-slate-600 hover:text-blue-700"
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
                      className={`absolute right-3 bottom-0.5 left-3 h-[2px] rounded-full ${theme === "dark"
                        ? "bg-[var(--cyan-400)]"
                        : "bg-blue-600"
                        }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">

            {/* Contact Button */}
            <Link
              href={CONTACT_NAV_ITEM.href}
              aria-current={isContactActive ? "page" : undefined}
              className={`hidden items-center gap-1.5 rounded-[var(--radius-sm)] border px-4 py-2 text-[0.875rem] font-medium whitespace-nowrap transition-colors duration-300 lg:inline-flex ${theme === "dark"
                ? isContactActive
                  ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                  : "border-blue-500 bg-blue-600 text-white hover:border-blue-400 hover:bg-blue-500"
                : isContactActive
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-blue-600 bg-blue-600 text-white hover:bg-blue-700"
                }`}
            >
              <span>{CONTACT_NAV_ITEM.label}</span>
              <ArrowUpRight
                className="h-4 w-4"
                aria-hidden="true"
              />
            </Link>

            {/* Dark / Light Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={
                theme === "dark"
                  ? "Switch to Light Mode"
                  : "Switch to Dark Mode"
              }
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 ${theme === "dark"
                ? "border-white/20 bg-white/5 text-cyan-300 hover:bg-white/10"
                : "border-slate-200 bg-slate-100 text-blue-700 hover:bg-blue-100"
                }`}
            >
              {theme === "dark" ? (
                <Sun size={19} aria-hidden="true" />
              ) : (
                <Moon size={19} aria-hidden="true" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors duration-300 lg:hidden ${theme === "dark"
                ? "border-white/20 bg-white/5 text-white hover:border-cyan-400 hover:text-cyan-300"
                : "border-slate-200 bg-slate-100 text-slate-800 hover:border-blue-500 hover:text-blue-700"
                }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <MobileNav
        isOpen={menuOpen}
        activePath={pathname}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
