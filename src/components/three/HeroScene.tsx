import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { ACCENT, BARS, BLUE, EDGES, FLOW, FLOW_DEPTH, INTERFACE, panelProgress, smoothstep } from './layout'
import {
  backgroundFragment,
  backgroundVertex,
  gradeFragment,
  gradeVertex,
  particleFragment,
  particleVertex,
} from './shaders'
import { contactShadowTexture, flakeNormalMap, frostRoughnessMap } from './textures'

export interface SceneColors {
  paper: string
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

const PARTICLES = 520
// Resolution steps for adaptive quality, never above the screen's own pixel ratio.
const DPR_STEPS = [1.75, 1.5, 1.25, 1].filter(
  (d, i, all) =>
    d <= Math.min(typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1, 1.75) ||
    i === all.length - 1,
)

/** Deterministic pseudo-random numbers (mulberry32), so the particle layout is the same on every visit. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function particleData() {
  const random = seeded(20261229)
  const edge = new Float32Array(PARTICLES)
  const phase = new Float32Array(PARTICLES)
  const speed = new Float32Array(PARTICLES)
  const rand = new Float32Array(PARTICLES * 3)
  for (let i = 0; i < PARTICLES; i++) {
    edge[i] = i % EDGES.length
    phase[i] = random()
    speed[i] = 0.08 + random() * 0.18
    for (let k = 0; k < 3; k++) rand[i * 3 + k] = random() * 2 - 1
  }
  return { edge, phase, speed, rand }
}

/** Image-based lighting from a procedural studio room (no HDRI download). */
function useEnvironment() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const env = pmrem.fromScene(room, 0.04).texture
    scene.environment = env
    scene.environmentIntensity = 0.9
    return () => {
      scene.environment = null
      env.dispose()
      pmrem.dispose()
      room.dispose()
    }
  }, [gl, scene])
}

/** Post-processing: MSAA render → bloom → ACES tone mapping + sRGB → colour grade, vignette, grain. */
function usePostProcessing(dark: boolean) {
  const { gl, scene, camera, size } = useThree()
  const dpr = useThree((s) => s.viewport.dpr)
  const passes = useMemo(() => {
    const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 })
    const composer = new EffectComposer(gl, target)
    composer.addPass(new RenderPass(scene, camera))
    const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.7, 0.55, 0.82)
    composer.addPass(bloom)
    composer.addPass(new OutputPass())
    const grade = new ShaderPass(
      new THREE.ShaderMaterial({
        uniforms: {
          tDiffuse: { value: null },
          uTime: { value: 0 },
          uGrain: { value: 0.035 },
          uVignette: { value: 0.35 },
          uAberration: { value: 0.012 },
          uGrade: { value: 0.35 },
          uShadow: { value: new THREE.Color('#8fa4ff') },
          uHighlight: { value: new THREE.Color('#ffe2c8') },
          uResolution: { value: new THREE.Vector2(1, 1) },
        },
        vertexShader: gradeVertex,
        fragmentShader: gradeFragment,
      }),
    )
    composer.addPass(grade)
    return { composer, bloom, grade }
  }, [gl, scene, camera])

  useEffect(() => {
    // ACES for the cinematic dark look; Khronos PBR Neutral in light mode keeps the page colours true.
    gl.toneMapping = dark ? THREE.ACESFilmicToneMapping : THREE.NeutralToneMapping
    passes.bloom.strength = dark ? 0.6 : 0.12
    passes.bloom.threshold = dark ? 0.86 : 0.98
    passes.grade.uniforms.uGrade!.value = dark ? 0.35 : 0
    passes.grade.uniforms.uVignette!.value = dark ? 0.38 : 0
    passes.grade.uniforms.uAberration!.value = dark ? 0.012 : 0.006
    passes.grade.uniforms.uGrain!.value = dark ? 0.035 : 0.018
  }, [dark, passes, gl])

  useEffect(() => {
    passes.composer.setPixelRatio(dpr)
    passes.composer.setSize(size.width, size.height)
    passes.grade.uniforms.uResolution!.value.set(size.width * dpr, size.height * dpr)
  }, [passes, size, dpr])

  useEffect(() => () => passes.composer.dispose(), [passes])
  return passes
}

