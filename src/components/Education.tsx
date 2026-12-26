"use client";

import { useLocale } from "@/context/LanguageContext";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Education() {
  const { t } = useLocale();
  const sec = t.sections.education;

  return (
    <Section id="education" title={sec.title} label={sec.label} description={sec.description}>
      <ul className="grid border-t-2 border-ink sm:grid-cols-2 sm:gap-x-8">
        {t.data.education.map((entry, index) => (
          <li key={entry.title} className="border-b border-line">
            <Reveal delay={(index % 2) * 50}>
              <div className="flex items-start gap-4 py-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-line bg-white">
                  <img src={entry.logo} alt="" className="h-full w-full object-contain p-1.5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold leading-snug text-ink text-pretty">{entry.title}</h3>
                  <p className="mt-1 text-[0.95rem] text-ink-soft">{entry.institution}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
