"use client";

import { useLocale } from "@/context/LanguageContext";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Skills() {
  const { t } = useLocale();
  const sec = t.sections.skills;
  const skills = t.data.skills;
  const cats = sec.categories ?? [];

  const groups = [
    { title: cats[0], items: skills.gameDev, lead: true },
    { title: cats[1], items: skills.enterprise },
    { title: cats[2], items: skills.tools },
    { title: cats[3], items: skills.soft },
    { title: cats[4], items: skills.spoken },
  ];

  return (
    <Section id="skills" title={sec.title} label={sec.label} description={sec.description}>
      <dl className="border-t-2 border-ink">
        {groups.map((group, index) => (
          <Reveal key={group.title} delay={index * 40}>
            <div className="grid gap-3 border-b border-line py-6 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8">
              <dt className="font-semibold text-ink">{group.title}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-[4px] px-2.5 py-1 text-[0.95rem] ${
                        group.lead
                          ? "bg-mustard font-semibold text-ink"
                          : "border border-line bg-sheet text-ink-soft"
                      }`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
