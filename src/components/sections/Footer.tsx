import { Code2, Github, Linkedin, Mail } from 'lucide-react';
import { contact, profile, whatsappUrl } from '@/config/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-shell flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="flex items-center justify-center gap-2 font-display font-semibold text-white sm:justify-start">
            <Code2 className="h-4 w-4 text-accent-400" aria-hidden />
            {profile.name} — {profile.role}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Desenvolvido com tecnologia e criatividade.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-lg p-2 text-slate-500 transition-colors hover:text-accent-300"
          >
            <Github className="h-5 w-5" aria-hidden />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg p-2 text-slate-500 transition-colors hover:text-accent-300"
          >
            <Linkedin className="h-5 w-5" aria-hidden />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contato via WhatsApp"
            className="rounded-lg p-2 text-slate-500 transition-colors hover:text-accent-300"
          >
            <Mail className="h-5 w-5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
