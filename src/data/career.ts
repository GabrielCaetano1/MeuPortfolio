import type { L } from '../i18n/I18nProvider'

export type Job = {
  company: string
  role: L
  /** Ex.: '2025'. Deixe `end` vazio para "Atual". */
  start: string
  end?: string
  desc: L
}

export type Course = { school: string; title: L; detail?: L; year?: string }

export const jobs: Job[] = [
  {
    company: 'Grupo Illa',
    role: {
      pt: 'Desenvolvedor Full-Stack & Analista de Sistemas',
      en: 'Full-Stack Developer & Systems Analyst',
    },
    start: '',
    desc: {
      pt: 'Desenvolvimento de plataformas internas do grupo, entre elas o Wave e o Projeto Mercurius, com back-end em C# / .NET e front-end em React, Next.js e TypeScript.',
      en: 'Building the group’s internal platforms, including Wave and Projeto Mercurius, with C# / .NET back ends and React, Next.js and TypeScript front ends.',
    },
  },
  {
    company: 'Digital College',
    role: { pt: 'Monitor de IA Generativa', en: 'Generative AI Mentor' },
    start: '2025',
    end: '2025',
    desc: {
      pt: 'Auxílio e acompanhamento de alunos em engenharia de prompt, criação de assistentes e agentes de IA, RAG, MCP e automações com n8n.',
      en: 'Mentoring and supporting students in prompt engineering, building AI assistants and agents, RAG, MCP, and n8n automations.',
    },
  },
  {
    company: 'Empreendimentos Pague Menos S/A',
    role: {
      pt: 'Aprendiz de Serviços Administrativos (Planejamento e Dados)',
      en: 'Administrative Services Apprentice (Planning & Data)',
    },
    start: '10/2024',
    end: '10/2025',
    desc: {
      pt: 'Coleta, tratamento e avaliação de dados de vendas e atualização de planilhas de acompanhamento diário. Participação no projeto Crê.Ser Gigante ("IA para o bem"), focado em apoiar atendentes de telemarketing e resolver gargalos no processo de vendas com Machine Learning e IA Generativa.',
      en: 'Collecting, cleaning, and evaluating sales data and updating daily tracking spreadsheets. Participated in the Crê.Ser Gigante project ("AI for Good"), using Machine Learning and Generative AI to support telemarketing agents and solve sales workflow bottlenecks.',
    },
  },
  {
    company: 'StartUP BG Tech',
    role: { pt: 'Desenvolvedor Back-end', en: 'Back-end Developer' },
    start: '11/2024',
    end: '02/2025',
    desc: {
      pt: 'Desenvolvimento de CRUDs com JavaScript e TypeScript para a construção de um sistema de cadastro ERP, em modelo híbrido de trabalho.',
      en: 'Built JavaScript and TypeScript CRUD APIs for an ERP registration system in a hybrid work model.',
    },
  },
]

export const courses: Course[] = [
  {
    school: 'Senac',
    title: { pt: 'Análise e Desenvolvimento de Sistemas', en: 'Systems Analysis and Development' },
    detail: {
      pt: 'Projeto Integrador ChamaServ, Hackathon STS 2026 (Banco do Nordeste), C, Java, POO e persistência de dados.',
      en: 'ChamaServ capstone project, STS 2026 hackathon (Banco do Nordeste), C, Java, OOP and data persistence.',
    },
  },
  {
    school: 'Geração Tech · Digital College',
    title: { pt: 'Desenvolvimento Web Full-Stack', en: 'Full-Stack Web Development' },
    year: '2024',
    detail: {
      pt: 'Formação prática em desenvolvimento web front-end e back-end.',
      en: 'Hands-on training in front-end and back-end web development.',
    },
  },
  {
    school: 'C-Jovem',
    title: { pt: 'Data Science & Machine Learning', en: 'Data Science & Machine Learning' },
    detail: {
      pt: 'Regressão linear, KNN e classificação de imagens com TensorFlow.',
      en: 'Linear regression, KNN and image classification with TensorFlow.',
    },
  },
  {
    school: 'Rocketseat',
    title: { pt: 'NLW — Visão computacional', en: 'NLW — Computer vision' },
    detail: { pt: 'Machine learning com Python aplicado a imagens.', en: 'Machine learning with Python applied to images.' },
  },
  {
    school: 'DIO',
    title: { pt: 'Bootcamps de desenvolvimento', en: 'Development bootcamps' },
    detail: { pt: 'JavaScript, jogos no navegador e open source.', en: 'JavaScript, browser games and open source.' },
  },
  {
    school: 'Digital College',
    title: { pt: 'Hackathon DevDay & Recruiting Day', en: 'DevDay hackathon & Recruiting Day' },
    detail: { pt: 'Desafios práticos em eventos presenciais.', en: 'Hands-on challenges at in-person events.' },
  },
]
