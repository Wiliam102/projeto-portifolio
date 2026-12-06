import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { contact, whatsappUrl } from '@/config/portfolio';
import { Reveal, SectionHeading } from '@/components/ui/Reveal';

export function Contact() {
  return (
    <section id="contato" className="relative py-24">
      <div className="glow-orb left-[15%] bottom-[0%] h-96 w-96 bg-accent-500/10" aria-hidden />
      <div className="section-shell relative">
        <SectionHeading kicker="05 — contato" title="Vamos desenvolver algo juntos?" align="center" />

        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-slate-400">
            Estou aberto a oportunidades profissionais, novos desafios e projetos freelancer. Entre
            em contato para conversarmos!
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              WhatsApp
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Linkedin className="h-4 w-4" aria-hidden />
              LinkedIn
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Github className="h-4 w-4" aria-hidden />
              GitHub
            </a>
            <a href={`mailto:${contact.email}`} className="btn-ghost">
              <Mail className="h-4 w-4" aria-hidden />
              E-mail
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-8 text-center font-mono text-sm text-slate-500">
            <a
              href={`mailto:${contact.email}`}
              className="transition-colors hover:text-accent-300"
            >
              {contact.email}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
