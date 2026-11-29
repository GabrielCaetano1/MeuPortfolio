import { ArrowUpRight, Download, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { useI18n } from '../i18n/I18nProvider'
import { ButtonLink, Reveal } from './ui'

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

export function Contact() {
  const { t } = useI18n()

  return (
    <section id="contato" className="relative overflow-hidden bg-bg px-4 py-32 sm:px-6">
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-brand/40 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="font-script text-3xl text-accent">{t('contact.tag')}</p>
          <h2 className="mt-2 font-display text-[clamp(3rem,10vw,7rem)] leading-[0.9] font-bold tracking-tight uppercase">
            {t('contact.t1')} <span className="text-accent">{t('contact.t2')}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-muted">{t('contact.text')}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-wrap justify-center gap-3">
          {profile.email && (
            <ButtonLink href={`mailto:${profile.email}`} external={false}>
              <Mail size={16} /> {t('contact.email')} <ArrowUpRight size={15} />
            </ButtonLink>
          )}
          <ButtonLink href={profile.linkedin} variant={profile.email ? 'ghost' : 'solid'}>
            <LinkedinIcon /> LinkedIn <ArrowUpRight size={15} />
          </ButtonLink>
          <ButtonLink href={profile.github} variant="ghost">
            <GithubIcon /> GitHub <ArrowUpRight size={15} />
          </ButtonLink>
          {profile.cvUrl && (
            <ButtonLink href={profile.cvUrl} variant="ghost">
              <Download size={16} /> {t('contact.cv')}
            </ButtonLink>
          )}
        </Reveal>
      </div>
    </section>
  )
}

const YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useI18n()
  return (
    <footer className="relative border-t border-line bg-bg px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted">
        <span>
          © {YEAR} {profile.firstName} {profile.lastName}
        </span>
        <span>{t('footer.made')}</span>
      </div>
    </footer>
  )
}
