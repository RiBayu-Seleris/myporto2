import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { ACCENT, BARS, BLUE, EDGES, FLOW, FLOW_DEPTH, INTERFACE, panelProgress } from './layout'

export interface SceneColors {
  surface: string
  blue: string
  signal: string
  ink: string
  line: string
}

interface Props {
  progress: RefObject<number>
  pointer: RefObject<{ x: number; y: number }>
  colors: SceneColors
  dark: boolean
  /** Called with R3F's invalidate so outside code (GSAP, pointer) can request a frame. */
  onReady: (invalidate: () => void) => void
  active: boolean
}

function Panels({ progress, pointer, colors, dark, onReady }: Omit<Props, 'active'>) {
  const { invalidate, size, camera } = useThree()
  const group = useRef<THREE.Group>(null)
  const key = useRef<THREE.DirectionalLight>(null)
  const tilt = useRef({ x: 0, y: 0 })

  const geo = useMemo(() => new THREE.BoxGeometry(1, 1, 0.06), [])
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(geo), [geo])
  const barGeo = useMemo(() => new THREE.PlaneGeometry(1, 0.07), [])
  const panels = useMemo(
    () =>
      INTERFACE.map((_, i) => {
        const mat = new THREE.MeshStandardMaterial({
          roughness: 0.35,
          metalness: 0.05,
          transparent: true,
          depthWrite: false,
        })
        const mesh = new THREE.Mesh(geo, mat)
        const lineMat = new THREE.LineBasicMaterial({ transparent: true })
        mesh.add(new THREE.LineSegments(edgeGeo, lineMat))
        return { mesh, mat, lineMat, i }
      }),
    [geo, edgeGeo],
  )
  const bars = useMemo(
    () =>
      BARS.map(([p, x, y, w]) => {
        const mat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false })
        const m = new THREE.Mesh(barGeo, mat)
        m.position.set(x + w / 2 - 0.0, y, 0.035)
        m.scale.set(w, 1, 1)
        panels[p]!.mesh.add(m)
        return { mat, p }
      }),
    [barGeo, panels],
  )
  const connectors = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(EDGES.length * 6), 3))
    const mat = new THREE.LineBasicMaterial({ transparent: true })
    return { g, mat, obj: new THREE.LineSegments(g, mat) }
  }, [])

  useEffect(() => {
    panels.forEach(({ mat, lineMat, i }) => {
      mat.color.set(i === ACCENT ? colors.signal : i === BLUE ? colors.blue : colors.surface)
      lineMat.color.set(colors.blue)
    })
    bars.forEach(({ mat }) => mat.color.set(colors.ink))
    connectors.mat.color.set(colors.blue)
    invalidate()
  }, [colors, panels, bars, connectors, invalidate])

  useEffect(() => onReady(invalidate), [onReady, invalidate])

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera
    cam.position.z = size.width / size.height < 1.1 ? 15.5 : 12.5
    cam.updateProjectionMatrix()
    invalidate()
  }, [size, camera, invalidate])

  useEffect(
    () => () => {
      geo.dispose()
      edgeGeo.dispose()
      barGeo.dispose()
      connectors.g.dispose()
      connectors.mat.dispose()
      panels.forEach((p) => (p.mat.dispose(), p.lineMat.dispose()))
      bars.forEach((b) => b.mat.dispose())
    },
    [geo, edgeGeo, barGeo, connectors, panels, bars],
  )

  useFrame(() => {
    const t = progress.current ?? 0
    const pos = connectors.g.attributes.position as THREE.BufferAttribute
    panels.forEach(({ mesh, mat, lineMat, i }) => {
      const k = panelProgress(t, i)
      const a = FLOW[i]!
      const b = INTERFACE[i]!
      mesh.position.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, FLOW_DEPTH[i]! * (1 - k))
      mesh.scale.set(a[2] + (b[2] - a[2]) * k, a[3] + (b[3] - a[3]) * k, 1)
      const solid = i === ACCENT || i === BLUE ? 0.95 : dark ? 0.62 : 0.72
      mat.opacity = 0.06 + (solid - 0.06) * k
      lineMat.opacity = 1 - 0.7 * k
    })
    bars.forEach(
      ({ mat, p }) => (mat.opacity = Math.max(0, panelProgress(t, p) - 0.55) * (dark ? 0.5 : 0.28) * 2.2),
    )
    // Connectors run edge to edge with a small gap, so they never cross or touch a node.
    const GAP = 0.08
    EDGES.forEach(([a, b], j) => {
      const ma = panels[a]!.mesh
      const mb = panels[b]!.mesh
      const ax = ma.position.x + ma.scale.x / 2 + GAP
      const bx = mb.position.x - mb.scale.x / 2 - GAP
      pos.setXYZ(j * 2, ax, ma.position.y, ma.position.z)
      pos.setXYZ(j * 2 + 1, Math.max(ax, bx), mb.position.y, mb.position.z)
    })
    pos.needsUpdate = true
    connectors.mat.opacity = Math.max(0, 1 - t * 1.6)

    const target = pointer.current ?? { x: 0, y: 0 }
    tilt.current.x += (target.x - tilt.current.x) * 0.08
    tilt.current.y += (target.y - tilt.current.y) * 0.08
    if (group.current) {
      group.current.rotation.x = -0.12 * t + tilt.current.y * 0.35
      group.current.rotation.y = 0.28 * t + tilt.current.x * 0.5
    }
    if (key.current) key.current.position.set(3 + target.x * 6, 4 - target.y * 6, 6)
    if (Math.abs(target.x - tilt.current.x) > 0.001 || Math.abs(target.y - tilt.current.y) > 0.001)
      invalidate()
  })

  return (
    <>
      <ambientLight intensity={dark ? 0.55 : 0.85} />
      <directionalLight ref={key} intensity={dark ? 1.6 : 1.3} position={[3, 4, 6]} />
      <group ref={group}>
        {panels.map((p) => (
          <primitive key={p.i} object={p.mesh} />
        ))}
        <primitive object={connectors.obj} />
      </group>
    </>
  )
}

export default function HeroScene({ active, ...rest }: Props) {
  return (
    <Canvas
      frameloop={active ? 'demand' : 'never'}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 32, position: [0, 0, 12.5], near: 0.1, far: 100 }}
      aria-hidden
    >
      <Panels {...rest} />
    </Canvas>
  )
}
