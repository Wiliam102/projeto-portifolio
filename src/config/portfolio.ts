// ============================================================
// ARQUIVO DE CONFIGURAÇÃO DO PORTFÓLIO
// ------------------------------------------------------------
// Altere aqui os textos, links e informações de contato.
// Todos os valores abaixo são exibidos nas seções do site.
// ============================================================

export const profile = {
  name: 'Wiliam Ribeiro',
  role: 'Desenvolvedor Full Stack Web',
  headline:
    'Transformando ideias em soluções digitais através da tecnologia e do desenvolvimento web.',
  intro:
    'Desenvolvedor em formação, apaixonado por tecnologia e desenvolvimento de sistemas. Atualmente aprimorando minhas habilidades e iniciando minha trajetória profissional através de projetos freelancer.',
  photo: '/Retrato_Profissional_de_Programador_com_Luz_Neon.png',
};

export const contact = {
  whatsapp: {
    label: 'WhatsApp',
    // Substitua pelo seu número no formato internacional, ex: 557199999999
    number: '5574981355649',
    message:
      'Olá, Wiliam! Vi seu portfólio e gostaria de conversar sobre um projeto.',
  },
  email: 'ribeirowiliam562@gmail.com',
  github: 'https://github.com/Wiliam102',
  linkedin: 'www.linkedin.com/in/wiliam-ribeiro-317865219',
};

export const whatsappUrl = `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(
  contact.whatsapp.message,
)}`;

export const resumeUrl = '/curriculo-wiliam-ribeiro.pdf';

export const aboutCards = [
  { label: 'Formação', value: 'IFBA — ADS' },
  { label: 'Área', value: 'Desenvolvimento Full Stack' },
  { label: 'Atuação', value: 'Projetos freelancer' },
  { label: 'Sistemas', value: 'Linux e Windows' },
];

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  // Deixe como null quando ainda não houver link.
  demoUrl: string | null;
  repositoryUrl: string | null;
}

export const projects: Project[] = [
  {
    title: 'Sistema PDV para Açaíteria',
    description:
      'Desenvolvimento de um sistema de ponto de venda para uma açaíteria, com gerenciamento de produtos, controle de caixa, registro de vendas, pagamentos e impressão de comprovantes.',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'React', 'TypeScript'],
    demoUrl: null,
    repositoryUrl: null,
  },
  {
    title: 'Sistema de Agendamento para Estúdio de Tatuagem',
    description:
      'Desenvolvimento de uma solução para gerenciamento de agendamentos de um estúdio de tatuagem, com integração de bot automatizado no WhatsApp e gerenciamento de informações através de Google Sheets.',
    technologies: ['Node.js', 'Express', 'JavaScript', 'Google APIs', 'WhatsApp'],
    demoUrl: null,
    repositoryUrl: null,
  },
];
