import { useFrame, type ThreeElements } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type ReactNode, type RefObject } from 'react'
import * as THREE from 'three'
import { damp } from './pointer'
import { glossyEyeMaterial, PALETTE, toon, toonWithMap } from './toon'

export type Look = { yaw: number; pitch: number }

/*
 * Proporção estilizada (vinyl/clay toy): cabeça em superelipse vertical suave,
 * olhos grandes pretos brilhantes, nariz geométrico arredondado e cabelo ondulado com topete.
 */
const HEAD_RX = 1.06
const HEAD_RY = 1.24
const HEAD_Z_SCALE = 0.96
const HEAD_EXP = 2.6

function surfaceZ(x: number, y: number) {
  const yTerm = Math.pow(Math.min(Math.abs(y) / HEAD_RY, 1), HEAD_EXP)
  const r = HEAD_RX * Math.pow(Math.max(1 - yTerm, 0), 1 / HEAD_EXP)
  return HEAD_Z_SCALE * Math.sqrt(Math.max(r * r - x * x, 0))
}

/** Rotação para posicionar olhos, sobrancelhas e nariz tangentes à superfície da cabeça */
function tangent(x: number, y: number): [number, number, number] {
  const z = Math.max(surfaceZ(x, y), 0.01)
  const r = Math.max(Math.hypot(x, z / HEAD_Z_SCALE), 0.01)
  const rPow = Math.pow(r, HEAD_EXP - 2) / Math.pow(HEAD_RX, HEAD_EXP)
  const nx = rPow * x
  const nz = rPow * (z / (HEAD_Z_SCALE * HEAD_Z_SCALE))
  const ny = (Math.pow(Math.abs(y), HEAD_EXP - 1) * Math.sign(y)) / Math.pow(HEAD_RY, HEAD_EXP)
  return [-Math.atan2(ny, nz), Math.atan2(nx, nz), 0]
}

const EYE_X = 0.35
const EYE_Y = -0.06
const BROW_Y = 0.29
const NOSE_Y = -0.29

/** Geometria da cabeça: superelipse suave (pill/squircle vertical) sem artefatos de polo */
function createHeadGeometry() {
  const pts: THREE.Vector2[] = []
  const segs = 32
  for (let i = 0; i <= segs; i++) {
    const t = -Math.PI / 2 + (i / segs) * Math.PI
    const c = Math.max(Math.cos(t), 0)
    const s = Math.sin(t)
    const r = Math.max(HEAD_RX * Math.pow(c, 2 / HEAD_EXP), 0.002)
    const y = HEAD_RY * Math.sign(s) * Math.pow(Math.abs(s), 2 / HEAD_EXP)
    pts.push(new THREE.Vector2(r, y))
  }
  return new THREE.LatheGeometry(pts, 48)
}

/** Geometria do nariz: triângulo arredondado suave com projeção clara da ponte à ponta */
function createNoseGeometry() {
  const geo = new THREE.SphereGeometry(0.145, 22, 16)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i)
    let y = pos.getY(i)
    let z = pos.getZ(i)
    const ny = THREE.MathUtils.clamp((y / 0.145 + 1) * 0.5, 0, 1) // 0 base -> 1 topo
    const widthScale = 0.46 + 0.68 * Math.pow(1 - ny, 0.72)
    const depthScale = z >= 0 ? 0.84 + 0.52 * Math.pow(1 - ny, 0.65) : 0.45
    x *= widthScale
    z *= depthScale
    y *= 1.12
    if (y < -0.055) {
      y = -0.055 + (y + 0.055) * 0.48
    }
    pos.setXYZ(i, x, y, z)
  }
  geo.computeVertexNormals()
  return geo
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

/** Linha do cabelo ao redor da cabeça (arco suave na testa, contornando orelhas e nuca) */
function hairlineY(ux: number, uz: number) {
  const front = (uz + 1) * 0.5
  const foreheadCurve = uz > 0 ? 0.06 * Math.cos(ux * Math.PI * 0.6) : 0
  const scallop = uz > 0.25 ? 0.014 * Math.cos(ux * 10) : 0
  return (
    -0.48 +
    0.98 * Math.pow(front, 0.72) +
    foreheadCurve +
    scallop +
    0.1 * Math.exp(-Math.pow((uz - 0.04) / 0.26, 2)) * Math.abs(ux)
  )
}

