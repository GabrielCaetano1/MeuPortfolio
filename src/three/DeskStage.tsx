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
  const monsterMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: createMonsterUltraTexture(),
        roughness: 0.34,
        metalness: 0.22,
      }),
    [],
  )
  const { theme } = useTheme()

  useEffect(() => {
    camera.lookAt(0, 1.1, 0)
  }, [camera])

  useEffect(
    () => () => {
      screen.texture.dispose()
      monsterMat.map?.dispose()
      monsterMat.dispose()
    },
    [screen, monsterMat],
  )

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
      const s = reduced ? 1 : smoothstep(0.2 + i * 0.08, 0.5 + i * 0.08, p)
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

      {/* Monitor lateral virado para o avatar, com suporte VESA visível atrás */}
      <group
        ref={(g) => {
          props.current[1] = g
        }}
        position={[-2.05, 0, -0.3]}
        rotation={[0, 2.25, 0]}
      >
        <Part color={PALETTE.phones} position={[0, 0.03, 0]} outline={0.02}>
          <boxGeometry args={[0.7, 0.06, 0.45]} />
        </Part>
        <Part color={PALETTE.phones} position={[0, 0.65, -0.055]} outline={0.02}>
          <boxGeometry args={[0.12, 1.25, 0.08]} />
        </Part>
        <Part color={PALETTE.phonesSoft} position={[0, 1.28, -0.05]} outline={0.015}>
          <boxGeometry args={[0.42, 0.36, 0.045]} />
        </Part>
        <Part color={PALETTE.phones} position={[0, 1.3, 0]} outline={0.025}>
          <boxGeometry args={[1.8, 1.15, 0.08]} />
        </Part>
        <mesh position={[0, 1.3, 0.045]}>
          <planeGeometry args={[1.68, 1.03]} />
          <meshBasicMaterial map={screen.texture} toneMapped={false} />
        </mesh>
      </group>

      {/* Latinha de Monster Energy Ultra (branca/prata) na esquerda da mesa */}
      <group
        ref={(g) => {
          props.current[4] = g
        }}
        position={[-1.22, 0, 0.42]}
        rotation={[0, 0.22, 0]}
      >
        <mesh position={[0, 0.245, 0]} material={monsterMat} castShadow receiveShadow>
          <cylinderGeometry args={[0.115, 0.115, 0.44, 24, 1, true, Math.PI]} />
        </mesh>
        <Part color={PALETTE.silver} roughness={0.22} metalness={0.85} position={[0, 0.487, 0]}>
          <cylinderGeometry args={[0.096, 0.115, 0.045, 24]} />
        </Part>
        <Part color={PALETTE.silver} roughness={0.22} metalness={0.85} position={[0, 0.512, 0]}>
          <cylinderGeometry args={[0.096, 0.096, 0.01, 24]} />
        </Part>
        <Part
          color={PALETTE.silver}
          roughness={0.2}
          metalness={0.88}
          position={[0, 0.514, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[0.094, 0.008, 8, 24]} />
        </Part>
        <Part color="#141618" roughness={0.35} metalness={0.6} position={[0.01, 0.522, 0.01]}>
          <boxGeometry args={[0.036, 0.008, 0.062]} />
        </Part>
        <Part color={PALETTE.silver} roughness={0.24} metalness={0.85} position={[0, 0.0125, 0]}>
          <cylinderGeometry args={[0.115, 0.098, 0.025, 24]} />
        </Part>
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

/* ---------- Rótulo procedural da latinha Monster Energy Ultra (branca/prata) ---------- */
function createMonsterUltraTexture() {
  const w = 512
  const h = 256
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  const cx = w / 2

  // Fundo branco/prata perolado com leve sombreamento cilíndrico
  const bg = ctx.createLinearGradient(0, 0, w, 0)
  bg.addColorStop(0, '#dde1e6')
  bg.addColorStop(0.35, '#f2f4f7')
  bg.addColorStop(0.5, '#f8f9fb')
  bg.addColorStop(0.65, '#f2f4f7')
  bg.addColorStop(1, '#dde1e6')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  // Arabescos sutis cinza-prata nas laterais e topo da Ultra
  ctx.strokeStyle = 'rgba(148, 156, 168, 0.42)'
  ctx.lineWidth = 2.2
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const x0 = cx + dir * (66 + (i % 3) * 28)
      const y0 = 36 + i * 32
      ctx.beginPath()
      ctx.arc(x0, y0, 14 + (i % 2) * 8, 0, Math.PI * 1.4)
      ctx.stroke()
    }
  }
  ctx.fillStyle = 'rgba(148, 156, 168, 0.25)'
  ctx.fillRect(0, 0, w, 16)

  // Faixa superior discreta com detalhe azul ciano
  ctx.fillStyle = '#1d2126'
  ctx.font = 'bold 9px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('GUARANÁ   INOSITOL', cx, 26)
  ctx.fillStyle = '#19b5cf'
  ctx.beginPath()
  ctx.arc(cx - 2, 23, 2.2, 0, Math.PI * 2)
  ctx.fill()

  // Garra "M" icônica em gradiente prata metálico com contorno preto
  const drawClaw = (pts: [number, number][]) => {
    const grad = ctx.createLinearGradient(0, 42, 0, 174)
    grad.addColorStop(0, '#eef1f5')
    grad.addColorStop(0.5, '#b6bec8')
    grad.addColorStop(1, '#dce1e8')
    ctx.beginPath()
    ctx.moveTo(pts[0][0], pts[0][1])
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1])
    ctx.closePath()
    ctx.fillStyle = grad
    ctx.fill()
    ctx.lineWidth = 3.5
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#111315'
    ctx.stroke()
  }

  // Garra esquerda (com gancho superior)
  drawClaw([
    [cx - 50, 56],
    [cx - 34, 46],
    [cx - 22, 54],
    [cx - 20, 88],
    [cx - 23, 128],
    [cx - 20, 162],
    [cx - 28, 168],
    [cx - 34, 130],
    [cx - 32, 72],
    [cx - 48, 66],
  ])
  // Garra central
  drawClaw([
    [cx - 10, 44],
    [cx + 6, 42],
    [cx + 12, 54],
    [cx + 9, 102],
    [cx + 11, 148],
    [cx + 2, 176],
    [cx - 7, 152],
    [cx - 6, 98],
    [cx - 11, 60],
  ])
  // Garra direita
  drawClaw([
    [cx + 18, 48],
    [cx + 36, 44],
    [cx + 42, 56],
    [cx + 35, 96],
    [cx + 37, 138],
    [cx + 30, 166],
    [cx + 22, 144],
    [cx + 24, 96],
    [cx + 20, 62],
  ])

  // Tipografia MONSTER / ENERGY / ULTRA
  ctx.textAlign = 'center'
  ctx.fillStyle = '#111315'
  ctx.font = 'bold 26px serif'
  ctx.fillText('MONSTER', cx, 200)
  // Traço vertical estilizado no "O"
  ctx.fillRect(cx - 34, 178, 3, 24)

  ctx.fillStyle = '#18b6d1'
  ctx.font = 'bold 14px sans-serif'
  ctx.fillText('E N E R G Y', cx, 218)

  ctx.fillStyle = '#111315'
  ctx.font = 'bold 15px sans-serif'
  ctx.fillText('ULTRA', cx, 236)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}
