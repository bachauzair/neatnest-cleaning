"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { NAV_LINKS } from "../lib/data";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 bg-white transition-shadow duration-200 ${
        isScrolled ? "header-shadow" : ""
      }`}
    >
      <div className="container-narrow flex items-center justify-between h-16">
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-teal-700 ${
                pathname === link.href ? "text-teal-700" : "text-ink-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/ai-estimator"
            className={`text-sm font-bold transition-colors ${
              pathname === "/ai-estimator" ? "text-teal-700" : "text-mint-500 hover:text-teal-600"
            } flex items-center gap-1`}
          >
            AI Estimator ✨
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/quote" className="btn btn-primary btn-sm">
            Get a Quote
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-ink-600 hover:text-teal-700"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isMobileMenuOpen ? (
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <path
                d="M4 6H20M4 12H20M4 18H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-warm-200 bg-white absolute w-full left-0 header-shadow">
          <nav className="container-narrow py-4 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-base font-medium py-2 px-2 rounded-md ${
                  pathname === link.href
                    ? "bg-teal-50 text-teal-700"
                    : "text-ink-800 hover:bg-warm-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 pb-2">
              <Link href="/quote" className="btn btn-primary w-full justify-center">
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