/** Touca base esculpida com ondulação orgânica que abraça o crânio sem frestas */
function createHairCapGeometry() {
  const geo = new THREE.SphereGeometry(1, 42, 30)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i)
    const vy = pos.getY(i)
    const vz = pos.getZ(i)
    const lat = Math.asin(THREE.MathUtils.clamp(vy, -1, 1))
    const phi = Math.atan2(vz, vx)
    const cosPhi = Math.cos(phi)
    const sinPhi = Math.sin(phi)
    const yLine = hairlineY(cosPhi, sinPhi)
    const thetaLine = Math.asin(THREE.MathUtils.clamp(yLine / HEAD_RY, -0.95, 0.95))

    let targetLat: number
    let offset: number
    if (lat >= 0) {
      const uCap = lat / (Math.PI / 2)
      targetLat = THREE.MathUtils.lerp(thetaLine, Math.PI / 2, uCap)
      const rim = Math.sin(Math.min(uCap * 3.2, 1) * Math.PI * 0.5)
      const wave =
        0.028 * Math.sin(phi * 8 + targetLat * 6) * smoothstep(0.06, 0.35, uCap) +
        0.015 * Math.cos(phi * 13 - targetLat * 4) * smoothstep(0.12, 0.5, uCap)
      const crownLift = 0.055 * smoothstep(0.25, 0.95, uCap) * smoothstep(-0.2, 0.85, sinPhi)
      offset = -0.012 + 0.095 * rim + crownLift + wave
    } else {
      targetLat = THREE.MathUtils.lerp(thetaLine, Math.PI / 2, 0.28)
      offset = -0.18
    }

    const tx = Math.cos(targetLat) * cosPhi
    const ty = Math.sin(targetLat)
    const tz = Math.cos(targetLat) * sinPhi

    const rHoriz = Math.hypot(tx, tz / HEAD_Z_SCALE)
    const denom = Math.pow(rHoriz / HEAD_RX, HEAD_EXP) + Math.pow(Math.abs(ty) / HEAD_RY, HEAD_EXP)
    const s = Math.pow(Math.max(denom, 1e-6), -1 / HEAD_EXP)

    pos.setXYZ(i, (s + offset) * tx, (s + offset) * ty, (s + offset) * tz)
  }
  geo.computeVertexNormals()
  return geo
}

/** Tubo afilado fechado ao longo de uma curva 3D para mechas onduladas de cabelo */
function createTaperedTube(
  points: THREE.Vector3[],
  rStart: number,
  rMid: number,
  rEnd: number,
  tubularSegs = 20,
  radialSegs = 10,
) {
  const curve = new THREE.CatmullRomCurve3(points)
  const frames = curve.computeFrenetFrames(tubularSegs, false)
  const vertices: number[] = []
  const uvs: number[] = []
  const indices: number[] = []
  const P = new THREE.Vector3()
  const normal = new THREE.Vector3()

  for (let i = 0; i <= tubularSegs; i++) {
    const u = i / tubularSegs
    curve.getPointAt(u, P)
    const N = frames.normals[i]
    const B = frames.binormals[i]
    const baseR = (1 - u) * (1 - u) * rStart + 2 * (1 - u) * u * rMid + u * u * rEnd
    const cap =
      Math.sin(Math.min(u / 0.1, 1) * Math.PI * 0.5) *
      Math.sin(Math.min((1 - u) / 0.12, 1) * Math.PI * 0.5)
    const radius = Math.max(baseR * cap, 0.002)

    for (let j = 0; j <= radialSegs; j++) {
      const v = (j / radialSegs) * Math.PI * 2
      const sin = Math.sin(v)
      const cos = -Math.cos(v)
      normal.set(
        cos * N.x + sin * B.x,
        cos * N.y + sin * B.y,
        cos * N.z + sin * B.z,
      ).normalize()
      vertices.push(P.x + radius * normal.x, P.y + radius * normal.y, P.z + radius * normal.z)
      uvs.push(u, j / radialSegs)
    }
  }

  for (let i = 1; i <= tubularSegs; i++) {
    for (let j = 1; j <= radialSegs; j++) {
      const a = (radialSegs + 1) * (i - 1) + (j - 1)
      const b = (radialSegs + 1) * i + (j - 1)
      const c = (radialSegs + 1) * i + j
      const d = (radialSegs + 1) * (i - 1) + j
      indices.push(a, b, d, b, c, d)
    }
  }

  // Tampas nas extremidades para evitar furos
  const startCenterIdx = vertices.length / 3
  const p0 = curve.getPointAt(0)
  vertices.push(p0.x, p0.y, p0.z)
  uvs.push(0, 0.5)
  for (let j = 0; j < radialSegs; j++) {
    indices.push(startCenterIdx, j + 1, j)
  }

  const endCenterIdx = vertices.length / 3
  const p1 = curve.getPointAt(1)
  vertices.push(p1.x, p1.y, p1.z)
  uvs.push(1, 0.5)
  const lastRow = tubularSegs * (radialSegs + 1)
  for (let j = 0; j < radialSegs; j++) {
    indices.push(endCenterIdx, lastRow + j, lastRow + j + 1)
  }

  const geo = new THREE.BufferGeometry()
  geo.setIndex(indices)
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geo.computeVertexNormals()
  return geo
}

