"use client";

import { useLocale } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLocale();
  const about = t.data.about;

  return (
    <header className="bg-mustard">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-8 sm:px-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-14 md:pb-24 md:pt-16">
        <div className="hero-in order-2 md:order-1">
          <p className="text-lg font-semibold">{t.hero.greeting}</p>
          <h1 className="display mt-2 text-[clamp(4rem,17vw,10.5rem)] leading-[0.86]">
            {about.name}
          </h1>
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

        <div className="hero-in order-1 md:order-2" style={{ animationDelay: "80ms" }}>
          <img
            src="/images/avatars/avatar.jpg"
            alt={about.name}
            width={640}
            height={640}
            className="h-28 w-28 rounded-[4px] object-cover sm:h-36 sm:w-36 md:h-auto md:w-[19rem]"
          />
        </div>
      </div>
    </header>
  );
}
