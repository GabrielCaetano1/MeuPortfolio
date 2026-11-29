import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from 'motion/react'
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import { Avatar, Part, type Look } from './Avatar'
import { PALETTE, toon } from './toon'
import { useTheme } from '../theme/ThemeProvider'
import { Lights } from './Lights'
import { attachPointer, clamp, lookFrom, pointer, smoothstep, useIsMobile } from './pointer'

/** Cena "O que eu faço": o avatar cai na cadeira e trabalha na mesa */
export default function DeskStage() {
  const reduced = useReducedMotion() ?? false
  const mobile = useIsMobile()
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    attachPointer()
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '200px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={mobile ? [1, 1.25] : [1, 1.75]}
        shadows
        camera={{ fov: 34, position: [0, 3.9, 9.2], near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true, toneMappingExposure: 1.02 }}
        frameloop={!visible ? 'never' : reduced ? 'demand' : 'always'}
      >
        <Lights mobile={mobile} />
        <DeskScene container={wrap} reduced={reduced} />
      </Canvas>
    </div>
  )
}

const HEAD = new THREE.Vector3(0, 2.0, -1.7)

function DeskScene({ container, reduced }: { container: RefObject<HTMLDivElement | null>; reduced: boolean }) {
  const camera = useThree((s) => s.camera)
  const avatar = useRef<THREE.Group>(null)
  const props = useRef<(THREE.Group | null)[]>([])
  const look = useRef<Look>({ yaw: 0, pitch: 0.4 })
  const projected = useRef(new THREE.Vector3())
  const rectRef = useRef({ top: 0, left: 0, width: 1, height: 1 })
  const screen = useCodeScreen()
  const { theme } = useTheme()

  useEffect(() => {
    camera.lookAt(0, 1.1, 0)
  }, [camera])

  useEffect(() => {
    const syncRect = () => {
      const el = container.current
      if (!el) return
      const r = el.getBoundingClientRect()
      rectRef.current = { top: r.top, left: r.left, width: Math.max(r.width, 1), height: Math.max(r.height, 1) }
    }
    syncRect()
    window.addEventListener('scroll', syncRect, { passive: true })
    window.addEventListener('resize', syncRect, { passive: true })
    return () => {
      window.removeEventListener('scroll', syncRect)
      window.removeEventListener('resize', syncRect)
    }
  }, [container])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const rect = rectRef.current
    const vh = window.innerHeight

    // Progresso da entrada (0 = fora da tela, 1 = cena montada)
    const p = reduced ? 1 : clamp(1 - (rect.top - vh * 0.35) / (vh * 0.5), 0, 1)
    const e = smoothstep(0, 1, p)
    if (avatar.current) {
      avatar.current.position.y = HEAD.y + (1 - e) * 7
      avatar.current.rotation.y = (1 - e) * Math.PI * 1.5
      avatar.current.scale.setScalar(0.5 + 0.5 * e)
    }
    props.current.forEach((g, i) => {
      if (!g) return
      const s = reduced ? 1 : smoothstep(0.25 + i * 0.1, 0.55 + i * 0.1, p)
      g.scale.setScalar(Math.max(s, 0.0001))
    })

    // Olha para o cursor quando ele se move; senão, olha para o notebook
    if (!reduced && performance.now() - pointer.last < 2500) {
      projected.current.copy(HEAD).project(camera)
      const cx = rect.left + (projected.current.x * 0.5 + 0.5) * rect.width
      const cy = rect.top + (-projected.current.y * 0.5 + 0.5) * rect.height
      const dir = lookFrom(cx, cy)
      look.current = { yaw: dir.x * 0.8, pitch: dir.y * 0.45 + 0.05 }
    } else {
      look.current = { yaw: Math.sin(t * 0.5) * 0.08, pitch: 0.4 }
    }

    screen.tick(dt)
  })

  return (
    <>
      {/* Halo atrás da cena */}
      <mesh position={[0, 1.4, -4.5]}>
        <circleGeometry args={[2.7, 64]} />
        <meshBasicMaterial color={PALETTE.shirt} transparent opacity={theme === 'dark' ? 0.45 : 0.18} depthWrite={false} />
      </mesh>

      {/* Cadeira */}
      <Part color="#24302a" position={[0, 0.8, -2.45]} rotation={[-0.08, 0, 0]} outline={0.03}>
        <boxGeometry args={[1.9, 1.9, 0.28]} />
      </Part>

      <group ref={avatar} position={[0, HEAD.y, HEAD.z]}>
        <Avatar lookRef={look} pose="type" typing={!reduced} />
      </group>

      {/* Mesa */}
      <group>
        <Part color="#b98a5e" position={[0, -0.07, 0]} outline={0.03}>
          <boxGeometry args={[5.6, 0.14, 2.4]} />
        </Part>
        <Part color="#2a332e" position={[0, -0.95, 1.12]} outline={0.03}>
          <boxGeometry args={[5.4, 1.6, 0.08]} />
        </Part>
        {[-2.6, 2.6].map((x) => (
          <Part key={x} color="#2a332e" position={[x, -1.3, 0]} outline={0.03}>
            <boxGeometry args={[0.14, 2.4, 2.2]} />
          </Part>
        ))}
      </group>

      {/* Notebook: o público vê a tampa, com adesivos */}
      <group
        ref={(g) => {
          props.current[0] = g
        }}
        position={[0, 0, -0.55]}
      >
        <Part color="#c9ccd1" position={[0, 0.03, 0]} outline={0.02}>
          <boxGeometry args={[1.7, 0.06, 1.05]} />
        </Part>
        <group position={[0, 0.06, 0.5]} rotation={[0.22, 0, 0]}>
          <Part color="#c9ccd1" position={[0, 0.55, 0]} outline={0.025}>
            <boxGeometry args={[1.7, 1.1, 0.05]} />
          </Part>
          <mesh position={[0, 0.58, 0.03]} material={toon(PALETTE.shirt)}>
            <circleGeometry args={[0.17, 32]} />
          </mesh>
          <mesh position={[0, 0.58, 0.032]} material={toon(PALETTE.gold)}>
            <ringGeometry args={[0.06, 0.1, 6]} />
          </mesh>
          <mesh position={[-0.45, 0.3, 0.03]} rotation={[0, 0, 0.3]} material={toon(PALETTE.gold)}>
            <planeGeometry args={[0.3, 0.18]} />
          </mesh>
          <mesh position={[0.5, 0.86, 0.03]} material={toon('#8cbf9e')}>
            <circleGeometry args={[0.1, 6]} />
          </mesh>
        </group>
      </group>

      {/* Monitor lateral com código rolando */}
      <group
        ref={(g) => {
          props.current[1] = g
        }}
        position={[-2.05, 0, -0.55]}
        rotation={[0, 0.5, 0]}
      >
        <Part color={PALETTE.phones} position={[0, 0.03, 0]} outline={0.02}>
          <boxGeometry args={[0.7, 0.06, 0.45]} />
        </Part>
        <Part color={PALETTE.phones} position={[0, 0.45, -0.05]} outline={0.02}>
          <boxGeometry args={[0.12, 0.85, 0.08]} />
        </Part>
        <Part color={PALETTE.phones} position={[0, 1.3, 0]} outline={0.025}>
          <boxGeometry args={[1.8, 1.15, 0.08]} />
        </Part>
        <mesh position={[0, 1.3, 0.045]}>
          <planeGeometry args={[1.68, 1.03]} />
          <meshBasicMaterial map={screen.texture} toneMapped={false} />
        </mesh>
      </group>

      {/* Caneca */}
      <group
        ref={(g) => {
          props.current[2] = g
        }}
        position={[1.65, 0, 0.25]}
      >
        <Part color="#f3ead8" position={[0, 0.24, 0]} outline={0.02}>
          <cylinderGeometry args={[0.22, 0.2, 0.48, 24]} />
        </Part>
        <Part color={PALETTE.shirt} position={[0, 0.3, 0]} outline={0}>
          <cylinderGeometry args={[0.225, 0.225, 0.1, 24]} />
        </Part>
        <Part color="#f3ead8" position={[0.25, 0.26, 0]} outline={0.015}>
          <torusGeometry args={[0.11, 0.035, 8, 16]} />
        </Part>
      </group>

      {/* Planta */}
      <group
        ref={(g) => {
          props.current[3] = g
        }}
        position={[2.3, 0, -0.75]}
      >
        <Part color="#c7744a" position={[0, 0.22, 0]} outline={0.02}>
          <cylinderGeometry args={[0.24, 0.18, 0.44, 16]} />
        </Part>
        {[
          [0, 0.68, 0, 0.3],
          [-0.16, 0.55, 0.1, 0.22],
          [0.17, 0.58, -0.05, 0.24],
        ].map(([x, y, z, r]) => (
          <Part key={`${x}${y}`} color="#4f8a5f" position={[x, y, z]} outline={0.02}>
            <sphereGeometry args={[r, 16, 12]} />
          </Part>
        ))}
      </group>
    </>
  )
}

