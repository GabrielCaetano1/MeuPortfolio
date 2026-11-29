import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { services } from '../data/services'
import { useI18n } from '../i18n/I18nProvider'
import { MixTitle, Reveal, TechTag } from './ui'

const DeskStage = lazy(() => import('../three/DeskStage'))

/** Renderiza os filhos só quando o bloco chega a ~1 tela de distância (e mantém depois) */
function NearViewport({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || near) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true)
      },
      { rootMargin: '100% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [near])

  return (
    <div ref={ref} className="absolute inset-0">
      {near && children}
    </div>
  )
}

export function Services() {
  const { t, l } = useI18n()
  const [open, setOpen] = useState(0)

  return (
    <section id="servicos" className="relative bg-bg px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <MixTitle script={t('services.t1')} bold={t('services.t2')} />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div id="desk-stage" className="relative aspect-[16/11] w-full">
            <div className="bg-grid absolute inset-0" aria-hidden="true" />
            {/* A cena da mesa só é criada perto de entrar na tela: não compete com o avatar do topo */}
            <NearViewport>
              <Suspense fallback={null}>
                <DeskStage />
              </Suspense>
            </NearViewport>
          </div>

          <div className="space-y-4">
            {services.map((svc, i) => {
              const isOpen = open === i
              return (
                <Reveal key={svc.title.pt} delay={i * 0.08}>
                  <article className="corners border border-dashed border-line bg-surface/60 backdrop-blur-sm">
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left font-display text-base font-bold tracking-wide sm:text-lg"
                      >
                        <span>
                          <span className="mr-3 font-mono text-xs text-accent">0{i + 1}</span>
                          {l(svc.title)}
                        </span>
                        <ChevronDown
                          size={18}
                          className={`shrink-0 text-muted transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5">
                            <h4 className="font-mono text-[11px] tracking-widest text-muted uppercase">
                              {t('label.desc')}
                            </h4>
                            <p className="mt-1 text-sm leading-relaxed">{l(svc.desc)}</p>
                            <h4 className="mt-4 font-mono text-[11px] tracking-widest text-muted uppercase">
                              {t('label.skills')}
                            </h4>
                            <ul className="mt-2 flex flex-wrap gap-2">
                              {svc.tech.map((k) => (
                                <TechTag key={k} k={k} />
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
