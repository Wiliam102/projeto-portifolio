import type { ComponentType } from 'react';
import {
  Braces,
  Palette,
  Container,
  Coffee,
  Hash,
  Database,
  FileCode2,
  GitBranch,
  Github as GitHubIcon,
  Hexagon,
  Layers,
  Wind,
  Terminal,
} from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/ui/Reveal';

interface Skill {
  name: string;
  icon: ComponentType<{ className?: string }>;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

const categories: SkillCategory[] = [
  {
    title: 'Front-end',
    skills: [
      { name: 'HTML5', icon: FileCode2 },
      { name: 'CSS3', icon: Hash },
      { name: 'JavaScript', icon: Braces },
      { name: 'TypeScript', icon: Braces },
      { name: 'React', icon: Hexagon },
      { name: 'Bootstrap', icon: Layers },
      { name: 'Tailwind CSS', icon: Wind },
      { name: 'SCSS', icon: Palette },
    ],
  },
  {
    title: 'Back-end',
    skills: [
      { name: 'Node.js', icon: Hexagon },
      { name: 'Java', icon: Coffee },
      { name: 'Spring Boot', icon: Layers },
      { name: 'PostgreSQL', icon: Database },
    ],
  },
  {
    title: 'Ferramentas e ambiente',
    skills: [
      { name: 'Git', icon: GitBranch },
      { name: 'GitHub', icon: GitHubIcon },
      { name: 'Docker', icon: Container },
      { name: 'Linux', icon: Terminal },
      { name: 'Windows', icon: Terminal },
    ],
  },
];

export function Skills() {
  return (
    <section id="tecnologias" className="relative py-24">
      <div className="glow-orb left-[-12%] top-[30%] h-96 w-96 bg-accent-500/10" aria-hidden />
      <div className="section-shell relative">
        <SectionHeading kicker="02 — stack" title="Tecnologias que utilizo" />

        <div className="mt-12 space-y-12">
          {categories.map((category, categoryIndex) => (
            <div key={category.title}>
              <Reveal>
                <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-accent-400">
                  {`// ${category.title}`}
                </h3>
              </Reveal>
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {category.skills.map((skill, index) => (
                  <Reveal key={skill.name} delay={categoryIndex * 0.05 + index * 0.04}>
                    <div className="card-surface group flex items-center gap-3 p-4 hover:-translate-y-1 hover:border-accent-400/40 hover:bg-accent-500/[0.06]">
                      <skill.icon
                        className="h-5 w-5 shrink-0 text-slate-400 transition-colors duration-300 group-hover:text-accent-300"
                        aria-hidden
                      />
                      <span className="font-medium text-slate-200">{skill.name}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
