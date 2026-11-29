import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Adiciona <link rel="modulepreload"> para o chunk do avatar do hero e suas dependências
 * (Three.js / R3F). Assim o navegador baixa o 3D em paralelo com o bundle principal,
 * em vez de só começar depois que o React monta a página.
 */
function preloadHeroAvatar(): Plugin {
  return {
    name: 'preload-hero-avatar',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const bundle = ctx.bundle
        if (!bundle) return
        const chunks = Object.values(bundle).filter((c) => c.type === 'chunk')
        const stage = chunks.find((c) => c.facadeModuleId?.replace(/\\/g, '/').endsWith('src/three/AvatarStage.tsx'))
        if (!stage) return

        // Chunk do avatar + imports estáticos dele, menos o bundle principal (já carregado pelo HTML)
        const files = new Set<string>()
        const visit = (fileName: string) => {
          const chunk = chunks.find((c) => c.fileName === fileName)
          if (!chunk || chunk.isEntry || files.has(fileName)) return
          files.add(fileName)
          chunk.imports.forEach(visit)
        }
        visit(stage.fileName)

        return [...files].map((file) => ({
          tag: 'link',
          attrs: { rel: 'modulepreload', crossorigin: '', href: `/${file}` },
          injectTo: 'head' as const,
        }))
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), preloadHeroAvatar()],
  // O chunk do Three.js (~260 KB gzip) é carregado sob demanda, mas pré-carregado em paralelo
  build: { chunkSizeWarningLimit: 1100 },
})
