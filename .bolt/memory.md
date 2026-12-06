# Project memory

## Product intent & audience

- Personal portfolio site for Wiliam Ribeiro, "Desenvolvedor Full Stack Web".
- Dual audience: tech recruiters (companies) and clients seeking freelance web services.
- Content is in Brazilian Portuguese; user communicates in PT-BR.

## Brand personality & voice

- Professional, confident, tech-forward; Awwwards/Dribbble-level reference, not a generic template.
- No fabricated facts: no fake links, metrics, files, or skill percentages. Missing content stays as ready-to-fill structure.

## Visual design & UX direction

- Dark theme (~#0D1117 graphite) with electric blue/purple accent, subtle gradients (including discreet animated background).
- Modern typography (Inter / Space Grotesk / Geist style); minimalist, generous whitespace; moderate glassmorphism.
- Restrained motion: page-entry, scroll-reveal, hover effects, interactive highlights; respect `prefers-reduced-motion`. New UI additions (e.g. résumé buttons) must match existing identity, colors, hover effects, and animations.
- Sections: Hero (name, title, tagline, photo in styled frame with placeholder, availability indicator, CTAs "Ver projetos"/"Entre em contato"/"Baixar currículo" with download icon, GitHub/LinkedIn icons), Sobre mim (info cards + résumé access inline with text), Tecnologias (categorized, no proficiency bars), Projetos (PDV para Açaíteria; Agendamento para Estúdio de Tatuagem — data-driven, extensible), Formação (IFBA Campus Irecê, ADS, final semester), Contato, Footer.
- Fixed top nav with current-section highlight; functional mobile menu; smooth scrolling; fully responsive; accessible; basic SEO.

## Decisions, constraints & rationale

- Stack: React + TypeScript + Vite + Tailwind CSS; lucide-react icons; animation lib installed. No extra UI/icon packages per `.bolt/prompt`; `@/` path alias; sections as independent components.
- Central config `src/config/portfolio.ts` holds contact links, project links, and résumé path (`/curriculo-wiliam-ribeiro.pdf`).
- Résumé download: button in Hero + access in Sobre mim, both anchor with `download` attribute for cross-device support. Real PDF now provided by user and stored at `public/curriculo-wiliam-ribeiro.pdf`; build verified.
- Profile photo uses `public/profile-placeholder.svg`; real photo to be swapped later (user may add `profile.jpg`).
- CSS3 icon doesn't exist in icon set — substituted with an available icon.

## Open questions & assumptions

- Real contact links (WhatsApp, GitHub, LinkedIn, email) and project demo/repo URLs still pending — placeholders in config.
- Real profile photo not yet provided.