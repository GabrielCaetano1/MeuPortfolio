import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { useI18n, type Lang } from '../i18n/I18nProvider'
import type { DictKey } from '../i18n/pt'
import { useTheme } from '../theme/ThemeProvider'

const LINKS: { href: string; key: DictKey }[] = [
  { href: '#sobre', key: 'nav.about' },
  { href: '#servicos', key: 'nav.services' },
  { href: '#carreira', key: 'nav.career' },
  { href: '#projetos', key: 'nav.projects' },
  { href: '#contato', key: 'nav.contact' },
]

export function Topbar() {
  const { t, lang, setLang } = useI18n()
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-line bg-bg/80 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <a href="#inicio" className="font-display text-lg font-bold tracking-wide">
          {profile.firstName}
          <span className="text-accent">.</span>
          Dev
        </a>

        {profile.email && (
          <a
            href={`mailto:${profile.email}`}
            className="hidden font-mono text-xs text-muted hover:text-accent lg:block"
          >
            {profile.email}
          </a>
        )}

        <nav className="ml-auto hidden items-center gap-6 md:flex" aria-label="Principal">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-muted transition-colors hover:text-ink">
              {t(link.key)}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-4">
          <LangSwitch lang={lang} setLang={setLang} label={t('nav.lang')} />
          <button
            type="button"
            onClick={toggle}
            aria-label={t('nav.theme')}
            className="grid size-9 cursor-pointer place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={t('nav.menu')}
            aria-expanded={open}
            className="grid size-9 cursor-pointer place-items-center rounded-full border border-line text-muted md:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line px-4 pb-4 md:hidden" aria-label="Principal">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 font-display text-lg text-ink"
            >
              {t(link.key)}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

function LangSwitch({ lang, setLang, label }: { lang: Lang; setLang: (l: Lang) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex rounded-full border border-line p-0.5 font-mono text-xs">
      {(['pt', 'en'] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`cursor-pointer rounded-full px-2.5 py-1 uppercase transition-colors ${
            lang === l ? 'bg-brand text-brand-ink' : 'text-muted hover:text-ink'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  )
}
