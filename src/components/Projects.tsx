import { ArrowUpRight, Code2, FileText, Lock, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { CATEGORIES, projects, type Category, type Project } from '../data/projects'
import { useI18n } from '../i18n/I18nProvider'
import { ButtonLink, MixTitle, Reveal, TechIcon, TechTag } from './ui'

const COVER: Record<Category, string> = {
  web: 'from-[#2f4a3a] via-[#3f6b52] to-[#7fae8f]',
  backend: 'from-[#1d2e25] via-[#2f4a3a] to-[#9a7a3a]',
  ai: 'from-[#2f4a3a] via-[#4b5d7a] to-[#8cbf9e]',
  academic: 'from-[#3a3f3c] via-[#55605a] to-[#2f4a3a]',
}

/** Capa do projeto: print, se existir, ou uma capa gerada com nome, logo e stack */
function ProjectCover({ project, big = false }: { project: Project; big?: boolean }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt=""
        loading="lazy"
        className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
      />
    )
  }
  // Card pequeno: o nome já aparece abaixo, então a capa mostra só a stack em destaque
  if (!big) {
    return (
      <div className={`relative flex size-full items-center justify-center gap-3 bg-gradient-to-br ${COVER[project.category]}`}>
        <div className="bg-grid absolute inset-0 opacity-20 mix-blend-overlay" aria-hidden="true" />
        {project.tech.slice(0, 3).map((k, i) => (
          <span
            key={k}
            className="relative grid size-14 place-items-center rounded-2xl bg-white/90 shadow-lg transition-transform duration-500 group-hover:-translate-y-1"
            style={{ rotate: `${(i - 1) * 6}deg` }}
            aria-hidden="true"
          >
            <TechIcon k={k} size={30} className="filter-none!" />
          </span>
        ))}
      </div>
    )
  }

  return (
    <div className={`relative flex size-full flex-col justify-between bg-gradient-to-br p-5 ${COVER[project.category]}`}>
      <div className="bg-grid absolute inset-0 opacity-20 mix-blend-overlay" aria-hidden="true" />
      <div className="relative flex items-center gap-3">
        {project.logo && (
          <img
            src={project.logo}
            alt=""
            className={`${big ? 'size-14' : 'size-9'} rounded-xl p-1.5 ${project.logoDark ? 'bg-[#0b1a2a]' : 'bg-white/90'}`}
          />
        )}
        <span className={`font-display font-bold text-white ${big ? 'text-4xl sm:text-5xl' : 'text-2xl'}`}>
          {project.name}
        </span>
      </div>
      <ul className="relative flex flex-wrap gap-2" aria-hidden="true">
        {project.tech.slice(0, big ? 7 : 4).map((k) => (
          <li key={k} className="grid size-9 place-items-center rounded-lg bg-white/90 shadow-sm">
            <TechIcon k={k} size={20} className="filter-none!" />
          </li>
        ))}
      </ul>
    </div>
  )
}

function ProjectLinks({ project, onCase }: { project: Project; onCase?: () => void }) {
  const { t } = useI18n()
  return (
    <div className="flex flex-wrap gap-2">
      {project.caseStudy && onCase && (
        <button
          type="button"
          onClick={onCase}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-medium text-brand-ink transition hover:brightness-110"
        >
          <FileText size={15} /> {t('projects.case')}
        </button>
      )}
      {project.demo && (
        <ButtonLink href={project.demo}>
          <ArrowUpRight size={15} /> {t('projects.site')}
        </ButtonLink>
      )}
      {project.repo && (
        <ButtonLink href={project.repo} variant="ghost">
          <Code2 size={15} /> {t('projects.code')}
        </ButtonLink>
      )}
      {(project.private || project.confidential) && (
        <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-4 py-2 text-sm text-muted">
          <Lock size={14} /> {t(project.confidential ? 'projects.confidential' : 'projects.private')}
        </span>
      )}
    </div>
  )
}

