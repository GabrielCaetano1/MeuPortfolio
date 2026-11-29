<div align="center">

<img src="public/og-image.png" alt="Gabriel.Dev — Desenvolvedor Full-Stack" width="720" />

# Gabriel.Dev — Portfólio

Site pessoal de página única com avatar 3D interativo, projetos, habilidades e carreira.
Bilíngue (PT/EN) e com tema escuro e claro.

![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-R3F-000000?style=for-the-badge&logo=threedotjs&logoColor=white)

</div>

---

## ✨ Destaques

- **Avatar 3D chibi** feito em código com React Three Fiber: cel-shading (`MeshToonMaterial`), contorno de desenho (`<Outlines />` do drei), olhar que segue o cursor, piscadas e balanço.
- **Coreografia de rolagem:** no hero o avatar aparece de corpo inteiro; no "Sobre" a câmera se aproxima e ele vai para a esquerda; em "O que eu faço" ele está sentado à mesa, digitando no notebook, com um monitor de código animado.
- **Projetos** com destaques, filtro por categoria e estudos de caso em modal para os projetos de código privado.
- **PT/EN** e **tema escuro/claro** (verde floresta `#2F4A3A` e areia `#E8D8B9`), com preferência salva no navegador.
- **Desempenho:** o 3D fica num chunk carregado sob demanda, pausa fora da tela, limita o DPR e respeita `prefers-reduced-motion`.

## 🧱 Stack

| Camada | Tecnologias |
| --- | --- |
| Interface | React 19, TypeScript, Vite, Tailwind CSS v4, Motion, lucide-react |
| 3D | Three.js, @react-three/fiber, @react-three/drei |
| Qualidade | `tsc` (modo estrito), oxlint |

## 🚀 Rodando localmente

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
npm run preview  # serve o build
npm run lint
```

## ✏️ Onde editar o conteúdo

Todo o texto fica em `src/data/`, com versão `pt` e `en` em cada campo:

| Arquivo | Conteúdo |
| --- | --- |
| `src/data/profile.ts` | Nome, links, e-mail, currículo e o texto "Sobre mim" (trechos entre `**` ficam destacados) |
| `src/data/projects.ts` | Projetos: `featured`, `category`, `repo`, `demo`, `image`, `logo` e estudo de caso |
| `src/data/career.ts` | Experiência e formação |
| `src/data/services.ts` | Cards de "O que eu faço" |
| `src/data/skills.ts` | Catálogo de tecnologias (ícones Devicon) e grupos da seção "Tecnologias" |
| `src/i18n/pt.ts`, `src/i18n/en.ts` | Textos fixos da interface |

Imagens e logos dos projetos ficam em `public/projects/`.
Para exibir o botão de currículo, coloque o PDF em `public/cv.pdf` e defina `cvUrl: '/cv.pdf'` em `profile.ts`.

## 🗂️ Estrutura

```
src/
├── components/   seções da página (Hero, About, Services, TechGrid, Career, Projects, Contact)
├── three/        cenas 3D: Avatar, AvatarStage (hero/sobre), DeskStage (mesa), materiais toon
├── data/         conteúdo editável
├── i18n/         provedor de idioma e dicionários
└── theme/        provedor de tema escuro/claro
```

## ☁️ Deploy

É um site estático: funciona em Vercel, Netlify ou GitHub Pages.
Na Vercel, importe o repositório com o framework **Vite**, comando `npm run build` e saída `dist`.

---

<div align="center">

Feito por **Gabriel Caetano** · [LinkedIn](https://www.linkedin.com/in/gabriel-caetano-492a512bb/) · [GitHub](https://github.com/GabrielCaetano1)

</div>
