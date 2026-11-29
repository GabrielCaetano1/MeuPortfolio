import { lazy, Suspense, useEffect } from 'react'
import { About } from './components/About'
import { Career } from './components/Career'
import { Contact, Footer } from './components/Contact'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { TechGrid } from './components/TechGrid'
import { Topbar } from './components/Topbar'

// O 3D vai num chunk separado para não atrasar o primeiro paint
const AvatarStage = lazy(() => import('./three/AvatarStage'))

export default function App() {
  // --hero-out: 0 no topo → 1 após rolar meia tela (some o texto do hero)
  useEffect(() => {
    const root = document.documentElement
    const onScroll = () => {
      const v = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.5)))
      root.style.setProperty('--hero-out', v.toFixed(3))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="bg-grid pointer-events-none fixed inset-0 z-0" aria-hidden="true" />
      <Suspense fallback={null}>
        <AvatarStage />
      </Suspense>
      <Topbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <TechGrid />
        <Career />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