type LockSpec = {
  pts: [number, number, number][]
  r: [number, number, number]
}

/** Mechas onduladas coesas: ondas frontais macias + crista de topete varrida em S */
const HAIR_LOCKS: LockSpec[] = [
  // Ondas suaves ao longo da testa (quebram a linha reta e dão textura ondulada na base do topete)
  {
    pts: [
      [-0.78, 0.54, 0.56],
      [-0.5, 0.7, 0.78],
      [-0.18, 0.66, 0.92],
      [0.12, 0.76, 0.94],
    ],
    r: [0.12, 0.19, 0.14],
  },
  {
    pts: [
      [-0.16, 0.72, 0.9],
      [0.14, 0.86, 0.94],
      [0.44, 0.76, 0.82],
      [0.74, 0.56, 0.58],
    ],
    r: [0.14, 0.2, 0.12],
  },
  // Crista principal do topete (ondas grossas que se fundem varrendo da esquerda-frente para cima/direita/trás)
  {
    pts: [
      [-0.72, 0.62, 0.6],
      [-0.56, 1.04, 0.74],
      [-0.22, 1.3, 0.52],
      [0.14, 1.32, -0.02],
    ],
    r: [0.14, 0.24, 0.16],
  },
  {
    pts: [
      [-0.44, 0.74, 0.8],
      [-0.24, 1.2, 0.92],
      [0.06, 1.44, 0.66],
      [0.32, 1.36, 0.06],
    ],
    r: [0.16, 0.26, 0.18],
  },
  {
    pts: [
      [-0.12, 0.82, 0.88],
      [0.08, 1.28, 0.96],
      [0.32, 1.44, 0.62],
      [0.48, 1.3, 0.0],
    ],
    r: [0.16, 0.26, 0.17],
  },
  {
    pts: [
      [0.24, 0.74, 0.82],
      [0.46, 1.12, 0.78],
      [0.62, 1.26, 0.38],
      [0.56, 1.18, -0.2],
    ],
    r: [0.14, 0.22, 0.15],
  },
  // Onda cruzada no topo da crista (unifica o volume do topete)
  {
    pts: [
      [-0.52, 1.16, 0.42],
      [-0.1, 1.38, 0.58],
      [0.3, 1.36, 0.36],
      [0.58, 1.14, -0.06],
    ],
    r: [0.15, 0.23, 0.15],
  },
  // Ondas da coroa até a nuca
  {
    pts: [
      [-0.44, 1.26, 0.08],
      [-0.38, 1.3, -0.38],
      [-0.28, 1.12, -0.78],
      [-0.18, 0.78, -0.96],
    ],
    r: [0.15, 0.21, 0.13],
  },
  {
    pts: [
      [0.04, 1.36, 0.08],
      [0.06, 1.34, -0.42],
      [0.04, 1.12, -0.84],
      [0.0, 0.76, -1.0],
    ],
    r: [0.16, 0.22, 0.13],
  },
  {
    pts: [
      [0.48, 1.22, 0.04],
      [0.42, 1.24, -0.42],
      [0.32, 1.06, -0.78],
      [0.22, 0.74, -0.94],
    ],
    r: [0.15, 0.2, 0.13],
  },
  // Ondas laterais sobre as têmporas/orelhas (integradas à touca, dentro do arco do headset)
  {
    pts: [
      [-0.8, 0.48, 0.36],
      [-0.91, 0.7, 0.08],
      [-0.9, 0.82, -0.34],
      [-0.72, 0.66, -0.68],
    ],
    r: [0.09, 0.14, 0.11],
  },
  {
    pts: [
      [0.8, 0.48, 0.36],
      [0.91, 0.7, 0.08],
      [0.9, 0.82, -0.34],
      [0.72, 0.66, -0.68],
    ],
    r: [0.09, 0.14, 0.11],
  },
]

