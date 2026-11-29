import * as THREE from 'three'

/** Cor de contorno herdada (mantida para compatibilidade de imports e detalhes escuros) */
export const OUTLINE = '#17201b'

/** Paleta do avatar e da cena calibrada para iluminação PBR */
export const PALETTE = {
  skin: '#f5c7aa',
  skinShade: '#e2ae8e',
  nose: '#ecc0a2',
  blush: '#f2998a',
  hair: '#3b2518',
  hairLight: '#4e3322',
  eye: '#08090c',
  mouth: '#5a2a1e',
  shirt: '#2f4a3a', // verde floresta (cor de marca)
  shirtLight: '#4b7259',
  hoodie: '#3b634c',
  hoodieDark: '#2b4a38',
  cord: '#f3f0e8',
  pants: '#262b2e',
  shoe: '#3b2a20',
  sole: '#17120e',
  belt: '#2a1c14',
  blazer: '#2f4a3a', // verde floresta (cor de marca)
  blazerDark: '#213529',
  shirtWhite: '#f5f2eb',
  tie: '#262b30',
  gold: '#d4b26a',
  silver: '#c9ced4',
  phones: '#22262b',
  phonesSoft: '#3a4047',
  white: '#ffffff',
}

export type MaterialOptions = {
  roughness?: number
  metalness?: number
}

const cache = new Map<string, THREE.MeshStandardMaterial>()

/** Material PBR estilo clay/vinil compartilhado por cor e propriedades */
export function toon(color: string, opts?: MaterialOptions) {
  const roughness = opts?.roughness ?? 0.62
  const metalness = opts?.metalness ?? 0.02
  const key = `${color}:${roughness}:${metalness}`
  let mat = cache.get(key)
  if (!mat) {
    mat = new THREE.MeshStandardMaterial({ color, roughness, metalness })
    cache.set(key, mat)
  }
  return mat
}

/** Material PBR com textura (não entra no cache; quem cria deve liberar com dispose) */
export function toonWithMap(map: THREE.Texture, opts?: MaterialOptions) {
  const roughness = opts?.roughness ?? 0.8
  const metalness = opts?.metalness ?? 0.02
  return new THREE.MeshStandardMaterial({ map, roughness, metalness })
}

/** Material físico preto brilhante com clearcoat para os olhos estilizados */
export function glossyEyeMaterial() {
  return new THREE.MeshPhysicalMaterial({
    color: PALETTE.eye,
    roughness: 0.08,
    metalness: 0,
    clearcoat: 0.8,
    clearcoatRoughness: 0.05,
    envMapIntensity: 0.85,
  })
}
