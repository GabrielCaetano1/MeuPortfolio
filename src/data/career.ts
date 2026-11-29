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

// TODO: completar com a Experiência do LinkedIn (cargos, datas e empregos anteriores).
export const jobs: Job[] = [
  {
    company: 'Grupo Illa',
    role: { pt: 'Desenvolvedor Full-Stack', en: 'Full-Stack Developer' },
    start: '',
    desc: {
      pt: 'Principal desenvolvedor do Wave, ecossistema digital do grupo com 10 módulos (operação, estoque, eventos, rotinas, finanças e governança) em Next.js, Supabase e .NET. Desenvolvimento do Hermes, plataforma de compras para a rede de restaurantes (matriz e filiais): API em .NET com Clean Architecture, PostgreSQL e integração com WhatsApp; front-end em React + TypeScript com bundle inicial abaixo de 100 KB, substituindo o sistema legado.',
      en: 'Lead developer of Wave, the group’s digital ecosystem with 10 modules (operations, inventory, events, routines, finance and governance) built with Next.js, Supabase and .NET. Building Hermes, the purchasing platform for the restaurant group (HQ and branches): .NET API with Clean Architecture, PostgreSQL and WhatsApp integration; React + TypeScript front end with an initial bundle under 100 KB, replacing the legacy system.',
    },
  },
]

// TODO: confirmar curso, período e certificações com o LinkedIn.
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
