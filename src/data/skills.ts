import type { L } from '../i18n/I18nProvider'

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/'
const dev = (path: string) => `${DEVICON}${path}.svg`
const svg = (body: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${body}</svg>`)}`

export type Tech = { label: string; icon: string; invertDark?: boolean }

/** Catálogo de tecnologias. As chaves são usadas em projects.ts e services.ts. */
export const TECH = {
  javascript: { label: 'JavaScript', icon: dev('javascript/javascript-original') },
  typescript: { label: 'TypeScript', icon: dev('typescript/typescript-original') },
  python: { label: 'Python', icon: dev('python/python-original') },
  csharp: { label: 'C#', icon: dev('csharp/csharp-original') },
  java: { label: 'Java', icon: dev('java/java-original') },
  c: { label: 'C', icon: dev('c/c-original') },
  html: { label: 'HTML', icon: dev('html5/html5-original') },
  css: { label: 'CSS', icon: dev('css3/css3-original') },

  react: { label: 'React', icon: dev('react/react-original') },
  nextjs: { label: 'Next.js', icon: dev('nextjs/nextjs-original'), invertDark: true },
  angular: { label: 'Angular', icon: dev('angular/angular-original') },
  tailwind: { label: 'Tailwind CSS', icon: dev('tailwindcss/tailwindcss-original') },
  vite: { label: 'Vite', icon: dev('vitejs/vitejs-original') },
  mui: { label: 'Material UI', icon: dev('materialui/materialui-original') },

  node: { label: 'Node.js', icon: dev('nodejs/nodejs-original') },
  express: { label: 'Express', icon: dev('express/express-original'), invertDark: true },
  dotnet: { label: '.NET', icon: dev('dotnetcore/dotnetcore-original') },
  django: { label: 'Django', icon: dev('django/django-plain'), invertDark: true },
  flask: { label: 'Flask', icon: dev('flask/flask-original'), invertDark: true },
  swagger: { label: 'Swagger', icon: dev('swagger/swagger-original') },

  postgresql: { label: 'PostgreSQL', icon: dev('postgresql/postgresql-original') },
  mysql: { label: 'MySQL', icon: dev('mysql/mysql-original') },
  sqlite: { label: 'SQLite', icon: dev('sqlite/sqlite-original') },
  supabase: { label: 'Supabase', icon: dev('supabase/supabase-original') },

  docker: { label: 'Docker', icon: dev('docker/docker-original') },
  git: { label: 'Git', icon: dev('git/git-original') },
  github: { label: 'GitHub', icon: dev('github/github-original'), invertDark: true },
  linux: { label: 'Linux', icon: dev('linux/linux-original') },
  vitest: { label: 'Vitest', icon: dev('vitest/vitest-original') },
  playwright: { label: 'Playwright', icon: dev('playwright/playwright-original') },

  pytorch: { label: 'PyTorch', icon: dev('pytorch/pytorch-original') },
  tensorflow: { label: 'TensorFlow', icon: dev('tensorflow/tensorflow-original') },
  jupyter: { label: 'Jupyter', icon: dev('jupyter/jupyter-original') },
  pandas: { label: 'Pandas', icon: dev('pandas/pandas-original'), invertDark: true },
  sklearn: { label: 'scikit-learn', icon: dev('scikitlearn/scikitlearn-original') },

  // Sem logotipo no Devicon: ícones genéricos desenhados aqui
  n8n: {
    label: 'n8n',
    icon: svg(
      '<g fill="none" stroke="#ea4b71" stroke-width="2.6"><circle cx="6" cy="16" r="3.4"/><circle cx="16" cy="9" r="3.4"/><circle cx="16" cy="23" r="3.4"/><circle cx="26" cy="16" r="3.4"/><path d="M9.4 16h3.2M19.4 9l3.6 5.2M19.4 23l3.6-5.2"/></g>',
    ),
  },
  ai: {
    label: 'LLMs & agentes',
    icon: svg(
      '<path d="M16 3l2.6 7.4L26 13l-7.4 2.6L16 23l-2.6-7.4L6 13l7.4-2.6z" fill="#2f4a3a"/><path d="M25 20l1.2 3.3 3.3 1.2-3.3 1.2L25 29l-1.2-3.3-3.3-1.2 3.3-1.2z" fill="#8cbf9e"/>',
    ),
  },
  whatsapp: {
    label: 'WhatsApp API',
    icon: svg(
      '<path d="M16 4a12 12 0 0 0-10.4 18L4 28l6.2-1.6A12 12 0 1 0 16 4z" fill="#25d366"/><path d="M12 10.5c.4-.9 1.4-.8 1.7 0l.9 2.2c.2.4 0 .8-.3 1.1l-.6.6c.8 1.6 2.2 3 3.8 3.8l.6-.6c.3-.3.7-.5 1.1-.3l2.2.9c.8.3.9 1.3 0 1.7-1.1.6-2.4.8-3.6.3a12 12 0 0 1-6.1-6.1c-.5-1.2-.3-2.5.5-3.6z" fill="#fff"/>',
    ),
  },
  scraping: {
    label: 'Web scraping',
    icon: svg(
      '<g fill="none" stroke="#5aa8ff" stroke-width="2.2" stroke-linecap="round"><rect x="4" y="6" width="24" height="18" rx="3"/><path d="M4 11h24M10 16l-2.5 2.5L10 21M22 16l2.5 2.5L22 21M17.5 15.5l-3 6"/></g>',
    ),
  },
} satisfies Record<string, Tech>

export type TechKey = keyof typeof TECH

/** Grupos exibidos na seção "Tecnologias" */
export const TECH_GROUPS: { title: L; keys: TechKey[] }[] = [
  {
    title: { pt: 'Linguagens', en: 'Languages' },
    keys: ['typescript', 'javascript', 'csharp', 'python', 'java', 'c', 'html', 'css'],
  },
  {
    title: { pt: 'Front-end', en: 'Front end' },
    keys: ['react', 'nextjs', 'vite', 'tailwind', 'mui', 'angular'],
  },
  {
    title: { pt: 'Back-end & dados', en: 'Back end & data' },
    keys: ['dotnet', 'node', 'express', 'django', 'flask', 'postgresql', 'mysql', 'sqlite', 'supabase', 'swagger'],
  },
  {
    title: { pt: 'IA & automação', en: 'AI & automation' },
    keys: ['ai', 'pytorch', 'tensorflow', 'sklearn', 'pandas', 'jupyter', 'n8n'],
  },
  {
    title: { pt: 'Ferramentas & qualidade', en: 'Tooling & quality' },
    keys: ['git', 'github', 'docker', 'linux', 'vitest', 'playwright'],
  },
]
