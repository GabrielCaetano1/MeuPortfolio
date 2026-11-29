import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { lazy, Suspense, useState } from 'react'
import { services } from '../data/services'
import { useI18n } from '../i18n/I18nProvider'
import { MixTitle, Reveal, TechTag } from './ui'

const DeskStage = lazy(() => import('../three/DeskStage'))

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
            <Suspense fallback={null}>
              <DeskStage />
            </Suspense>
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
