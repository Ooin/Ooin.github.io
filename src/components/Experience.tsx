"use client";

import { useLocale } from "@/context/LanguageContext";
import Reveal from "./Reveal";
import Section from "./Section";

type Entry = {
  title: string;
  company: string;
  logo: string;
  period: string;
  description: string;
  roles?: { title: string; description: string }[];
};

function ExperienceEntry({ entry }: { entry: Entry }) {
  return (
    <li className="border-b border-line py-8 first:pt-0 last:border-b-0">
      <Reveal>
        <article>
          <p className="text-[0.95rem] font-semibold tabular-nums text-ink-soft">{entry.period}</p>
          <div className="mt-3 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-line bg-white">
              <img src={entry.logo} alt="" className="h-full w-full object-contain p-1.5" />
            </div>
            <div className="min-w-0">
              <h3 className="display text-[1.9rem] leading-[1] text-balance">{entry.title}</h3>
              <p className="mt-1 font-semibold">{entry.company}</p>
            </div>
          </div>

          <div
            className="prose-ink mt-5 max-w-[65ch] text-ink-soft text-pretty"
            dangerouslySetInnerHTML={{ __html: entry.description }}
          />

          {entry.roles && (
            <ul className="mt-6 space-y-5 border-l-2 border-mustard pl-5">
              {entry.roles.map((role) => (
                <li key={role.title}>
                  <h4 className="font-semibold text-ink">{role.title}</h4>
                  <div
                    className="prose-ink mt-1 max-w-[62ch] text-[0.98rem] text-ink-soft text-pretty"
                    dangerouslySetInnerHTML={{ __html: role.description }}
                  />
                </li>
              ))}
            </ul>
          )}
        </article>
      </Reveal>
    </li>
  );
}

export default function Experience() {
  const { t } = useLocale();
  const sec = t.sections.experience;

  return (
    <Section id="experience" title={sec.title} label={sec.label} description={sec.description}>
      <ol>
        {t.data.experience.map((entry) => (
          <ExperienceEntry key={`${entry.company}-${entry.period}`} entry={entry} />
        ))}
      </ol>
    </Section>
  );
}
