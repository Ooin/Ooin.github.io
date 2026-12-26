"use client";

import { useLocale } from "@/context/LanguageContext";
import Reveal from "./Reveal";

/**
 * The one dark band on the page: a change of scale between the intro
 * and the detailed sections.
 */
export default function Achievements() {
  const { t } = useLocale();
  const sec = t.sections.achievements;

  return (
    <section id="achievements" aria-labelledby="achievements-heading" className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
            <h2 id="achievements-heading" className="display text-[2.75rem] sm:text-6xl">
              {sec.title}
            </h2>
            <p className="max-w-md text-paper/75 md:text-right">
              <span className="font-semibold text-mustard">{sec.label}.</span> {sec.description}
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-[4px] bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
          {t.data.achievements.map((item, index) => (
            <li key={item.title} className="bg-ink">
              <Reveal delay={index * 60} className="h-full">
                <div className="flex h-full flex-col gap-4 py-6 sm:p-6 md:p-7">
                  <i className={`fas ${item.icon} text-xl text-mustard`} aria-hidden="true"></i>
                  <h3 className="display text-[2rem] leading-[1] text-balance">{item.title}</h3>
                  <p className="text-paper/70 text-pretty">{item.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
