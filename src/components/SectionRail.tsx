"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale } from "@/context/LanguageContext";
import LanguagePicker from "./LanguagePicker";

/**
 * Desktop-only right column: language picker on top, then a vertical
 * timeline of the page. The first stop is the intro (the name), so the same
 * control takes you back to the start. The stop for the section crossing
 * the upper middle of the viewport is marked and the ink line grows down to
 * it. Clicks go through SmoothScroll (eased scroll).
 */
export default function SectionRail() {
  const { t } = useLocale();

  const links = useMemo(
    () => [{ href: "#top", label: t.data.about.name, intro: true }, ...t.nav.map((l) => ({ ...l, intro: false }))],
    [t]
  );
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);

    const update = () => {
      const mid = window.innerHeight * 0.45;
      let current = 0;
      els.forEach((el) => {
        if (el.getBoundingClientRect().top <= mid) current = ids.indexOf(el.id);
      });
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [links]);

  const progress = links.length > 1 ? active / (links.length - 1) : 0;

  return (
    <aside className="hidden border-l border-line bg-paper lg:block">
      <div className="sticky top-0 flex h-svh flex-col px-7">
        <div className="flex h-16 shrink-0 items-center">
          <LanguagePicker />
        </div>

        <nav aria-label={t.a11y.navigation} className="flex flex-1 flex-col justify-center pb-16">
          <div className="relative">
            {/* track and progress, from the first marker to the last */}
            <span aria-hidden="true" className="absolute bottom-6 left-[6px] top-6 w-0.5 bg-line" />
            <span
              aria-hidden="true"
              className="absolute left-[6px] top-6 w-0.5 origin-top bg-ink transition-transform duration-300 ease-[cubic-bezier(0.77,0,0.175,1)]"
              style={{ bottom: "1.5rem", transform: `scaleY(${progress})` }}
            />

            <ol className="relative">
              {links.map((link, index) => {
                const isActive = index === active;
                const isPast = index < active;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={isActive ? "location" : undefined}
                      className="group flex h-12 items-center gap-4"
                    >
                      <span
                        aria-hidden="true"
                        className={`relative z-10 h-3.5 w-3.5 shrink-0 rounded-[3px] border-2 border-ink transition-[background-color,transform] duration-200 ${
                          isActive ? "scale-110 bg-mustard" : isPast ? "bg-ink" : "bg-paper group-hover:bg-mustard-soft"
                        }`}
                      />
                      <span
                        className={`whitespace-nowrap transition-colors duration-200 ${
                          link.intro
                            ? "display text-2xl text-ink"
                            : isActive
                              ? "display text-2xl text-ink"
                              : "font-semibold text-ink-soft group-hover:text-ink"
                        }`}
                      >
                        {link.label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        </nav>
      </div>
    </aside>
  );
}