/* ---------- Tela com "código" desenhado num canvas 2D ---------- */
const TOKEN_COLORS = ['#8cbf9e', '#d4b26a', '#8b9cff', '#e6e6e6', '#e7a17a', '#c084fc']

type CodeLine = { indent: number; tokens: { w: number; color: string }[] }

function randomLine(): CodeLine {
  const n = 1 + Math.floor(Math.random() * 4)
  return {
    indent: Math.floor(Math.random() * 4),
    tokens: Array.from({ length: n }, () => ({
      w: 24 + Math.random() * 90,
      color: TOKEN_COLORS[Math.floor(Math.random() * TOKEN_COLORS.length)],
    })),
  }
}

function useCodeScreen() {
  return useMemo(() => createCodeScreen(), [])
}

function createCodeScreen() {
  {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 320
    const ctx = canvas.getContext('2d')!
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    const lines = Array.from({ length: 15 }, randomLine)
    let lineNo = 1
    let acc = 0

    const draw = () => {
      ctx.fillStyle = '#0f1320'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = '#1a2033'
      ctx.fillRect(0, 0, canvas.width, 22)
      ;['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => {
        ctx.fillStyle = c
        ctx.beginPath()
        ctx.arc(14 + i * 16, 11, 4.5, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.font = '11px monospace'
      lines.forEach((line, i) => {
        const y = 32 + i * 19
        ctx.fillStyle = '#4a5270'
        ctx.fillText(String(lineNo + i).padStart(3, ' '), 6, y + 10)
        let x = 40 + line.indent * 22
        line.tokens.forEach((tk) => {
          ctx.fillStyle = tk.color
          ctx.globalAlpha = 0.85
          ctx.fillRect(x, y + 2, tk.w, 9)
          x += tk.w + 8
        })
        ctx.globalAlpha = 1
      })
      // Cursor piscando na última linha
      if (Math.floor(performance.now() / 450) % 2 === 0) {
        ctx.fillStyle = '#8cbf9e'
        ctx.fillRect(40, 32 + 14 * 19, 8, 14)
      }
      texture.needsUpdate = true
    }
    draw()

    return {
      texture,
      tick(dt: number) {
        acc += dt
        if (acc < 0.35) return
        acc = 0
        lines.shift()
        lines.push(randomLine())
        lineNo++
        draw()
      },
    }
  }
}
