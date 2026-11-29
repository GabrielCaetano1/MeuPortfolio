import { TECH_GROUPS, TECH } from '../data/skills'
import { useI18n } from '../i18n/I18nProvider'
import { Reveal, TechIcon } from './ui'

export function TechGrid() {
  const { t, l } = useI18n()

  return (
    <section id="tecnologias" className="relative bg-bg px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="font-display text-4xl font-bold tracking-tight uppercase sm:text-5xl">
            {t('tech.title')}
            <span className="text-accent">.</span>
          </h2>
          <p className="mt-2 text-muted">{t('tech.subtitle')}</p>
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {TECH_GROUPS.map((group, gi) => (
            <Reveal key={group.title.pt} delay={gi * 0.05} className={gi === 0 ? 'md:col-span-2' : ''}>
              <h3 className="mb-4 font-mono text-xs tracking-widest text-muted uppercase">{l(group.title)}</h3>
              <ul className="flex flex-wrap gap-3">
                {group.keys.map((k) => (
                  <li
                    key={k}
                    className="group flex items-center gap-3 rounded-2xl border border-line bg-surface py-2 pr-4 pl-2 transition-colors hover:border-accent"
                  >
                    <span className="grid size-10 place-items-center rounded-xl bg-surface-2 transition-transform duration-300 group-hover:-rotate-6">
                      <TechIcon k={k} size={24} />
                    </span>
                    <span className="text-sm font-medium">{TECH[k].label}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
