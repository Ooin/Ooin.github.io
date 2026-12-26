"use client";

import { useLocale } from "@/context/LanguageContext";
import Reveal from "./Reveal";

const colorClasses = {
  blue: "bg-blue-400/10 text-blue-400 group-hover:bg-blue-400/20",
  green: "bg-green-400/10 text-green-400 group-hover:bg-green-400/20",
  yellow: "bg-yellow-400/10 text-yellow-400 group-hover:bg-yellow-400/20",
  purple: "bg-purple-400/10 text-purple-400 group-hover:bg-purple-400/20",
  pink: "bg-pink-400/10 text-pink-400 group-hover:bg-pink-400/20",
} as const;

interface SkillCardProps {
  title: string;
  items: string[];
  icon: string;
  color: keyof typeof colorClasses;
  delay?: number;
}

function SkillCard({ title, items, icon, color, delay = 0 }: SkillCardProps) {
  return (
    <Reveal delay={delay}>
      <div className="group bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-blue-500/30 transition-all hover:shadow-lg hover:shadow-blue-500/5">
        <div className="flex items-center gap-3 mb-6">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${colorClasses[color]}`}>
            <i className={`fas ${icon} text-lg`}></i>
          </div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {items.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1.5 bg-gray-700/50 text-gray-300 rounded-lg text-sm hover:bg-blue-500/10 hover:text-blue-300 transition-colors cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Skills() {
  const { t } = useLocale();
  const sec = t.sections.skills;
  const skills = t.data.skills;

  return (
    <section id="skills" className="py-24 px-6">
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkillCard title={sec.categories![0]} items={skills.gameDev} icon="fa-gamepad" color="blue" delay={0} />
          <SkillCard title={sec.categories![1]} items={skills.enterprise} icon="fa-server" color="green" delay={100} />
          <SkillCard title={sec.categories![2]} items={skills.tools} icon="fa-tools" color="yellow" delay={200} />
          <SkillCard title={sec.categories![3]} items={skills.soft} icon="fa-brain" color="purple" delay={300} />
          <SkillCard title={sec.categories![4]} items={skills.spoken} icon="fa-language" color="pink" delay={400} />
        </div>
      </div>
    </section>
  );
}
