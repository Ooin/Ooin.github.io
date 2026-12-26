import Reveal from "./Reveal";

interface SectionProps {
  id: string;
  title: string;
  label: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Index-card layout shared by most sections: heading column on the left
 * (sticky on wide screens), content on the right. Mirrors the printed CV.
 */
export default function Section({ id, title, label, description, children, className = "" }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={`border-t border-line ${className}`}>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-x-16">
        <Reveal className="lg:sticky lg:top-24 lg:self-start">
          <header className="mb-10 lg:mb-0">
            <h2 id={headingId} className="display text-[2.75rem] sm:text-6xl text-balance">
              {title}
            </h2>
            <p className="mt-4 font-semibold text-ink">{label}</p>
            {description && <p className="mt-1 max-w-sm text-ink-soft text-pretty">{description}</p>}
          </header>
        </Reveal>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
