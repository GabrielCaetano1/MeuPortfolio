import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useMemo, useRef } from 'react'
import { profile } from '../data/profile'
import { useI18n } from '../i18n/I18nProvider'

type Word = { text: string; hl: boolean }

/** Quebra o texto em palavras; trechos entre ** ficam destacados */
function toWords(text: string): Word[] {
  let on = false
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((raw) => {
      const hl = on || raw.startsWith('**')
      if ((raw.match(/\*\*/g)?.length ?? 0) % 2 === 1) on = !on
      return { text: raw.replaceAll('**', ''), hl }
    })
}

export function About() {
  const { t, l } = useI18n()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.6', 'end end'] })
  const words = useMemo(() => toWords(l(profile.about)), [l])

  return (
    <section id="sobre" ref={ref} className="relative h-[180vh]">
      <div className="sticky top-0 flex min-h-svh items-center px-4 py-24 sm:px-6">
        <div className="mx-auto w-full max-w-7xl md:pl-[46%]">
          <p className="mb-6 font-script text-3xl text-accent">{t('about.tag')}</p>
          <p className="font-display text-[clamp(1.35rem,2.6vw,2.3rem)] leading-snug font-medium">
            {words.map((w, i) => (
              <RevealWord key={`${w.text}-${i}`} word={w} index={i} total={words.length} progress={scrollYProgress} />
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}

function RevealWord({
  word,
  index,
  total,
  progress,
}: {
  word: Word
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const start = (index / total) * 0.85
  const opacity = useTransform(progress, [start, start + 0.08], [0.15, 1])
  return (
    <motion.span style={{ opacity }} className={word.hl ? 'text-accent' : undefined}>
      {word.text}{' '}
    </motion.span>
  )
}
