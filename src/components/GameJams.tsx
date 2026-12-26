"use client";

import { useLocale } from "@/context/LanguageContext";
import Reveal from "./Reveal";
import Section from "./Section";

export default function GameJams() {
  const { t } = useLocale();
  const sec = t.sections.gameJams;

  return (
    <Section id="gamejams" title={sec.title} label={sec.label} description={sec.description}>
      <ul className="space-y-6">
        {t.data.gameJams.map((jam) => (
          <li key={jam.title}>
            <Reveal>
              <article className="rounded-[4px] bg-mustard p-6 sm:p-9">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="display text-[2.2rem] leading-[1] sm:text-5xl">{jam.title}</h3>
                  <p className="font-semibold tabular-nums">{jam.year}</p>
                </div>

                {jam.theme && (
                  <figure className="mt-6 border-t-2 border-ink pt-5">
                    <figcaption className="text-sm font-semibold">{sec.theme}</figcaption>
                    <blockquote className="display mt-2 text-[1.75rem] leading-[1.05] sm:text-4xl text-balance">
                      &ldquo;{jam.theme}&rdquo;
                    </blockquote>
                  </figure>
                )}

                <p className="mt-6 max-w-[60ch] text-ink/85 text-pretty">{jam.description}</p>

                {jam.link && (
                  <a
                    href={jam.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-solid mt-6"
                  >
                    {sec.viewProject}
                    <i className="fas fa-arrow-up-right-from-square text-xs" aria-hidden="true"></i>
                  </a>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
