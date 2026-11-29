import { Environment, Lightformer } from '@react-three/drei'

/**
 * Iluminação de estúdio suave para estética 3D estilizada (clay/vinil):
 * - Environment procedural offline com Lightformers para reflexo especular nos olhos.
 * - Luz principal (key) no topo-esquerda com sombra suave, preenchimento frio e contraluz.
 */
export function Lights({ mobile = false }: { mobile?: boolean }) {
  return (
    <>
      <Environment resolution={mobile ? 64 : 128} frames={1}>
        <Lightformer
          form="circle"
          intensity={2.6}
          color="#ffffff"
          position={[-2.6, 3.8, 5.2]}
          scale={1.15}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.45}
          color="#eef4ff"
          position={[0, 6, 0]}
          scale={[8, 8, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.35}
          color="#d6e4ff"
          position={[5, 2, -2]}
          scale={[4, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.1}
          color="#9ec5ff"
          position={[0, 2.5, -5.5]}
          scale={5.5}
          target={[0, 0, 0]}
        />
      </Environment>

      <hemisphereLight args={['#eef4ff', '#2b2220', 0.85]} />
      <directionalLight
        position={[-3.2, 4.8, 5.5]}
        intensity={1.75}
        color="#fff7f0"
        castShadow
        shadow-mapSize={mobile ? [512, 512] : [1024, 1024]}
        shadow-bias={-0.0005}
        shadow-normalBias={0.03}
        shadow-radius={4}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />
      <directionalLight position={[4.5, 1.5, 3.5]} intensity={0.65} color="#d8e6ff" />
      <directionalLight position={[2.5, 3.0, -4.5]} intensity={0.95} color="#b8d4ff" />
    </>
  )
}
