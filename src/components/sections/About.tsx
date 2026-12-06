import { Download, GraduationCap, Layers, Briefcase, TerminalSquare } from 'lucide-react';
import { aboutCards, resumeUrl } from '@/config/portfolio';
import { Reveal, SectionHeading } from '@/components/ui/Reveal';

const aboutParagraphs = [
  'Sou estudante do último período de Análise e Desenvolvimento de Sistemas pelo Instituto Federal da Bahia (IFBA), Campus Irecê.',
  'Tenho interesse no desenvolvimento de aplicações web e na construção de soluções que resolvam problemas reais.',
  'Venho desenvolvendo projetos independentes e iniciando minha trajetória como freelancer, trabalhando com desenvolvimento de sistemas, aplicações web e automações.',
  'Tenho conhecimentos em desenvolvimento Front-end e Back-end, bancos de dados, ferramentas de desenvolvimento e sistemas operacionais Linux e Windows.',
  'Busco constantemente evoluir tecnicamente, aprender novas tecnologias e transformar conhecimento em projetos práticos.',
];

const cardIcons = [GraduationCap, Layers, Briefcase, TerminalSquare];

export function About() {
  return (
    <section id="sobre" className="relative py-24">
      <div className="section-shell">
        <SectionHeading kicker="01 — apresentação" title="Sobre mim" />

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-slate-400">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </Reveal>

            <Reveal delay={0.2} className="mt-8">
              <a
                href={resumeUrl}
                download="curriculo-wiliam-ribeiro.pdf"
                className="btn-ghost w-full sm:w-auto"
              >
                <Download className="h-4 w-4" aria-hidden />
                Baixar currículo
              </a>
            </Reveal>
          </div>

          <div className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {aboutCards.map((card, index) => {
              const Icon = cardIcons[index];
              return (
                <Reveal key={card.label} delay={0.15 + index * 0.08}>
                  <div className="card-surface group h-full p-5 hover:border-accent-400/40 hover:bg-accent-500/[0.06]">
                    <Icon
                      className="mb-3 h-6 w-6 text-accent-400 transition-transform duration-300 group-hover:scale-110"
                      aria-hidden
                    />
                    <p className="text-xs uppercase tracking-wider text-slate-500">{card.label}</p>
                    <p className="mt-1 font-medium text-white">{card.value}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
