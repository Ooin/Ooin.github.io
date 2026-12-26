"use client";

import { useState, useEffect } from "react";
import { useLocale } from "@/context/LanguageContext";
import LanguagePicker from "./LanguagePicker";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLocale();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const solid = scrolled || mobileOpen;

  return (
    <nav
      aria-label={t.a11y.navigation}
      className={`sticky top-0 z-50 transition-[background-color,border-color] duration-200 border-b ${
        solid ? "bg-paper border-line" : "bg-mustard border-transparent"
      }`}
    >
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_14rem]">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#" className="display text-2xl tracking-tight">
          {t.data.about.name}
        </a>

        <div className="hidden items-center gap-7 md:flex lg:hidden">
          <ul className="flex items-center gap-6">
            {t.nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-semibold underline decoration-2 decoration-transparent underline-offset-[6px] transition-[text-decoration-color] duration-150 hover:decoration-current"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <LanguagePicker />
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? t.a11y.closeMenu : t.a11y.openMenu}
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-[4px] transition-transform duration-150 active:scale-95 md:hidden"
        >
          <i className={`fas ${mobileOpen ? "fa-xmark" : "fa-bars"} text-xl`} aria-hidden="true"></i>
        </button>
      </div>

      {/* Wide screens: the language picker heads the section timeline column */}
      <div className="hidden h-16 items-center border-l border-line bg-paper px-7 lg:flex">
        <LanguagePicker />
      </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="border-t border-line bg-paper md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
            {t.nav.map((link) => (
              <li key={link.href} className="border-b border-line last:border-b-0">
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="display block py-3 text-3xl"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mx-auto max-w-6xl px-5 pb-5 sm:px-8">
            <LanguagePicker />
          </div>
        </div>
      )}
    </nav>
  );
}
