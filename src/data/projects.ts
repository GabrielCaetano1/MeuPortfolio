import type { L } from '../i18n/I18nProvider'
import type { TechKey } from './skills'

export type Category = 'web' | 'backend' | 'ai' | 'academic'

export const CATEGORIES: { id: Category; label: L }[] = [
  { id: 'web', label: { pt: 'Web & Front-end', en: 'Web & Front end' } },
  { id: 'backend', label: { pt: 'Back-end & APIs', en: 'Back end & APIs' } },
  { id: 'ai', label: { pt: 'IA & Dados', en: 'AI & Data' } },
  { id: 'academic', label: { pt: 'Acadêmico & eventos', en: 'Academic & events' } },
]

export type CaseStudy = {
  problem: L
  flow: L[]
  architecture: L[]
  results: L[]
}

export type Project = {
  id: string
  name: string
  tagline: L
  desc: L
  tech: TechKey[]
  category: Category
  featured?: boolean
  repo?: string
  demo?: string
  /** Repositório privado: mostra "Código privado" no lugar do botão */
  private?: boolean
  /** Projeto interno sob confidencialidade: mostra "Projeto interno · confidencial" e não tem estudo de caso */
  confidential?: boolean
  /** Imagem em public/projects (opcional; sem ela o card usa uma capa gerada) */
  image?: string
  /** Logo exibido na capa gerada */
  logo?: string
  /** Logo feito para fundo escuro (ex.: Wave): exibido sobre um selo escuro */
  logoDark?: boolean
  caseStudy?: CaseStudy
}

const GH = 'https://github.com/GabrielCaetano1/'

