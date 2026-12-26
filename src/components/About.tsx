"use client";

import { useLocale } from "@/context/LanguageContext";
import Reveal from "./Reveal";
import Section from "./Section";

export default function About() {
  const { t } = useLocale();
  const sec = t.sections.about;
  const about = t.data.about;

  return (
    <Section id="about" title={sec.title} label={sec.label} description={sec.description}>
      <Reveal>
        <div
          className="prose-ink max-w-[62ch] text-lg sm:text-xl leading-[1.65] text-ink-soft [&_br]:mb-3 [&_br]:block [&_br]:content-['']"
          dangerouslySetInnerHTML={{ __html: about.description }}
        />
      </Reveal>

      <Reveal>
        <ul className="mt-10 flex max-w-[62ch] flex-wrap gap-x-2 gap-y-2 border-t border-line pt-6">
          {about.personalTraits.map((trait) => (
            <li
              key={trait}
              className="rounded-[4px] border border-line bg-sheet px-3 py-1.5 text-[0.95rem] font-semibold text-ink"
            >
              {trait}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
