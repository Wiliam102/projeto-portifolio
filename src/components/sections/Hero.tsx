import { motion } from 'framer-motion';
import { ArrowDown, Download, FolderGit2, Github, Linkedin, Mail } from 'lucide-react';
import { contact, profile, resumeUrl, whatsappUrl } from '@/config/portfolio';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-16">
      <div className="glow-orb left-[-10%] top-[10%] h-96 w-96 bg-accent-500/15" aria-hidden />
      <div className="glow-orb right-[-8%] top-[40%] h-80 w-80 bg-accent-600/10" aria-hidden />

      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]"
        aria-hidden
      />

      <div className="section-shell relative grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-success/25 bg-success/10 px-4 py-1.5 text-sm text-success"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            Disponível para projetos freelancer
          </motion.div>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {profile.name}
            <span className="mt-3 block bg-gradient-to-r from-accent-400 via-accent-500 to-accent-300 bg-clip-text text-transparent">
              {profile.role}
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300"
          >
            {profile.headline}
          </motion.p>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-4 max-w-xl leading-relaxed text-slate-400"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#projetos" className="btn-primary">
              <FolderGit2 className="h-4 w-4" aria-hidden />
              Ver projetos
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Mail className="h-4 w-4" aria-hidden />
              Entre em contato
            </a>
            <a
              href={resumeUrl}
              download="curriculo-wiliam-ribeiro.pdf"
              className="btn-ghost"
            >
              <Download className="h-4 w-4" aria-hidden />
              Baixar currículo
            </a>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-9 flex items-center gap-4"
          >
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/50 hover:text-accent-300"
            >
              <Github className="h-5 w-5" aria-hidden />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/50 hover:text-accent-300"
            >
              <Linkedin className="h-5 w-5" aria-hidden />
            </a>
            <a
              href={`mailto:${contact.email}`}
              aria-label="E-mail"
              className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/50 hover:text-accent-300"
            >
              <Mail className="h-5 w-5" aria-hidden />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mx-auto w-full max-w-xs lg:max-w-sm"
        >
          <div className="group relative">
            <div
              className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-accent-500/40 via-accent-400/10 to-transparent opacity-70 blur-xl transition-opacity duration-500 group-hover:opacity-100"
              aria-hidden
            />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-base-800">
              <img
                src={profile.photo}
                alt={`Foto de ${profile.name}`}
                width={480}
                height={480}
                loading="eager"
                className="aspect-square w-full object-cover object-[center_30%]"
              />
            </div>
            <div className="absolute -bottom-4 left-1/2 w-max -translate-x-1/2 rounded-full border border-white/10 bg-base-800/90 px-5 py-2 font-mono text-xs text-accent-300 backdrop-blur">
              {'const status = "open_to_work";'}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#sobre"
        aria-label="Rolar para a seção Sobre"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="mx-auto mb-10 flex w-max animate-float-slow items-center justify-center rounded-full border border-white/10 p-3 text-slate-500 transition-colors hover:text-accent-300"
      >
        <ArrowDown className="h-4 w-4" aria-hidden />
      </motion.a>
    </section>
  );
}
