"use client";

import { useLocale, type Locale } from "@/context/LanguageContext";

const languages: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "ca", label: "CA" },
  { code: "es", label: "ES" },
];

/**
 * Segmented EN / CA / ES control. Colours come from currentColor so the
 * same control works on the portfolio and on the black-and-white CV.
 */
export default function LanguagePicker() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div
      role="group"
      aria-label={t.a11y.language}
      className="inline-flex rounded-[4px] border-2 border-current p-0.5 text-sm font-semibold"
    >
      {languages.map(({ code, label }) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            onClick={() => setLocale(code)}
            aria-pressed={active}
            className={`min-h-8 min-w-10 rounded-[2px] px-2 leading-none transition-[background-color,color] duration-150 ${
              active ? "lang-active" : "lang-idle"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
