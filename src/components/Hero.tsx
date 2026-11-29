import { motion } from 'motion/react'
import { profile } from '../data/profile'
import { useI18n } from '../i18n/I18nProvider'

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export function Hero() {
  const { t, l } = useI18n()

  return (
    <section
      id="inicio"
      className="relative flex min-h-svh flex-col justify-between px-4 pt-24 pb-10 sm:px-6 md:flex-row md:items-center md:pb-0"
    >
      {/* Mantém o texto acima do avatar e some conforme rola */}
      <div className="hero-fade relative z-10 md:w-1/2">
        <motion.p {...rise(0.1)} className="font-script text-3xl text-accent sm:text-4xl">
          {t('hero.greet')}
        </motion.p>
        <h1 className="font-display leading-[0.85] font-bold tracking-tight">
          <motion.span {...rise(0.2)} className="block text-[clamp(3.5rem,12vw,9.5rem)]">
            {profile.firstName}
          </motion.span>
          <motion.span
            {...rise(0.3)}
            className="block text-[clamp(3.5rem,12vw,9.5rem)] text-transparent [-webkit-text-stroke:2px_var(--ink)]"
          >
            {profile.lastName}
          </motion.span>
        </h1>
      </div>

      <div className="hero-fade relative z-10 text-right md:w-1/2">
        <motion.p {...rise(0.45)} className="font-mono text-xs tracking-wider text-muted sm:text-sm">
          {profile.stackLine}
        </motion.p>
        <motion.h2
          {...rise(0.55)}
          className="font-display text-[clamp(2rem,5.5vw,4.5rem)] leading-[0.9] font-bold tracking-tight"
        >
          <span className="block">{t('hero.role1')}</span>
          <span className="block text-accent">{t('hero.role2')}</span>
        </motion.h2>
        <motion.p {...rise(0.65)} className="mt-3 font-mono text-xs text-muted">
          {l(profile.location)}
        </motion.p>
        <motion.a
          {...rise(0.75)}
          href="#projetos"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-brand-ink transition hover:brightness-110"
        >
          {t('hero.cta')} →
        </motion.a>
      </div>

      <a
        href="#sobre"
        className="hero-fade absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-muted uppercase md:flex"
      >
        {t('hero.scroll')}
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-accent to-transparent" />
      </a>
    </section>
  )
}
