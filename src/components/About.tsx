"use client";

import { useLocale } from "@/context/LanguageContext";
import Reveal from "./Reveal";

export default function About() {
  const { t } = useLocale();
  const sec = t.sections.about;
  const about = t.data.about;

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-blue-400 text-sm tracking-widest uppercase">{sec.label}</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">{sec.title}</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">{sec.description}</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 md:p-12 hover:border-blue-500/30 transition-all">
              <div className="prose prose-invert max-w-none">
                <div
                  className="text-gray-400 leading-relaxed text-lg"
                  dangerouslySetInnerHTML={{ __html: about.description }}
                />
              </div>

              <div className="mt-8 pt-8 border-t border-gray-700/50">
                <div className="flex flex-wrap gap-3">
                  {about.personalTraits.map((trait) => (
                    <span
                      key={trait}
                      className="px-3 py-1.5 bg-blue-500/10 text-blue-300 rounded-lg text-sm"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