function FeaturedCard({ project, index, onCase }: { project: Project; index: number; onCase: () => void }) {
  const { l } = useI18n()
  const flip = index % 2 === 1
  return (
    <Reveal>
      <article className="group grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
        <div
          className={`corners aspect-[16/10] overflow-hidden border border-line bg-surface ${flip ? 'lg:order-2' : ''}`}
        >
          <ProjectCover project={project} big />
        </div>
        <div>
          <p className="font-mono text-xs text-accent">
            0{index + 1} · {l(project.tagline)}
          </p>
          <h3 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{project.name}</h3>
          <p className="mt-4 leading-relaxed text-muted">{l(project.desc)}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((k) => (
              <TechTag key={k} k={k} />
            ))}
          </ul>
          <div className="mt-6">
            <ProjectLinks project={project} onCase={onCase} />
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function SmallCard({ project }: { project: Project }) {
  const { t, l } = useI18n()
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25 }}
      className="group corners flex flex-col overflow-hidden border border-line bg-surface"
    >
      <div className="aspect-[16/8] overflow-hidden">
        <ProjectCover project={project} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px] text-accent">{l(project.tagline)}</p>
        <h4 className="mt-1 font-display text-lg font-bold">{project.name}</h4>
        <p className="mt-2 flex-1 text-sm text-muted">{l(project.desc)}</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <ul className="flex gap-1.5" aria-label="Stack">
            {project.tech.slice(0, 5).map((k) => (
              <li key={k} className="grid size-7 place-items-center rounded-md bg-surface-2">
                <TechIcon k={k} size={16} />
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium hover:text-accent"
              >
                <ArrowUpRight size={15} /> {t('projects.site')}
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium hover:text-accent"
              >
                <Code2 size={15} /> GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.li>
  )
}

function CaseStudyDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { t, l } = useI18n()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dlg = ref.current
    if (!dlg) return
    if (project && !dlg.open) dlg.showModal()
    if (!project && dlg.open) dlg.close()
  }, [project])

  const cs = project?.caseStudy
  const block = (title: string, items: string[], ordered = false) => {
    const List = ordered ? 'ol' : 'ul'
    return (
      <section className="mt-8">
        <h3 className="font-mono text-xs tracking-widest text-accent uppercase">{title}</h3>
        <List className={`mt-3 space-y-2 text-sm leading-relaxed ${ordered ? 'list-decimal pl-5' : ''}`}>
          {items.map((item) => (
            <li key={item} className={ordered ? '' : 'flex gap-2'}>
              {!ordered && <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />}
              <span>{item}</span>
            </li>
          ))}
        </List>
      </section>
    )
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto max-h-[90svh] w-[min(52rem,calc(100%-2rem))] overflow-y-auto rounded-2xl border border-line bg-bg p-0 text-ink backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      {project && cs && (
        <div>
          <div className="aspect-[16/6]">
            <ProjectCover project={project} big />
          </div>
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-accent">{l(project.tagline)}</p>
                <h2 className="mt-1 font-display text-3xl font-bold">
                  {project.name} — {t('projects.case')}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t('projects.close')}
                className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-line hover:border-accent hover:text-accent"
              >
                <X size={16} />
              </button>
            </div>
            <p className="mt-6 leading-relaxed">{l(cs.problem)}</p>
            {block(l({ pt: 'Fluxo principal', en: 'Main flow' }), cs.flow.map(l), true)}
            {block(l({ pt: 'Arquitetura', en: 'Architecture' }), cs.architecture.map(l))}
            {block(l({ pt: 'Resultados', en: 'Results' }), cs.results.map(l))}
            <ul className="mt-8 flex flex-wrap gap-2">
              {project.tech.map((k) => (
                <TechTag key={k} k={k} />
              ))}
            </ul>
          </div>
        </div>
      )}
    </dialog>
  )
}

export function Projects() {
  const { t, l } = useI18n()
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const [caseProject, setCaseProject] = useState<Project | null>(null)

  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured && (filter === 'all' || p.category === filter))

  return (
    <section id="projetos" className="relative bg-bg px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <MixTitle script={t('projects.t1')} bold={t('projects.t2')} />

        <h3 className="mt-14 mb-10 font-mono text-xs tracking-widest text-muted uppercase">
          {t('projects.featured')}
        </h3>
        <div className="space-y-20">
          {featured.map((p, i) => (
            <FeaturedCard key={p.id} project={p} index={i} onCase={() => setCaseProject(p)} />
          ))}
        </div>

        <div className="mt-28 flex flex-wrap items-end justify-between gap-4">
          <h3 className="font-display text-2xl font-bold sm:text-3xl">{t('projects.more')}</h3>
          <div role="group" aria-label="Filtro" className="flex flex-wrap gap-2">
            {[{ id: 'all' as const, label: { pt: t('projects.all'), en: t('projects.all') } }, ...CATEGORIES].map(
              (c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setFilter(c.id)}
                  aria-pressed={filter === c.id}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                    filter === c.id
                      ? 'border-brand bg-brand text-brand-ink'
                      : 'border-line text-muted hover:border-accent hover:text-ink'
                  }`}
                >
                  {l(c.label)}
                </button>
              ),
            )}
          </div>
        </div>

        <motion.ul layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {others.map((p) => (
              <SmallCard key={p.id} project={p} />
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="mt-10 text-center">
          <ButtonLink href={`${profile.github}?tab=repositories`} variant="ghost">
            {t('projects.seeAll')} <ArrowUpRight size={15} />
          </ButtonLink>
        </div>
      </div>

      <CaseStudyDialog project={caseProject} onClose={() => setCaseProject(null)} />
    </section>
  )
}