export const projects: Project[] = [
  /* ---------------- Destaques ---------------- */
  {
    id: 'wave',
    name: 'Wave',
    featured: true,
    confidential: true,
    logo: '/projects/wave-logo.svg',
    logoDark: true,
    category: 'web',
    tagline: { pt: 'Plataforma interna · Grupo Illa', en: 'Internal platform · Grupo Illa' },
    desc: {
      pt: 'Plataforma interna do Grupo Illa que reúne, em um só lugar, ferramentas de operação e gestão usadas pelas unidades do grupo. Atuo no desenvolvimento de ponta a ponta, do back-end ao front-end. Por ser um projeto interno, os detalhes são confidenciais.',
      en: 'An internal Grupo Illa platform that brings together, in one place, the operations and management tools used across the group’s venues. I work on it end to end, from back end to front end. As an internal project, its details are confidential.',
    },
    tech: ['nextjs', 'react', 'typescript', 'postgresql', 'csharp', 'dotnet', 'tailwind'],
  },
  {
    id: 'mercurius',
    name: 'Projeto Mercurius',
    featured: true,
    confidential: true,
    category: 'backend',
    tagline: { pt: 'Plataforma de compras · Grupo Illa', en: 'Purchasing platform · Grupo Illa' },
    desc: {
      pt: 'Plataforma interna de compras do Grupo Illa, desenvolvida de ponta a ponta, do back-end em C# / .NET ao front-end em React + TypeScript. Por ser um projeto interno, os detalhes são confidenciais.',
      en: 'Grupo Illa’s internal purchasing platform, built end to end, from the C# / .NET back end to the React + TypeScript front end. As an internal project, its details are confidential.',
    },
    tech: ['csharp', 'dotnet', 'postgresql', 'react', 'typescript', 'tailwind'],
  },
  {
    id: 'caixa-leiloes',
    name: 'Caixa Leilões',
    featured: true,
    category: 'web',
    repo: GH + 'caixa-leiloes',
    // O deploy em caixaleiloes.vercel.app está fora do ar (404). Recoloque `demo` quando voltar.
    tagline: { pt: 'Due diligence de imóveis de leilão', en: 'Due diligence for auction properties' },
    desc: {
      pt: 'Plataforma full-stack para buscar, analisar e ranquear imóveis de leilão da Caixa Econômica Federal. Faz scraping dos dados em tempo real e aplica análises financeira, jurídica e documental, com autenticação e painel administrativo.',
      en: 'Full-stack platform to search, analyze and rank Caixa Econômica Federal auction properties. It scrapes the data in real time and runs financial, legal and document checks, with authentication and an admin panel.',
    },
    tech: ['python', 'django', 'scraping', 'nextjs', 'react', 'typescript', 'tailwind'],
  },
  {
    id: 'my-dev-wiki',
    name: 'My Dev Wiki',
    featured: true,
    category: 'web',
    logo: '/projects/my-dev-wiki-icon.png',
    repo: GH + 'My-Dev-Wiki',
    demo: 'https://my-dev-wiki.netlify.app',
    tagline: { pt: 'Dicionário pessoal do mundo dev', en: 'A personal dictionary of dev tools' },
    desc: {
      pt: 'Wiki pessoal de linguagens, bancos de dados, frameworks e ferramentas, com busca e navegação por categorias.',
      en: 'A personal wiki of languages, databases, frameworks and tools, with search and category browsing.',
    },
    tech: ['nextjs', 'react', 'typescript', 'tailwind'],
  },
  {
    id: 'linktree',
    logo: '/projects/linktree-icon.webp',
    name: 'Linktree pessoal',
    featured: true,
    category: 'web',
    repo: GH + 'linktree-pessoal',
    tagline: { pt: 'Glassmorphism + Frutiger Aero', en: 'Glassmorphism + Frutiger Aero' },
    desc: {
      pt: 'Linktree e mini-portfólio que junta redes e links em um só lugar, com visual translúcido inspirado na estética Frutiger Aero dos anos 2000.',
      en: 'Linktree and mini-portfolio gathering my links in one place, with a translucent look inspired by the 2000s Frutiger Aero aesthetic.',
    },
    tech: ['react', 'vite', 'tailwind', 'javascript'],
  },

  /* ---------------- Web & Front-end ---------------- */
  {
    id: 'projeto-fullstack',
    name: 'Projeto Fullstack',
    category: 'web',
    repo: GH + 'ProjetoFullstack',
    tagline: { pt: 'React consumindo meu CRUD', en: 'React consuming my CRUD API' },
    desc: {
      pt: 'Front-end em React que consome uma API CRUD própria, evoluindo front e back conforme os estudos.',
      en: 'A React front end consuming my own CRUD API, growing both sides as I study.',
    },
    tech: ['react', 'javascript', 'css'],
  },
  {
    id: 'angular',
    name: 'Angular — Projeto 1',
    category: 'web',
    repo: GH + 'Angular-Projeto1',
    tagline: { pt: 'Primeiros passos com Angular', en: 'First steps with Angular' },
    desc: { pt: 'Aplicação de estudo com Angular e TypeScript.', en: 'A study app with Angular and TypeScript.' },
    tech: ['angular', 'typescript', 'html'],
  },
  {
    id: 'detona-ralph',
    name: 'Detona Ralph',
    category: 'web',
    repo: GH + 'DetonaRalph-DIO',
    tagline: { pt: 'Jogo no navegador · DIO', en: 'Browser game · DIO' },
    desc: { pt: 'Jogo de reflexo em JavaScript puro, feito no bootcamp da DIO.', en: 'A reflex game in vanilla JavaScript, built during a DIO bootcamp.' },
    tech: ['javascript', 'html', 'css'],
  },
  {
    id: 'rest-countries',
    name: 'REST Countries',
    category: 'web',
    repo: GH + 'API-RestCountries',
    tagline: { pt: 'Consumo de API pública', en: 'Consuming a public API' },
    desc: { pt: 'Listagem e busca de países consumindo a API REST Countries.', en: 'Country listing and search using the REST Countries API.' },
    tech: ['javascript', 'html', 'css'],
  },
  {
    id: 'antigravity',
    name: 'Antigravity Project',
    category: 'web',
    repo: GH + 'antigravity-project',
    tagline: { pt: 'Projeto 100% gerenciado por IA', en: 'A fully AI-managed project' },
    desc: {
      pt: 'Meu primeiro projeto feito inteiramente no Antigravity, com o desenvolvimento conduzido por agentes de IA.',
      en: 'My first project built entirely in Antigravity, with development driven by AI agents.',
    },
    tech: ['ai', 'javascript', 'python'],
  },

  /* ---------------- Back-end & APIs ---------------- */
  {
    id: 'api-cs',
    name: 'API em C#',
    category: 'backend',
    repo: GH + 'API-CS',
    tagline: { pt: 'Minha primeira API ASP.NET', en: 'My first ASP.NET API' },
    desc: { pt: 'Primeira API REST em ASP.NET Core com C#.', en: 'My first REST API with ASP.NET Core and C#.' },
    tech: ['csharp', 'dotnet'],
  },
  {
    id: 'api-base',
    name: 'API Base',
    category: 'backend',
    repo: GH + 'API-Base',
    tagline: { pt: 'Node + Prisma', en: 'Node + Prisma' },
    desc: { pt: 'Base de API REST em Node.js com Prisma ORM.', en: 'A REST API starter in Node.js with Prisma ORM.' },
    tech: ['node', 'express', 'javascript'],
  },
  {
    id: 'django-server',
    name: 'Django Server',
    category: 'backend',
    repo: GH + 'django-server',
    tagline: { pt: 'Padrão MTV na prática', en: 'The MTV pattern in practice' },
    desc: {
      pt: 'CRUD de usuários em Django para entender o padrão MTV e o ciclo de vida de uma requisição.',
      en: 'A Django user CRUD to learn the MTV pattern and the request lifecycle.',
    },
    tech: ['python', 'django', 'sqlite'],
  },
  {
    id: 'flask',
    name: 'Server Flask',
    category: 'backend',
    repo: GH + 'Meu-primeiro-server-flask',
    tagline: { pt: 'Primeiro servidor em Flask', en: 'First Flask server' },
    desc: { pt: 'Meu primeiro servidor web em Python com Flask.', en: 'My first Python web server with Flask.' },
    tech: ['python', 'flask'],
  },
  {
    id: 'n8n-docker',
    name: 'n8n + Docker',
    category: 'backend',
    repo: GH + 'n8n-docker',
    tagline: { pt: 'Automação self-hosted', en: 'Self-hosted automation' },
    desc: { pt: 'Docker Compose para rodar o n8n localmente.', en: 'Docker Compose setup to run n8n locally.' },
    tech: ['n8n', 'docker'],
  },

  /* ---------------- IA & Dados ---------------- */
  {
    id: 'visao-computacional',
    name: 'Visão computacional',
    category: 'ai',
    repo: GH + 'nlw_visao_computacional_1',
    tagline: { pt: 'NLW · Rocketseat', en: 'NLW · Rocketseat' },
    desc: {
      pt: 'Atividades de visão computacional com machine learning e Python feitas no NLW da Rocketseat.',
      en: 'Computer vision exercises with machine learning and Python from Rocketseat’s NLW.',
    },
    tech: ['python', 'jupyter'],
  },
  {
    id: 'analise-imagens',
    name: 'Análise de imagens',
    category: 'ai',
    repo: GH + 'Modelo-de-analise-imagens-ML',
    tagline: { pt: 'Classificação com TensorFlow', en: 'Classification with TensorFlow' },
    desc: {
      pt: 'Modelo de análise de imagens com TensorFlow, do curso de machine learning do C-Jovem.',
      en: 'An image analysis model with TensorFlow from the C-Jovem machine learning course.',
    },
    tech: ['tensorflow', 'python', 'jupyter'],
  },
  {
    id: 'regressao-linear',
    name: 'Regressão linear',
    category: 'ai',
    repo: GH + 'Regressao_Linear',
    tagline: { pt: 'C-Jovem', en: 'C-Jovem' },
    desc: { pt: 'Modelo de regressão linear em Python.', en: 'A linear regression model in Python.' },
    tech: ['python', 'sklearn', 'pandas'],
  },
  {
    id: 'knn',
    name: 'K-Nearest Neighbors',
    category: 'ai',
    repo: GH + 'k-nearest-neighbors',
    tagline: { pt: 'C-Jovem', en: 'C-Jovem' },
    desc: { pt: 'Classificação com o algoritmo KNN.', en: 'Classification with the KNN algorithm.' },
    tech: ['python', 'sklearn'],
  },

  /* ---------------- Acadêmico & eventos ---------------- */
  {
    id: 'hackathon-lei-do-bem',
    featured: true,
    name: 'Hackathon STS 2026 · Lei do Bem',
    category: 'academic',
    repo: 'https://github.com/Faculdade-Senac-ADS-PI/backend-hackathon',
    tagline: { pt: 'Hackathon Banco do Nordeste · Senac', en: 'Banco do Nordeste hackathon · Senac' },
    desc: {
      pt: 'Sistema de apoio à análise de elegibilidade da Lei do Bem, com CRM para analistas e administradores, avaliação pelos critérios do Manual de Frascati e assistente de normas com IA (RAG). Back-end em .NET 8 com Clean Architecture, DDD e PostgreSQL + pgvector; front em Next.js 15.',
      en: 'Decision-support system for Lei do Bem (Brazil’s R&D tax incentive) eligibility, with a CRM for analysts and admins, Frascati Manual criteria scoring and an AI rules assistant (RAG). .NET 8 back end with Clean Architecture, DDD and PostgreSQL + pgvector; Next.js 15 front end.',
    },
    tech: ['csharp', 'dotnet', 'postgresql', 'ai', 'nextjs', 'typescript', 'tailwind', 'docker'],
  },
  {
    id: 'chamaserv',
    featured: true,
    name: 'ChamaServ',
    category: 'academic',
    repo: 'https://github.com/Faculdade-Senac-ADS-PI/PI-Backend',
    demo: 'https://faculdade-senac-ads-pi.github.io/PI-Docs/',
    tagline: { pt: 'Projeto Integrador · ADS Senac', en: 'Capstone project · ADS Senac' },
    desc: {
      pt: 'Plataforma para divulgar serviços e contratar profissionais autônomos. API REST em Django com JWT, busca e filtros, documentação Swagger e testes; front em React + Vite + Tailwind; documentação com modelo C4 e ADRs publicada em Docusaurus.',
      en: 'A platform to advertise services and hire freelance professionals. Django REST API with JWT, search and filters, Swagger docs and tests; React + Vite + Tailwind front end; C4 and ADR documentation published with Docusaurus.',
    },
    tech: ['python', 'django', 'postgresql', 'react', 'vite', 'tailwind', 'javascript'],
  },
  {
    id: 'techlab-poo',
    name: 'Techlab POO',
    category: 'academic',
    repo: GH + 'Projeto-Techlab-POO',
    tagline: { pt: 'POO e persistência · Senac', en: 'OOP and persistence · Senac' },
    desc: {
      pt: 'Projeto da disciplina de Programação Orientada a Objetos e Persistência no Senac.',
      en: 'Project for the Object-Oriented Programming and Persistence course at Senac.',
    },
    tech: ['java'],
  },
  {
    id: 'c-faculdade',
    name: 'Programação em C',
    category: 'academic',
    repo: GH + 'CadeiraFacul-C',
    tagline: { pt: 'Atividades da faculdade', en: 'College exercises' },
    desc: { pt: 'Atividades e projeto da disciplina de C no Senac.', en: 'Exercises and the final project for the C course at Senac.' },
    tech: ['c'],
  },
  {
    id: 'devday',
    name: 'DevDay — Desafio 1',
    category: 'academic',
    repo: GH + 'DevDay-Desafio1',
    tagline: { pt: 'Hackathon · Digital College', en: 'Hackathon · Digital College' },
    desc: {
      pt: 'Desafio do hackathon do Dia do Programador na Digital College.',
      en: "Challenge from the Programmer's Day hackathon at Digital College.",
    },
    tech: ['javascript', 'html', 'css'],
  },
  {
    id: 'recruiting-day',
    name: 'Recruiting Day',
    category: 'academic',
    repo: GH + 'RecruitingDay-Desafio',
    tagline: { pt: 'Desafio relâmpago', en: 'Speed challenge' },
    desc: { pt: 'Página criada rapidamente durante um evento de recrutamento.', en: 'A page built quickly during a recruiting event.' },
    tech: ['html', 'css'],
  },
]