function Scene({ progress, pointer, colors, dark, onReady }: Omit<Props, 'active'>) {
  const { invalidate, size, camera, setDpr } = useThree()
  useEnvironment()
  const post = usePostProcessing(dark)
  const group = useRef<THREE.Group>(null)
  const key = useRef<THREE.SpotLight>(null)
  const tilt = useRef({ x: 0, y: 0 })
  const perf = useRef({ frames: 0, time: 0, step: 0 })

  const textures = useMemo(
    () => ({ flakes: flakeNormalMap(), frost: frostRoughnessMap(), shadow: contactShadowTexture() }),
    [],
  )

  // Rounded panels (procedural geometry) with physically based materials.
  const geo = useMemo(() => new RoundedBoxGeometry(1, 1, 0.08, 3, 0.035), [])
  const edgeGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 0.08)), [])
  const barGeo = useMemo(() => new THREE.PlaneGeometry(1, 0.07), [])
  const panels = useMemo(
    () =>
      INTERFACE.map((_, i) => {
        const mat =
          i === ACCENT
            ? // Clearcoat over metallic flakes, like car paint.
              new THREE.MeshPhysicalMaterial({
                metalness: 0.55,
                roughness: 0.38,
                normalMap: textures.flakes,
                normalScale: new THREE.Vector2(0.35, 0.35),
                clearcoat: 1,
                clearcoatRoughness: 0.04,
              })
            : i === BLUE
              ? // Thin-film iridescence with a soft emissive core.
                new THREE.MeshPhysicalMaterial({
                  metalness: 0.15,
                  roughness: 0.28,
                  iridescence: 1,
                  iridescenceIOR: 1.35,
                  iridescenceThicknessRange: [120, 420],
                  clearcoat: 1,
                  clearcoatRoughness: 0.08,
                  emissiveIntensity: 0.12,
                })
              : // Frosted glass: transmission with a noise roughness map.
                new THREE.MeshPhysicalMaterial({
                  roughness: 0.22,
                  roughnessMap: textures.frost,
                  transmission: 1,
                  thickness: 0.5,
                  ior: 1.45,
                  clearcoat: 0.6,
                  clearcoatRoughness: 0.15,
                })
        const mesh = new THREE.Mesh(geo, mat)
        const lineMat = new THREE.LineBasicMaterial({ transparent: true, toneMapped: false })
        mesh.add(new THREE.LineSegments(edgeGeo, lineMat))
        return { mesh, mat, lineMat, i }
      }),
    [geo, edgeGeo, textures],
  )
  const bars = useMemo(
    () =>
      BARS.map(([p, x, y, w]) => {
        const mat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false })
        const m = new THREE.Mesh(barGeo, mat)
        m.position.set(x + w / 2, y, 0.045)
        m.scale.set(w, 1, 1)
        panels[p]!.mesh.add(m)
        return { mat, p }
      }),
    [barGeo, panels],
  )
  const connectors = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(EDGES.length * 6), 3))
    const mat = new THREE.LineBasicMaterial({ transparent: true, toneMapped: false })
    return { g, mat, obj: new THREE.LineSegments(g, mat) }
  }, [])

  // GPU particles: positions are computed in the vertex shader, the CPU only updates a few uniforms.
  const particles = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const { edge, phase, speed, rand } = particleData()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(PARTICLES * 3), 3))
    g.setAttribute('aEdge', new THREE.BufferAttribute(edge, 1))
    g.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1))
    g.setAttribute('aSpeed', new THREE.BufferAttribute(speed, 1))
    g.setAttribute('aRand', new THREE.BufferAttribute(rand, 3))
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uA: { value: EDGES.map(() => new THREE.Vector3()) },
        uB: { value: EDGES.map(() => new THREE.Vector3()) },
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uSize: { value: 5 },
        uPixelRatio: { value: 1 },
        uColorA: { value: new THREE.Color() },
        uColorB: { value: new THREE.Color() },
        uGlow: { value: 2.2 },
      },
      vertexShader: particleVertex,
      fragmentShader: particleFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const obj = new THREE.Points(g, mat)
    obj.frustumCulled = false
    return { g, mat, obj }
  }, [])

  // Procedural atmosphere behind the scene.
  const background = useMemo(() => {
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uAspect: { value: 1 },
        uIntensity: { value: 0.5 },
        uRays: { value: 0.25 },
        uLight: { value: new THREE.Vector2(0.55, 0.6) },
        uBg: { value: new THREE.Color() },
        uC1: { value: new THREE.Color() },
        uC2: { value: new THREE.Color() },
      },
      vertexShader: backgroundVertex,
      fragmentShader: backgroundFragment,
      depthWrite: false,
      depthTest: false,
    })
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat)
    mesh.frustumCulled = false
    mesh.renderOrder = -1
    return { mat, mesh }
  }, [])

  const shadow = useMemo(() => {
    const mat = new THREE.MeshBasicMaterial({ map: textures.shadow, transparent: true, depthWrite: false })
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(9, 3.4), mat)
    mesh.rotation.x = -Math.PI / 2
    mesh.position.y = -2.35
    return { mat, mesh }
  }, [textures])

  useEffect(() => {
    const hdr = (c: string, k: number) => new THREE.Color(c).multiplyScalar(k)
    panels.forEach(({ mat, lineMat, i }) => {
      mat.color.set(i === ACCENT ? colors.signal : i === BLUE ? colors.blue : colors.surface)
      if (i === BLUE) mat.emissive.set(colors.blue)
      if (i !== ACCENT && i !== BLUE) {
        // Glass reads well on the dark atmosphere; on a light page a white clearcoated panel reads better.
        mat.transmission = dark ? 1 : 0
        mat.roughness = dark ? 0.22 : 0.35
        mat.attenuationColor.set(colors.blue)
        mat.attenuationDistance = dark ? 2.5 : 6
      }
      lineMat.color.copy(hdr(colors.blue, dark ? 2.2 : 1.2))
    })
    bars.forEach(({ mat, p }) =>
      mat.color.copy(p === 0 ? hdr(colors.blue, dark ? 2.4 : 1) : new THREE.Color(colors.ink)),
    )
    connectors.mat.color.copy(hdr(colors.blue, dark ? 2.5 : 1.3))
    const u = particles.mat.uniforms
    u.uColorA!.value.set(colors.blue)
    u.uColorB!.value.set(colors.signal)
    u.uGlow!.value = dark ? 2.4 : 1.1
    particles.mat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending
    const b = background.mat.uniforms
    b.uBg!.value.set(colors.paper)
    b.uC1!.value.set(colors.blue)
    b.uC2!.value.set(colors.signal)
    b.uIntensity!.value = dark ? 0.42 : 0.16
    b.uRays!.value = dark ? 0.28 : 0.08
    shadow.mat.opacity = dark ? 1 : 0.55
    invalidate()
  }, [colors, dark, panels, bars, connectors, particles, background, shadow, invalidate])

  useEffect(() => onReady(invalidate), [onReady, invalidate])

  useEffect(() => {
    background.mat.uniforms.uAspect!.value = size.width / size.height
    invalidate()
  }, [size, background, invalidate])

  useEffect(
    () => () => {
      geo.dispose()
      edgeGeo.dispose()
      barGeo.dispose()
      connectors.g.dispose()
      connectors.mat.dispose()
      particles.g.dispose()
      particles.mat.dispose()
      background.mesh.geometry.dispose()
      background.mat.dispose()
      shadow.mesh.geometry.dispose()
      shadow.mat.dispose()
      Object.values(textures).forEach((t) => t.dispose())
      panels.forEach((p) => (p.mat.dispose(), p.lineMat.dispose()))
      bars.forEach((b) => b.mat.dispose())
    },
    [geo, edgeGeo, barGeo, connectors, particles, background, shadow, textures, panels, bars],
  )

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime
    const t = progress.current ?? 0
    const pos = connectors.g.attributes.position as THREE.BufferAttribute
    panels.forEach(({ mesh, lineMat, i }) => {
      const k = panelProgress(t, i)
      const a = FLOW[i]!
      const b = INTERFACE[i]!
      // A gentle float while the diagram is still a flow.
      const bob = Math.sin(time * 0.8 + i * 1.3) * 0.05 * (1 - k)
      mesh.position.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + bob, FLOW_DEPTH[i]! * (1 - k))
      mesh.scale.set(a[2] + (b[2] - a[2]) * k, a[3] + (b[3] - a[3]) * k, 1)
      mesh.rotation.y = Math.sin(time * 0.5 + i) * 0.08 * (1 - k)
      lineMat.opacity = 1 - (dark ? 0.75 : 0.4) * k
    })
    bars.forEach(({ mat, p }) => (mat.opacity = Math.max(0, panelProgress(t, p) - 0.5) * (dark ? 1.2 : 1.5)))

    // Connectors and particle paths run edge to edge with a small gap, so they never touch a node.
    const GAP = 0.08
    const u = particles.mat.uniforms
    EDGES.forEach(([a, b], j) => {
      const ma = panels[a]!.mesh
      const mb = panels[b]!.mesh
      const ax = ma.position.x + ma.scale.x / 2 + GAP
      const bx = Math.max(ax, mb.position.x - mb.scale.x / 2 - GAP)
      pos.setXYZ(j * 2, ax, ma.position.y, ma.position.z)
      pos.setXYZ(j * 2 + 1, bx, mb.position.y, mb.position.z)
      ;(u.uA!.value as THREE.Vector3[])[j]!.set(ax, ma.position.y, ma.position.z)
      ;(u.uB!.value as THREE.Vector3[])[j]!.set(bx, mb.position.y, mb.position.z)
    })
    pos.needsUpdate = true
    connectors.mat.opacity = Math.max(0, 1 - t * 1.6)
    u.uTime!.value = time
    u.uProgress!.value = t
    u.uPixelRatio!.value = state.viewport.dpr
    background.mat.uniforms.uTime!.value = time
    post.grade.uniforms.uTime!.value = time

    // Cinematic camera: a low three-quarter view of the flow that settles into a front view of the interface.
    const target = pointer.current ?? { x: 0, y: 0 }
    tilt.current.x += (target.x - tilt.current.x) * 0.06
    tilt.current.y += (target.y - tilt.current.y) * 0.06
    const s = smoothstep(t)
    const cam = camera as THREE.PerspectiveCamera
    const dist = size.width / size.height < 1.1 ? 15.5 : 12.5
    cam.position.set(
      -3.2 * (1 - s) + Math.sin(time * 0.13) * 0.3 + tilt.current.x * 1.2,
      1.6 * (1 - s) + 0.2 + Math.cos(time * 0.11) * 0.2 - tilt.current.y * 0.8,
      dist * (0.9 + 0.1 * s),
    )
    cam.lookAt(0, 0.15 * (1 - s), 0)
    if (group.current) group.current.rotation.y = -0.12 * (1 - s)
    if (key.current) key.current.position.set(2 + target.x * 7, 5 - target.y * 5, 7)

    // Adaptive quality: if frames are slow, lower the resolution step by step, then turn bloom off.
    const p = perf.current
    p.frames++
    p.time += delta
    if (p.frames >= 45) {
      const avg = p.time / p.frames
      if (avg > 1 / 40 && p.step < DPR_STEPS.length - 1) setDpr(DPR_STEPS[++p.step]!)
      else if (avg > 1 / 40) post.bloom.enabled = false
      p.frames = 0
      p.time = 0
    }
    post.composer.render(delta)
  }, 1)

  return (
    <>
      <primitive object={background.mesh} />
      <ambientLight intensity={dark ? 0.15 : 0.5} />
      <spotLight ref={key} intensity={dark ? 38 : 30} angle={0.6} penumbra={1} distance={30} decay={2} />
      <pointLight position={[-5, -2, 3]} intensity={dark ? 18 : 8} color={colors.signal} />
      <group ref={group}>
        {panels.map((p) => (
          <primitive key={p.i} object={p.mesh} />
        ))}
        <primitive object={connectors.obj} />
        <primitive object={particles.obj} />
        <primitive object={shadow.mesh} />
      </group>
    </>
  )
}

export default function HeroScene({ active, ...rest }: Props) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={DPR_STEPS[0]}
      gl={{ antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false }}
      camera={{ fov: 32, position: [0, 0, 12.5], near: 0.1, far: 100 }}
      aria-hidden
    >
      <Scene {...rest} />
    </Canvas>
  )
}
