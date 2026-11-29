import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { en } from './en'
import { pt, type DictKey } from './pt'

export type Lang = 'pt' | 'en'
/** Texto bilíngue usado nos arquivos de src/data */
export type L = { pt: string; en: string }

const DICTS = { pt, en }

type I18nCtx = {
  lang: Lang
  setLang: (l: Lang) => void
  /** Texto da interface */
  t: (key: DictKey) => string
  /** Texto bilíngue vindo dos dados */
  l: (text: L) => string
}

const Ctx = createContext<I18nCtx | null>(null)

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'pt' || saved === 'en') return saved
  } catch {
    /* sem armazenamento */
  }
  return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    const dict = DICTS[lang]
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.title = dict['meta.title']
    document.querySelector('meta[name="description"]')?.setAttribute('content', dict['meta.description'])
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* sem armazenamento */
    }
  }, [lang])

  const t = useCallback((key: DictKey) => DICTS[lang][key], [lang])
  const l = useCallback((text: L) => text[lang], [lang])

  return <Ctx.Provider value={{ lang, setLang: setLangState, t, l }}>{children}</Ctx.Provider>
}

export function useI18n() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useI18n precisa estar dentro de <I18nProvider>')
  return ctx
}
