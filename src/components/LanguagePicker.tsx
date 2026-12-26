"use client";

import { useLocale, type Locale } from "@/context/LanguageContext";

const languages: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "ca", label: "CA" },
  { code: "es", label: "ES" },
];

export default function LanguagePicker() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex items-center gap-1">
      {languages.map(({ code, label }) => (
        <button
          key={code}
          onClick={() => setLocale(code)}
          className={`flex items-center gap-1.5 px-2 py-1 text-xs rounded transition-all ${
            locale === code
              ? "bg-blue-500/20 text-blue-400 border border-blue-500/40"
              : "text-gray-500 hover:text-gray-300 border border-transparent hover:border-gray-600"
          }`}
          aria-label={code.toUpperCase()}
        >
          <img
            src={`/images/flags/${code}.svg`}
            alt={label}
            className="w-4 h-3 object-cover rounded-[2px]"
          />
          {label}
        </button>
      ))}
    </div>
  );
}
