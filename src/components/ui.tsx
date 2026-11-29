import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { TECH, type TechKey } from '../data/skills'

/** Ícone de tecnologia (Devicon ou SVG próprio) */
export function TechIcon({ k, size = 20, className = '' }: { k: TechKey; size?: number; className?: string }) {
  const tech = TECH[k]
  return (
    <img
      src={tech.icon}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      className={`${'invertDark' in tech && tech.invertDark ? 'invert-dark' : ''} ${className}`}
    />
  )
}

/** Etiqueta com ícone + nome da tecnologia */
export function TechTag({ k }: { k: TechKey }) {
  return (
    <li className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-xs text-muted">
      <TechIcon k={k} size={14} />
      {TECH[k].label}
    </li>
  )
}

/** Título em duas partes: palavra "manuscrita" + palavra em destaque */
export function MixTitle({ script, bold, className = '' }: { script: string; bold: string; className?: string }) {
  return (
    <Reveal>
      <h2 className={`font-display leading-[0.9] font-bold tracking-tight ${className}`}>
        <span className="block font-script text-4xl font-medium text-accent normal-case sm:text-5xl">{script}</span>
        <span className="block text-5xl uppercase sm:text-7xl">{bold}</span>
      </h2>
    </Reveal>
  )
}

/** Aparece com leve subida ao entrar na tela */
export function Reveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li'
}) {
  const Tag = as === 'li' ? motion.li : motion.div
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}

/** Botão/link no estilo do site */
export function ButtonLink({
  href,
  children,
  variant = 'solid',
  external = true,
}: {
  href: string
  children: ReactNode
  variant?: 'solid' | 'ghost'
  external?: boolean
}) {
  const base =
    'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer'
  const styles =
    variant === 'solid'
      ? 'bg-brand text-brand-ink hover:brightness-125'
      : 'border border-line text-ink hover:border-accent hover:text-accent'
  return (
    <a
      href={href}
      className={`${base} ${styles}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
