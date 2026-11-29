import type { L } from '../i18n/I18nProvider'
import type { TechKey } from './skills'

export type Service = { title: L; desc: L; tech: TechKey[] }

export const services: Service[] = [
  {
    title: { pt: 'DESENVOLVIMENTO WEB FULL-STACK', en: 'FULL-STACK WEB DEVELOPMENT' },
    desc: {
      pt: 'Aplicações web completas, da modelagem do banco à interface: SPAs rápidas com code-splitting, autenticação segura, dashboards e fluxos de negócio de ponta a ponta.',
      en: 'End-to-end web applications, from database modeling to the UI: fast SPAs with code-splitting, secure authentication, dashboards and complete business flows.',
    },
    tech: ['react', 'typescript', 'nextjs', 'vite', 'tailwind', 'node'],
  },
  {
    title: { pt: 'APIs & BACK-END', en: 'APIs & BACK END' },
    desc: {
      pt: 'APIs REST com Clean Architecture e SOLID, autenticação JWT com refresh token, controle de acesso por perfil, integrações (WhatsApp, ERP), testes automatizados e deploy com Docker.',
      en: 'REST APIs built with Clean Architecture and SOLID, JWT auth with refresh tokens, role-based access control, integrations (WhatsApp, ERP), automated tests and Docker deployments.',
    },
    tech: ['csharp', 'dotnet', 'postgresql', 'python', 'django', 'docker'],
  },
  {
    title: { pt: 'IA & AUTOMAÇÃO', en: 'AI & AUTOMATION' },
    desc: {
      pt: 'Ferramentas para agentes de código com múltiplos modelos (locais e em nuvem), modelos de machine learning e visão computacional, e automação de processos com n8n.',
      en: 'Tooling for coding agents across multiple models (local and cloud), machine learning and computer vision models, and process automation with n8n.',
    },
    tech: ['ai', 'python', 'pytorch', 'tensorflow', 'jupyter', 'n8n'],
  },
]
