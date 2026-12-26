"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import en from "@/data/locales/en.json";

export type Locale = "en" | "ca" | "es";
const LOCALES: Locale[] = ["en", "ca", "es"];

interface NavLink {
  href: string;
  label: string;
}

interface SectionText {
  label: string;
  title: string;
  description?: string;
  categories?: string[];
  viewProject?: string;
  inDevelopment?: string;
  seeMoreGithub?: string;
  theme?: string;
  hoursPlayed?: string;
  viewOnSteam?: string;
  statuses?: Record<string, string>;
}

interface FooterText {
  rights: string;
}

interface CVText {
  printBtn: string;
  sectionLabels: {
    about: string;
    experience: string;
    education: string;
    projects: string;
  };
}

interface AboutData {
  name: string;
  title: string;
  tagline: string;
  description: string;
  cvDescription: string;
  personalTraits: string[];
}

interface RoleData {
  title: string;
  company: string;
  logo: string;
  period: string;
  description: string;
  cvDescription?: string;
  roles?: { title: string; description: string }[];
}

interface ProjectData {
  title: string;
  image: string;
  description: string;
  link?: string;
  status: "in-development" | "released" | "prototype" | "archived" | "early-work";
  tags?: string[];
}

interface EducationData {
  title: string;
  institution: string;
  logo: string;
  period: string;
}

interface AchievementData {
  icon: string;
  title: string;
  description: string;
}

interface SkillsData {
  gameDev: string[];
  enterprise: string[];
  tools: string[];
  soft: string[];
  spoken: string[];
}

interface GameJamData {
  title: string;
  year: string;
  description: string;
  link?: string;
  theme?: string;
}

interface CurrentlyPlayingData {
  title: string;
  platform: string;
  image: string;
  review: string;
  steamLink?: string;
}

export interface LocaleData {
  nav: NavLink[];
  hero: { greeting: string; discover: string; downloadCv: string };
  sections: Record<string, SectionText>;
  footer: FooterText;
  cv: CVText;
  data: {
    about: AboutData;
    experience: RoleData[];
    projects: ProjectData[];
    education: EducationData[];
    achievements: AchievementData[];
    skills: SkillsData;
    gameJams: GameJamData[];
    currentlyPlaying: CurrentlyPlayingData;
  };
}

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: LocaleData;
}

const cached: Record<string, LocaleData> = { en: en as LocaleData };

async function loadLocale(locale: Locale): Promise<LocaleData> {
  if (cached[locale]) return cached[locale]!;
  const data = (await import(`@/data/locales/${locale}.json`)) as LocaleData;
  cached[locale] = data;
  return data;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [t, setT] = useState<LocaleData>(en as LocaleData);

  const applyLocale = (newLocale: Locale) => {
    loadLocale(newLocale).then((data) => {
      setT(data);
      setLocaleState(newLocale);
      document.documentElement.lang = newLocale;
    });
  };

  useEffect(() => {
    const stored = localStorage.getItem("locale") as Locale | null;
    if (stored && stored !== "en" && LOCALES.includes(stored)) {
      applyLocale(stored);
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    localStorage.setItem("locale", newLocale);
    applyLocale(newLocale);
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLocale must be used within LanguageProvider");
  return ctx;
}
