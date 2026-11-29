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
    private: true,
    logo: '/projects/wave-logo.svg',
    logoDark: true,
    category: 'web',
    tagline: { pt: 'Ecossistema digital · Grupo Illa', en: 'Digital ecosystem · Grupo Illa' },
    desc: {
      pt: 'Plataforma única que centraliza operação, estoque, eventos, rotinas, finanças e governança de todas as casas do grupo. São 10 módulos sob um login único (SSO) com permissões por módulo e perfil, PWA instalável e relatórios automáticos no WhatsApp. Sou o principal contribuidor do projeto.',
      en: 'A single platform that runs operations, inventory, events, routines, finance and governance for every venue in the group. Ten modules behind single sign-on with per-module role permissions, an installable PWA and automated WhatsApp reports. I am the project’s top contributor.',
    },
    tech: ['nextjs', 'react', 'typescript', 'supabase', 'postgresql', 'tailwind', 'csharp', 'dotnet', 'docker', 'whatsapp', 'playwright', 'vitest'],
    caseStudy: {
      problem: {
        pt: 'A operação das casas do Grupo Illa estava espalhada em planilhas, grupos de mensagem e sistemas isolados para turnos, estoque, eventos, rotinas e finanças. O Wave reúne tudo em um só lugar, com os mesmos usuários, permissões e dados para todas as unidades.',
        en: 'Operations across Grupo Illa’s venues were scattered across spreadsheets, chat groups and isolated tools for shifts, inventory, events, routines and finance. Wave brings it all into one place, with the same users, permissions and data for every unit.',
      },
      flow: [
        { pt: 'Diário de Bordo: turnos, caixa, ocorrências, rupturas com alerta e relatórios em PDF.', en: 'Logbook: shifts, cash flow, incidents, stock-out alerts and PDF reports.' },
        { pt: 'Fuel: estoque e inventários com contagem móvel offline/online, compras emergenciais com aprovação e CMV.', en: 'Fuel: inventory with offline/online mobile counts, emergency purchases with approval and COGS.' },
        { pt: 'Stork: eventos e encomendas, com propostas, contratos, pagamentos parcelados e link público seguro.', en: 'Stork: events and orders with proposals, contracts, split payments and a secure public link.' },
        { pt: 'Pulse e Route: indicadores pelo método Falconi e checklists de abertura/fechamento com fotos e agendamento automático.', en: 'Pulse and Route: Falconi-method KPIs and opening/closing checklists with photos and automatic scheduling.' },
        { pt: 'Flow e Forge: controladoria (razão, conciliação, DRE) e simulador de custo de mão de obra.', en: 'Flow and Forge: controllership (ledger, reconciliation, P&L) and a labor-cost simulator.' },
        { pt: 'Sonar: BI e envio automático de relatórios e alertas pelo WhatsApp.', en: 'Sonar: BI and automated report and alert delivery over WhatsApp.' },
      ],
      architecture: [
        { pt: 'Monolito moderno em Next.js 15 (App Router) com Route Groups por módulo e alternador de módulos em qualquer tela.', en: 'Modern Next.js 15 monolith (App Router) with per-module Route Groups and a module switcher on every screen.' },
        { pt: 'Supabase (PostgreSQL + Auth) com RBAC granular por módulo e perfil, e rotinas agendadas com pg_cron.', en: 'Supabase (PostgreSQL + Auth) with granular per-module RBAC and scheduled jobs via pg_cron.' },
        { pt: 'WaveBack: API em .NET 10 com Clean Architecture (Domain, Application, Infrastructure, Api), em migração gradual dos módulos.', en: 'WaveBack: .NET 10 API with Clean Architecture (Domain, Application, Infrastructure, Api), gradually taking over modules.' },
        { pt: 'Portal Externo isolado para clientes: BFF com validação zod, gateway autenticado, CSP e cabeçalhos de segurança, webhooks de pagamento.', en: 'Isolated external portal for clients: BFF with zod validation, authenticated gateway, CSP and security headers, payment webhooks.' },
        { pt: 'CI/CD no GitHub Actions, testes com Vitest, Playwright e k6, e documentação em Docusaurus com ADRs.', en: 'CI/CD on GitHub Actions, tests with Vitest, Playwright and k6, and Docusaurus docs with ADRs.' },
      ],
      results: [
        { pt: '10 módulos ativos em uma plataforma única com login único para todas as casas.', en: '10 live modules in a single platform with single sign-on for every venue.' },
        { pt: 'Versão 2.4 em produção, com PWA instalável e modos TV para acompanhamento nas lojas.', en: 'Version 2.4 in production, with an installable PWA and TV modes for in-store monitoring.' },
        { pt: 'Mais de 850 commits meus no repositório principal.', en: 'Over 850 of my commits in the main repository.' },
      ],
    },
  },
  {
    id: 'hermes',
    name: 'Hermes',
    featured: true,
    private: true,
    logo: '/projects/hermes-logo.webp',
    category: 'backend',
    tagline: { pt: 'Plataforma B2B de compras · Grupo Illa', en: 'B2B purchasing platform · Grupo Illa' },
    desc: {
      pt: 'Plataforma de compras para uma rede de restaurantes com matriz e filiais. Cobre o ciclo inteiro: cotação com fornecedores por link no WhatsApp, mapa de preços, pedido por fornecedor e unidade, recebimento e nota fiscal, com caixa de aprovações por alçada e dashboard de KPIs.',
      en: 'Purchasing platform for a restaurant group with HQ and branches. It covers the whole cycle: supplier quotes via WhatsApp links, price map, orders per supplier and unit, receiving and invoices, plus tiered approvals and a KPI dashboard.',
    },
    tech: ['csharp', 'dotnet', 'postgresql', 'react', 'typescript', 'tailwind', 'mui', 'docker', 'whatsapp', 'vitest', 'playwright'],
    caseStudy: {
      problem: {
        pt: 'As compras da rede dependiam de uma plataforma de cotações lenta (≈3,1 MB de JavaScript em ~200 requisições) e de muito trabalho manual entre compradores, gestores e fornecedores. O Hermes nasceu para ser uma alternativa mais rápida, segura e adaptada ao fluxo real da empresa.',
        en: 'Purchasing relied on a slow quoting platform (≈3.1 MB of JavaScript across ~200 requests) and a lot of manual work between buyers, managers and suppliers. Hermes was built as a faster, safer alternative shaped around the company’s real workflow.',
      },
      flow: [
        { pt: 'Rascunho da cotação com quantidades divididas por unidade (multi-filial).', en: 'Quote draft with quantities split per unit (multi-branch).' },
        { pt: 'Envio de um link exclusivo para cada fornecedor via WhatsApp (Evolution API).', en: 'A unique link sent to each supplier over WhatsApp (Evolution API).' },
        { pt: 'Portal do fornecedor sem login: vê só os itens que oferta, salva rascunho e envia preços.', en: 'Login-free supplier portal: sees only the items they offer, saves drafts and submits prices.' },
        { pt: 'Mapa de preços com escolha automática ou manual do vencedor.', en: 'Price map with automatic or manual winner selection.' },
        { pt: 'Fechamento em um pedido por fornecedor e unidade, com aprovação por alçada.', en: 'Closing into one order per supplier and unit, with tiered approval.' },
        { pt: 'Recebimento da mercadoria e registro da nota fiscal.', en: 'Goods receiving and invoice registration.' },
      ],
      architecture: [
        { pt: 'API em .NET 10 com Clean Architecture (Domain, Application, Infrastructure, Api) e SOLID.', en: '.NET 10 API with Clean Architecture (Domain, Application, Infrastructure, Api) and SOLID.' },
        { pt: 'PostgreSQL 18, contrato OpenAPI/Swagger e tipos do front gerados a partir dele.', en: 'PostgreSQL 18, OpenAPI/Swagger contract with front-end types generated from it.' },
        { pt: 'JWT de 15 min + refresh token rotativo em cookie httpOnly; RBAC por perfil e por unidade.', en: '15-min JWT + rotating refresh token in an httpOnly cookie; RBAC per role and per unit.' },
        { pt: 'Front em React 19 + TypeScript strict + Vite, code-splitting por rota, access token só em memória.', en: 'React 19 + strict TypeScript + Vite front end, per-route code-splitting, access token kept in memory only.' },
        { pt: 'Decisões registradas em ADRs, diagramas C4, Docker para dev, e2e, observabilidade e produção na VPS.', en: 'Decisions recorded as ADRs, C4 diagrams, Docker for dev, e2e, observability and VPS production.' },
      ],
      results: [
        { pt: 'Bundle inicial < 100 KB gzip (antes ≈3,1 MB sem bundle).', en: 'Initial bundle < 100 KB gzip (previously ≈3.1 MB unbundled).' },
        { pt: 'Dashboard carregado em uma única requisição.', en: 'Dashboard loaded in a single request.' },
        { pt: '126 testes automatizados no back-end; testes unitários, de integração e e2e no front.', en: '126 automated back-end tests; unit, integration and e2e tests on the front end.' },
      ],
    },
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
