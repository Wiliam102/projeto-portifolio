import { GraduationCap, MapPin } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/ui/Reveal';

const timeline = [
  { label: 'Instituição', value: 'Instituto Federal da Bahia — IFBA' },
  { label: 'Curso', value: 'Análise e Desenvolvimento de Sistemas' },
  { label: 'Campus', value: 'Irecê — BA' },
];

export function Education() {
  return (
    <section id="formacao" className="relative py-24">
      <div className="glow-orb right-[-10%] top-[20%] h-80 w-80 bg-accent-600/10" aria-hidden />
      <div className="section-shell relative">
        <SectionHeading kicker="04 — trajetória" title="Formação" />

        <Reveal delay={0.1}>
          <div className="card-surface relative mt-12 overflow-hidden p-8 sm:p-10">
            <div
              className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-accent-400 to-transparent"
              aria-hidden
            />
            <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-accent-400/25 bg-accent-500/10">
                <GraduationCap className="h-8 w-8 text-accent-300" aria-hidden />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-2xl font-semibold text-white">
                    Instituto Federal da Bahia — IFBA
                  </h3>
                  <span className="rounded-full border border-success/25 bg-success/10 px-3 py-1 text-xs font-medium text-success">
                    Graduando — último período
                  </span>
                </div>

                <p className="mt-3 text-lg text-slate-300">Análise e Desenvolvimento de Sistemas</p>

                <ul className="mt-6 space-y-3 border-l border-white/10 pl-5">
                  {timeline.map((item) => (
                    <li key={item.label} className="relative">
                      <span
                        className="absolute -left-[1.4rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent-400 bg-base-900"
                        aria-hidden
                      />
                      <p className="text-sm uppercase tracking-wider text-slate-500">{item.label}</p>
                      <p className="font-medium text-slate-200">{item.value}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-500">
            <MapPin className="h-4 w-4" aria-hidden />
            Irecê — Bahia, Brasil
          </p>
        </Reveal>
      </div>
    </section>
  );
}
