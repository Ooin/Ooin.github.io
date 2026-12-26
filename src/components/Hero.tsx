"use client";

import { useLocale } from "@/context/LanguageContext";

/**
 * Opening block. On wide screens the portrait sits in the same band as the
 * name, centred on it; on phones it comes first, above the greeting.
 */
export default function Hero() {
  const { t } = useLocale();
  const about = t.data.about;

  return (
    <header id="top" className="bg-mustard">
      <div className="mx-auto grid max-w-6xl content-center gap-x-12 px-5 pb-16 pt-8 sm:px-8 md:min-h-[calc(100svh-4rem)] lg:min-h-svh md:grid-cols-[minmax(0,1fr)_auto] md:py-20">
        <div className="hero-in md:col-start-2 md:row-span-2 md:row-start-1 md:self-center" style={{ animationDelay: "60ms" }}>
          <img
            src="/images/avatars/avatar.jpg"
            alt={about.name}
            width={640}
            height={640}
            className="h-28 w-28 rounded-[4px] object-cover object-[50%_35%] sm:h-36 sm:w-36 md:h-64 md:w-64 lg:h-72 lg:w-72 xl:h-80 xl:w-80"
          />
        </div>

        <p className="hero-in mt-8 text-lg font-semibold md:col-start-1 md:row-start-1 md:mt-0 md:self-end">
          {t.hero.greeting}
        </p>
        <h1 className="hero-in display mt-2 text-[clamp(4rem,15vw,10rem)] leading-[0.86] md:col-start-1 md:row-start-2 md:self-center">
          {about.name}
        </h1>

        <div className="hero-in md:col-span-2 md:col-start-1 md:row-start-3" style={{ animationDelay: "120ms" }}>
          <p className="mt-6 max-w-xl text-xl font-semibold leading-snug sm:text-2xl text-balance">
            {about.title}
          </p>
          <p className="mt-3 max-w-xl text-lg text-ink/80 text-pretty">{about.tagline}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#about" className="btn btn-solid">
              {t.hero.discover}
              <i className="fas fa-arrow-down text-sm" aria-hidden="true"></i>
            </a>
            <a href="/cv" target="_blank" rel="noopener noreferrer" className="btn btn-line">
              {t.hero.downloadCv}
              <i className="fas fa-file-lines text-sm" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