/** Perfil de cápsula (r 0.64, meio-comprimento 0.16) girado para formar o tronco; UV v = baixo→cima */
const TORSO_PROFILE = (() => {
  const pts: THREE.Vector2[] = []
  const r = 0.64
  const half = 0.16
  for (let i = 0; i <= 14; i++) {
    const a = -Math.PI / 2 + (i / 14) * (Math.PI / 2)
    pts.push(new THREE.Vector2(Math.max(r * Math.cos(a), 0.002), -half + r * Math.sin(a)))
  }
  for (let i = 0; i <= 14; i++) {
    const a = (i / 14) * (Math.PI / 2)
    pts.push(new THREE.Vector2(Math.max(r * Math.cos(a), 0.002), half + r * Math.sin(a)))
  }
  return pts
})()

/** Raio horizontal da cápsula do tronco na altura y */
function torsoProfileRadius(y: number) {
  const half = 0.16
  const r = 0.64
  if (Math.abs(y) <= half) return r
  const dy = Math.abs(y) - half
  return Math.sqrt(Math.max(r * r - dy * dy, 0))
}

/** Coordenada Z da superfície frontal do tronco (escala [1.06, 1, 0.86]) */
function torsoSurfaceZ(x: number, y: number) {
  const r = torsoProfileRadius(y)
  return 0.86 * Math.sqrt(Math.max(r * r - (x / 1.06) ** 2, 0))
}

/** Bolso canguru curvado que abraça a frente do moletom sem bordas abertas */
function createPocketGeometry() {
  const geo = new THREE.PlaneGeometry(0.66, 0.27, 16, 8)
  const pos = geo.attributes.position
  const yCenter = -0.16
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i)
    const y = pos.getY(i)
    const ny = (y + 0.135) / 0.27 // 0 base -> 1 topo
    x *= 1 - 0.22 * ny // recorte diagonal típico do bolso canguru
    const nx = Math.abs(x) / (0.33 * (1 - 0.22 * ny))
    const edgeX = 1 - smoothstep(0.75, 1.0, nx)
    const edgeY = smoothstep(0, 0.16, ny) * (1 - smoothstep(0.84, 1.0, ny))
    const zOffset = -0.014 + 0.042 * edgeX * edgeY
    const z = torsoSurfaceZ(x, yCenter + y) + zOffset
    pos.setXYZ(i, x, yCenter + y, z)
  }
  geo.computeVertexNormals()
  return geo
}

/**
 * Moletom casual desenhado em canvas com bolso canguru suave, barra canelada e calça escura.
 * Com phiStart = π no torno, a frente do corpo fica no meio da textura (u = 0,5).
 */
