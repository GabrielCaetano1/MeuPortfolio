import { Briefcase, GraduationCap } from 'lucide-react'
import { courses, jobs } from '../data/career'
import { useI18n } from '../i18n/I18nProvider'
import { MixTitle, Reveal } from './ui'

export function Career() {
  const { t, l } = useI18n()

  return (
    <section id="carreira" className="relative bg-bg px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <MixTitle script={t('career.t1')} bold={t('career.t2')} />

        <div className="mt-14 grid gap-14 lg:grid-cols-2">
          <div>
            <h3 className="mb-8 flex items-center gap-2 font-mono text-xs tracking-widest text-muted uppercase">
              <Briefcase size={14} className="text-accent" /> {t('career.experience')}
            </h3>
            <ol className="relative border-l border-line">
              {jobs.map((job, i) => {
                const period =
                  job.end && job.end === job.start
                    ? job.start
                    : [job.start, job.end || t('career.now')].filter(Boolean).join(' — ')
                return (
                  <Reveal as="li" key={job.company + i} delay={i * 0.08} className="relative pb-10 pl-8">
                      <span
                        className={`absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 border-accent ${
                          job.end ? 'bg-bg' : 'bg-brand shadow-[0_0_0_6px_var(--glow)]'
                        }`}
                        aria-hidden="true"
                      />
                      <p className="font-mono text-xs text-accent">{period}</p>
                      <h4 className="mt-1 font-display text-xl font-bold">{l(job.role)}</h4>
                      <p className="text-sm font-medium text-muted">{job.company}</p>
                      <p className="mt-3 text-sm leading-relaxed">{l(job.desc)}</p>
                  </Reveal>
                )
              })}
            </ol>
          </div>

          <div>
            <h3 className="mb-8 flex items-center gap-2 font-mono text-xs tracking-widest text-muted uppercase">
              <GraduationCap size={14} className="text-accent" /> {t('career.education')}
            </h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {courses.map((c, i) => (
                <Reveal as="li" key={c.school + i} delay={i * 0.05} className="corners h-full border border-line bg-surface p-5">
                    <p className="font-mono text-xs text-accent">
                      {c.school}
                      {c.year ? ` · ${c.year}` : ''}
                    </p>
                    <h4 className="mt-1 font-display text-base leading-snug font-bold">{l(c.title)}</h4>
                    {c.detail && <p className="mt-2 text-sm text-muted">{l(c.detail)}</p>}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
