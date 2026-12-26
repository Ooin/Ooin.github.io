"use client";

import { useLocale } from "@/context/LanguageContext";

const contacts = [
  {
    href: "https://www.linkedin.com/in/marc-anglés-castillo-bb640748/",
    icon: "fab fa-linkedin-in",
    label: "LinkedIn",
  },
  {
    href: "https://github.com/Ooin",
    icon: "fab fa-github",
    label: "GitHub",
  },
  {
    href: "mailto:m.angles@nakshisoft.com",
    icon: "fas fa-envelope",
    label: "m.angles@nakshisoft.com",
  },
];

export default function Footer() {
  const { t } = useLocale();

  return (
    <footer id="footer" className="bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 sm:px-8 md:flex-row md:items-end md:justify-between">
        <ul className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-x-8">
          {contacts.map(({ href, icon, label }) => (
            <li key={href}>
              <a
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="link inline-flex items-center gap-3 text-lg font-semibold"
              >
                <i className={`${icon} w-5 text-center text-mustard`} aria-hidden="true"></i>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-sm text-paper/60">
          &copy; {new Date().getFullYear()} Marc Anglés Castillo. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