function hoodieTexture() {
  const w = 512
  const h = 256
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  const cx = w / 2
  const Y = (v: number) => v * h

  // Corpo do moletom
  ctx.fillStyle = PALETTE.hoodie
  ctx.fillRect(0, 0, w, h)

  // Sombra sutil do bolso canguru na frente
  const hem = Y(0.72)
  const ribTop = Y(0.65)
  ctx.fillStyle = PALETTE.hoodieDark
  ctx.beginPath()
  ctx.moveTo(cx - 56, Y(0.46))
  ctx.lineTo(cx + 56, Y(0.46))
  ctx.lineTo(cx + 76, ribTop)
  ctx.lineTo(cx - 76, ribTop)
  ctx.closePath()
  ctx.globalAlpha = 0.28
  ctx.fill()
  ctx.globalAlpha = 1

  // Barra canelada na cintura do moletom
  ctx.fillStyle = PALETTE.hoodieDark
  ctx.fillRect(0, ribTop, w, hem - ribTop)

  // Calça escura abaixo do moletom
  ctx.fillStyle = PALETTE.pants
  ctx.fillRect(0, hem, w, h - hem)

  // Sombra suave da barra do moletom sobre a calça
  ctx.fillStyle = 'rgba(12, 18, 15, 0.28)'
  ctx.fillRect(0, hem, w, 5)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

/** Malha com material PBR estilo clay/vinil e sombras suaves */
export function Part({
  color,
  roughness,
  metalness,
  outline: _outline,
  children,
  ...props
}: {
  color: string
  roughness?: number
  metalness?: number
  outline?: number
  children: ReactNode
} & ThreeElements['mesh']) {
  void _outline
  return (
    <mesh material={toon(color, { roughness, metalness })} castShadow receiveShadow {...props}>
      {children}
    </mesh>
  )
}

/** Poses dos bracinhos: rotação no ombro (x = frente/trás, z = abrir) */
const POSES = {
  rest: { x: 0.05, z: 0.48 },
  type: { x: -1.15, z: -0.15 },
} as const

/**
 * Avatar 3D estilizado (estética clay/vinil) com pele branca, moletom, headset e cabelo castanho escuro ondulado com topete.
 * A origem do grupo é o centro da cabeça.
 */
export function Avatar({
  lookRef,
  pose = 'rest',
  typing = false,
  ...props
}: {
  lookRef: RefObject<Look>
  pose?: keyof typeof POSES
  typing?: boolean
} & ThreeElements['group']) {
  const body = useRef<THREE.Group>(null)
  const neck = useRef<THREE.Group>(null)
  const irises = useRef<(THREE.Group | null)[]>([])
  const eyes = useRef<(THREE.Group | null)[]>([])
  const brows = useRef<(THREE.Group | null)[]>([])
  const arms = useRef<(THREE.Group | null)[]>([])
  const quiff = useRef<THREE.Group>(null)

  const cur = useRef({ yaw: 0, pitch: 0 })
  const blink = useRef({ next: 2, t: -1 })

  const eyeMaterial = useMemo(() => glossyEyeMaterial(), [])
  const hoodieMat = useMemo(() => toonWithMap(hoodieTexture(), { roughness: 0.84 }), [])

  const geos = useMemo(() => {
    const head = createHeadGeometry()
    const nose = createNoseGeometry()
    const hairCap = createHairCapGeometry()
    const pocket = createPocketGeometry()
    const locks = HAIR_LOCKS.map((spec) =>
      createTaperedTube(
        spec.pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
        spec.r[0],
        spec.r[1],
        spec.r[2],
      ),
    )
    const cords = [-1, 1].map((side) =>
      createTaperedTube(
        [
          new THREE.Vector3(side * 0.13, 0.6, torsoSurfaceZ(side * 0.13, 0.6) + 0.065),
          new THREE.Vector3(side * 0.16, 0.44, torsoSurfaceZ(side * 0.16, 0.44) + 0.045),
          new THREE.Vector3(side * 0.15, 0.24, torsoSurfaceZ(side * 0.15, 0.24) + 0.032),
          new THREE.Vector3(side * 0.145, 0.06, torsoSurfaceZ(side * 0.145, 0.06) + 0.032),
        ],
        0.023,
        0.023,
        0.022,
        14,
        8,
      ),
    )
    const micBoom = createTaperedTube(
      [
        new THREE.Vector3(-1.16, -0.2, 0.06),
        new THREE.Vector3(-1.08, -0.42, 0.52),
        new THREE.Vector3(-0.74, -0.53, 0.88),
        new THREE.Vector3(-0.44, -0.54, 1.04),
      ],
      0.024,
      0.019,
      0.017,
      14,
      8,
    )
    return { head, nose, hairCap, pocket, locks, cords, micBoom }
  }, [])

  useEffect(
    () => () => {
      eyeMaterial.dispose()
      hoodieMat.map?.dispose()
      hoodieMat.dispose()
      geos.head.dispose()
      geos.nose.dispose()
      geos.hairCap.dispose()
      geos.pocket.dispose()
      geos.locks.forEach((g) => g.dispose())
      geos.cords.forEach((g) => g.dispose())
      geos.micBoom.dispose()
    },
    [eyeMaterial, hoodieMat, geos],
  )

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    dt = Math.min(dt, 0.05)
    const target = lookRef.current ?? { yaw: 0, pitch: 0 }
    const c = cur.current
    c.yaw = damp(c.yaw, target.yaw, 6, dt)
    c.pitch = damp(c.pitch, target.pitch, 6, dt)

    const breath = Math.sin(t * 1.8)
    if (body.current) {
      body.current.rotation.y = c.yaw * 0.18
      body.current.position.y = pose === 'rest' ? Math.abs(Math.sin(t * 1.2)) * 0.04 : breath * 0.01
      body.current.rotation.z = pose === 'rest' ? Math.sin(t * 1.2) * 0.015 : 0
    }
    if (neck.current) neck.current.rotation.set(c.pitch * 0.5 + breath * 0.01, c.yaw * 0.6, -c.yaw * 0.12)
    if (quiff.current) quiff.current.rotation.z = Math.sin(t * 2.3) * 0.012 - c.yaw * 0.025

    // Piscar a cada 2–5 s
    const b = blink.current
    if (t > b.next) {
      b.t = t
      b.next = t + 2 + Math.random() * 3
    }
    const open = b.t < 0 ? 1 : Math.min(1, Math.abs(t - b.t - 0.08) / 0.08)
    eyes.current.forEach((eye) => {
      if (eye) eye.scale.y = 0.06 + 0.94 * open
    })
    irises.current.forEach((iris) => {
      if (!iris) return
      iris.position.x = damp(iris.position.x, c.yaw * 0.045, 10, dt)
      iris.position.y = damp(iris.position.y, -c.pitch * 0.045, 10, dt)
    })
    brows.current.forEach((brow) => {
      if (brow) brow.position.y = damp(brow.position.y, Math.max(0, -c.pitch) * 0.08, 6, dt)
    })

    arms.current.forEach((arm, i) => {
      if (!arm) return
      const side = i === 0 ? -1 : 1
      const p = POSES[pose]
      const tap = typing ? Math.sin(t * 17 + i * 2.3) * 0.07 + Math.sin(t * 6 + i) * 0.03 : 0
      const sway = pose === 'rest' ? Math.sin(t * 1.2 + i * Math.PI) * 0.05 : 0
      arm.rotation.x = p.x + tap + sway
      arm.rotation.z = side * p.z
    })
  })

  return (
    <group {...props}>
      <group ref={body}>
        {/* ---------- Corpinho com moletom ---------- */}
        <group position={[0, -2.06, 0]}>
          {/* Tronco com o moletom desenhado */}
          <mesh material={hoodieMat} scale={[1.06, 1, 0.86]} castShadow receiveShadow>
            <latheGeometry args={[TORSO_PROFILE, 48, Math.PI, Math.PI * 2]} />
          </mesh>

          {/* Pescoço suave conectando tronco e cabeça */}
          <Part color={PALETTE.skin} roughness={0.58} position={[0, 0.82, 0.01]}>
            <cylinderGeometry args={[0.25, 0.28, 0.28, 28]} />
          </Part>

          {/* Camiseta branca aparecendo sutilmente por baixo da gola do moletom */}
          <Part
            color={PALETTE.shirtWhite}
            roughness={0.78}
            position={[0, 0.74, 0.02]}
            rotation={[Math.PI / 2 + 0.16, 0, 0]}
          >
            <torusGeometry args={[0.28, 0.045, 12, 32]} />
          </Part>

          {/* Gola fofa/capuz arredondado do moletom em 3D */}
          <Part
            color={PALETTE.hoodie}
            roughness={0.84}
            position={[0, 0.67, 0.04]}
            rotation={[Math.PI / 2 + 0.24, 0, 0]}
            scale={[1.04, 1.06, 0.92]}
          >
            <torusGeometry args={[0.35, 0.105, 16, 36]} />
          </Part>

          {/* Cordões do moletom em 3D com ponteiras */}
          {geos.cords.map((geo, idx) => {
            const side = idx === 0 ? -1 : 1
            return (
              <group key={side}>
                <mesh
                  geometry={geo}
                  material={toon(PALETTE.cord, { roughness: 0.72 })}
                  castShadow
                  receiveShadow
                />
                <Part
                  color={PALETTE.gold}
                  roughness={0.28}
                  metalness={0.75}
                  position={[side * 0.145, 0.055, torsoSurfaceZ(side * 0.145, 0.055) + 0.032]}
                >
                  <capsuleGeometry args={[0.022, 0.022, 6, 10]} />
                </Part>
              </group>
            )
          })}

          {/* Bolso canguru frontal em 3D */}
          <mesh
            geometry={geos.pocket}
            material={toon(PALETTE.hoodie, { roughness: 0.85 })}
            castShadow
            receiveShadow
          />

          {/* Bracinhos: manga do moletom, punho canelado e mão */}
          {[-1, 1].map((side, i) => (
            <group
              key={side}
              ref={(el) => {
                arms.current[i] = el
              }}
              position={[side * 0.65, 0.42, 0]}
            >
              <Part color={PALETTE.hoodie} roughness={0.84} position={[0, -0.12, 0]}>
                <sphereGeometry args={[0.255, 22, 18]} />
              </Part>
              <Part color={PALETTE.hoodie} roughness={0.84} position={[0, -0.38, 0]}>
                <capsuleGeometry args={[0.18, 0.3, 10, 18]} />
              </Part>
              <Part color={PALETTE.hoodieDark} roughness={0.86} position={[0, -0.58, 0]}>
                <cylinderGeometry args={[0.16, 0.155, 0.085, 18]} />
              </Part>
              <Part color={PALETTE.skin} roughness={0.58} position={[0, -0.72, 0]}>
                <sphereGeometry args={[0.175, 22, 18]} />
              </Part>
            </group>
          ))}

          {/* Calça social e sapatos */}
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.28, -0.82, 0]}>
              <Part color={PALETTE.pants} roughness={0.82}>
                <capsuleGeometry args={[0.22, 0.22, 10, 18]} />
              </Part>
              <Part
                color={PALETTE.shoe}
                roughness={0.48}
                position={[side * 0.02, -0.36, 0.1]}
                scale={[1, 0.58, 1.45]}
              >
                <sphereGeometry args={[0.24, 22, 18]} />
              </Part>
              <Part
                color={PALETTE.sole}
                roughness={0.85}
                position={[side * 0.02, -0.43, 0.1]}
                scale={[1.04, 0.18, 1.48]}
              >
                <sphereGeometry args={[0.24, 20, 12]} />
              </Part>
            </group>
          ))}
        </group>

        {/* ---------- Cabeça (gira a partir do pescoço) ---------- */}
        <group ref={neck} position={[0, -1.1, 0]}>
          <group position={[0, 1.1, 0]}>
            {/* Cabeça em superelipse suave (pele branca clara e acabamento acetinado) */}
            <mesh
              geometry={geos.head}
              material={toon(PALETTE.skin, { roughness: 0.58 })}
              scale={[1, 1, HEAD_Z_SCALE]}
              castShadow
              receiveShadow
            />

            {/* Orelhas arredondadas em estilo C com concavidade interna */}
            {[-1, 1].map((side) => (
              <group key={side} position={[side * 1.05, -0.08, -0.02]} rotation={[0, side * 0.12, 0]}>
                <Part color={PALETTE.skin} roughness={0.58} scale={[0.52, 1.0, 0.78]}>
                  <sphereGeometry args={[0.21, 24, 18]} />
                </Part>
                <Part
                  color={PALETTE.skinShade}
                  roughness={0.62}
                  position={[side * 0.035, -0.01, 0.03]}
                  scale={[0.36, 0.62, 0.48]}
                >
                  <sphereGeometry args={[0.15, 16, 12]} />
                </Part>
              </group>
            ))}

            {/* Touca base do cabelo */}
            <mesh
              geometry={geos.hairCap}
              material={toon(PALETTE.hair, { roughness: 0.78 })}
              castShadow
              receiveShadow
            />

            {/* Cabelo ondulado com topete esculpido */}
            <group ref={quiff}>
              {geos.locks.map((geo, i) => (
                <mesh
                  key={i}
                  geometry={geo}
                  material={toon(PALETTE.hair, { roughness: 0.78 })}
                  castShadow
                  receiveShadow
                />
              ))}
            </group>

            {/* Olhos grandes em cápsula vertical preta brilhante */}
            {[-1, 1].map((side, i) => {
              const x = side * EYE_X
              const [rx, ry] = tangent(x, EYE_Y)
              return (
                <group
                  key={side}
                  position={[x, EYE_Y, surfaceZ(x, EYE_Y) - 0.02]}
                  rotation={[rx, ry, 0]}
                >
                  <group
                    ref={(el) => {
                      irises.current[i] = el
                    }}
                  >
                    <group
                      ref={(el) => {
                        eyes.current[i] = el
                      }}
                    >
                      <mesh material={eyeMaterial} scale={[1, 1, 0.52]} castShadow>
                        <capsuleGeometry args={[0.145, 0.11, 12, 24]} />
                      </mesh>
                    </group>
                  </group>
                </group>
              )
            })}

            {/* Sobrancelhas finas arqueadas */}
            {[-1, 1].map((side, i) => {
              const x = side * EYE_X
              const [rx, ry] = tangent(x, BROW_Y)
              const arc = 1.15
              const rArc = 0.22
              const endX = rArc * Math.sin(arc / 2)
              const endY = rArc * Math.cos(arc / 2) - 0.2
              return (
                <group
                  key={side}
                  ref={(el) => {
                    brows.current[i] = el
                  }}
                >
                  <group
                    position={[x, BROW_Y, surfaceZ(x, BROW_Y) - 0.004]}
                    rotation={[rx, ry, -side * 0.05]}
                  >
                    <mesh
                      material={toon(PALETTE.hair, { roughness: 0.72 })}
                      position={[0, -0.2, 0]}
                      rotation={[0, 0, Math.PI / 2 - arc / 2]}
                      castShadow
                    >
                      <torusGeometry args={[rArc, 0.024, 10, 24, arc]} />
                    </mesh>
                    {[-1, 1].map((cap) => (
                      <mesh
                        key={cap}
                        material={toon(PALETTE.hair, { roughness: 0.72 })}
                        position={[cap * endX, endY, 0]}
                      >
                        <sphereGeometry args={[0.024, 10, 8]} />
                      </mesh>
                    ))}
                  </group>
                </group>
              )
            })}

            {/* Nariz geométrico em cunha arredondada (sem brilho artificial) */}
            {(() => {
              const [rx] = tangent(0, NOSE_Y)
              return (
                <mesh
                  geometry={geos.nose}
                  material={toon(PALETTE.nose, { roughness: 0.56 })}
                  position={[0, NOSE_Y, surfaceZ(0, NOSE_Y) - 0.008]}
                  rotation={[rx, 0, 0]}
                  castShadow
                  receiveShadow
                />
              )
            })()}

            {/* Headset 3D estilizado: arco acolchoado atrás do topete, conchas e microfone */}
            <Part
              color={PALETTE.phones}
              roughness={0.42}
              metalness={0.18}
              position={[0, 0.14, -0.06]}
              rotation={[-0.14, 0, 0]}
              scale={[1.09, 1.33, 1.8]}
            >
              <torusGeometry args={[1.18, 0.056, 14, 42, Math.PI]} />
            </Part>
            <Part
              color={PALETTE.phonesSoft}
              roughness={0.82}
              position={[0, 0.14, -0.06]}
              rotation={[-0.14, 0, Math.PI * 0.225]}
              scale={[1.06, 1.3, 1.4]}
            >
              <torusGeometry args={[1.16, 0.044, 10, 30, Math.PI * 0.55]} />
            </Part>
            {[-1, 1].map((side) => (
              <group key={side}>
                {/* Hastes laterais conectando arco às conchas */}
                <Part
                  color={PALETTE.phones}
                  roughness={0.4}
                  metalness={0.22}
                  position={[side * 1.24, 0.04, -0.05]}
                  rotation={[0, 0, side * 0.26]}
                  scale={[0.8, 1, 1.2]}
                >
                  <capsuleGeometry args={[0.045, 0.22, 8, 12]} />
                </Part>
                {/* Concha auricular */}
                <group position={[side * 1.16, -0.07, -0.04]} rotation={[0, 0, Math.PI / 2]}>
                  <Part color={PALETTE.phones} roughness={0.4} metalness={0.18}>
                    <cylinderGeometry args={[0.31, 0.33, 0.18, 32]} />
                  </Part>
                  <Part
                    color={PALETTE.phonesSoft}
                    roughness={0.85}
                    position={[0, side * 0.095, 0]}
                    rotation={[Math.PI / 2, 0, 0]}
                  >
                    <torusGeometry args={[0.25, 0.078, 16, 32]} />
                  </Part>
                  <Part
                    color={PALETTE.gold}
                    roughness={0.25}
                    metalness={0.85}
                    position={[0, side * -0.095, 0]}
                  >
                    <cylinderGeometry args={[0.2, 0.22, 0.035, 32]} />
                  </Part>
                </group>
              </group>
            ))}
            {/* Haste e cápsula do microfone no lado esquerdo */}
            <mesh
              geometry={geos.micBoom}
              material={toon(PALETTE.phones, { roughness: 0.44, metalness: 0.2 })}
              castShadow
              receiveShadow
            />
            <Part
              color={PALETTE.phonesSoft}
              roughness={0.88}
              position={[-0.42, -0.54, 1.05]}
              rotation={[0, 0.52, Math.PI / 2]}
            >
              <capsuleGeometry args={[0.04, 0.055, 8, 12]} />
            </Part>
          </group>
        </group>
      </group>
    </group>
  )
}
