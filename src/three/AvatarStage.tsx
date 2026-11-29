import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import { Avatar, type Look } from './Avatar'
import { Lights } from './Lights'
import { PALETTE } from './toon'
import { useTheme } from '../theme/ThemeProvider'
import { attachPointer, clamp, lookFrom, pointer, smoothstep, useIsMobile } from './pointer'

/**
 * Canvas fixo atrás do hero e do "Sobre".
 * Rolagem: hero (busto centralizado) → "Sobre" (close no rosto, avatar à esquerda) → some antes de "O que eu faço".
 */
export default function AvatarStage() {
  const reduced = useReducedMotion() ?? false
  const mobile = useIsMobile()
  const wrap = useRef<HTMLDivElement>(null)
  const aboutTop = useRef(1)
  const [active, setActive] = useState(true)
  // Fica invisível até o primeiro quadro ser desenhado; depois entra com fade (sem "pipocar")
  const [painted, setPainted] = useState(false)

  useEffect(() => {
    attachPointer()
    const measure = () => {
      const about = document.getElementById('sobre')
      aboutTop.current = Math.max(about?.offsetTop ?? 1, 1)
    }
    const onScroll = () => {
      const services = document.getElementById('servicos')
      if (!services || !wrap.current) return
      const s = services.getBoundingClientRect().top / window.innerHeight
      let opacity = clamp((s - 0.35) / 0.5, 0, 1)
      // Em telas em pé o texto do "Sobre" fica por cima do avatar: esmaece para manter a leitura
      if (window.innerWidth / window.innerHeight < 0.9) {
        opacity *= 1 - 0.8 * clamp(window.scrollY / aboutTop.current, 0, 1)
      }
      wrap.current.style.opacity = opacity.toFixed(3)
      setActive(opacity > 0.001)
    }
    const onResize = () => {
      measure()
      onScroll()
    }
    measure()
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <div ref={wrap} className="avatar-stage pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div
        className="size-full transition-[opacity,transform] duration-700 ease-out"
        style={{ opacity: painted ? 1 : 0, transform: painted ? 'none' : 'translateY(12px) scale(0.98)' }}
      >
      <Canvas
        dpr={mobile ? [1, 1.25] : [1, 1.75]}
        shadows
        camera={{ fov: 30, position: [0, -0.3, 14.5], near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMappingExposure: 1.02 }}
        frameloop={!active ? 'never' : reduced ? 'demand' : 'always'}
      >
        <Lights mobile={mobile} />
        <HeroScene reduced={reduced} aboutTop={aboutTop} onPainted={() => setPainted(true)} />
      </Canvas>
      </div>
    </div>
  )
}

function HeroScene({
  reduced,
  aboutTop,
  onPainted,
}: {
  reduced: boolean
  aboutTop: RefObject<number>
  onPainted: () => void
}) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera
  const size = useThree((s) => s.size)
  const look = useRef<Look>({ yaw: 0, pitch: 0 })
  const lookAt = useRef(new THREE.Vector3())
  const headScreen = useRef(new THREE.Vector3())
  const halo = useRef<THREE.Mesh>(null)
  const { theme } = useTheme()

  const marked = useRef(false)

  useFrame((state) => {
    // Marca de desempenho: momento do primeiro quadro do avatar (visível no DevTools > Performance)
    if (!marked.current) {
      marked.current = true
      performance.mark('avatar:first-frame')
      // Próximo quadro = o primeiro já foi desenhado (inclui compilação de shaders)
      requestAnimationFrame(() => {
        performance.mark('avatar:painted')
        onPainted()
      })
    }
    const t = state.clock.elapsedTime
    const aspect = size.width / size.height
    const zoom = smoothstep(0, 1, window.scrollY / Math.max(aboutTop.current, 1))

    // Enquadramento: telas estreitas afastam a câmera para caber o busto
    const portrait = aspect < 0.9
    const wide = {
      camY: portrait ? -0.5 : -0.3,
      lookY: portrait ? -0.95 : -0.95,
      dist: portrait ? 13 * Math.min(2.1, 1 / aspect) : 14.5,
    }
    const close = { camY: 0.4, lookY: 0.2, dist: portrait ? 10 : 7.5 }
    const lerp = THREE.MathUtils.lerp
    camera.position.set(0, lerp(wide.camY, close.camY, zoom), lerp(wide.dist, close.dist, zoom))
    lookAt.current.set(0, lerp(wide.lookY, close.lookY, zoom), 0)
    camera.lookAt(lookAt.current)

    // No "Sobre" (telas largas) o avatar desliza para a esquerda, abrindo espaço para o texto
    const shift = !portrait ? size.width * 0.25 * zoom : 0
    if (shift > 0.5) camera.setViewOffset(size.width, size.height, shift, 0, size.width, size.height)
    else camera.clearViewOffset()

    // Olhar: segue o cursor; parado há 3 s, olha em volta devagar
    if (reduced) {
      look.current = { yaw: 0, pitch: 0 }
    } else if (performance.now() - pointer.last < 3000) {
      headScreen.current.set(0, 0, 0).project(camera)
      const cx = (headScreen.current.x * 0.5 + 0.5) * size.width
      const cy = (-headScreen.current.y * 0.5 + 0.5) * size.height
      const dir = lookFrom(cx, cy)
      look.current = { yaw: dir.x * 0.9, pitch: dir.y * 0.5 }
    } else {
      look.current = { yaw: Math.sin(t * 0.45) * 0.3, pitch: Math.sin(t * 0.3) * 0.08 }
    }

    if (halo.current) halo.current.scale.setScalar(1 + Math.sin(t * 1.2) * 0.02)
  })

  return (
    <>
      <mesh ref={halo} position={[0, -0.85, -2.5]}>
        <circleGeometry args={[3.3, 64]} />
        <meshBasicMaterial color={PALETTE.shirt} transparent opacity={theme === 'dark' ? 0.55 : 0.22} depthWrite={false} />
      </mesh>
      <mesh position={[0, -0.85, -2.6]}>
        <ringGeometry args={[3.6, 3.64, 96]} />
        <meshBasicMaterial color={PALETTE.gold} transparent opacity={0.6} depthWrite={false} />
      </mesh>
      <Avatar lookRef={look} />
    </>
  )
}
