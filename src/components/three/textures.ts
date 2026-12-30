import * as THREE from 'three'

/** Small procedural textures drawn on a canvas at start-up, so the scene downloads no image files. */

function canvas(size: number) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  return [c, c.getContext('2d')!] as const
}

/** Metallic flakes for the accent panel: random tilted normals under a smooth clearcoat. */
export function flakeNormalMap(size = 256) {
  const [c, g] = canvas(size)
  const img = g.createImageData(size, size)
  for (let i = 0; i < size * size; i++) {
    const flake = Math.random() < 0.35
    const nx = flake ? (Math.random() - 0.5) * 1.4 : 0
    const ny = flake ? (Math.random() - 0.5) * 1.4 : 0
    const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny))
    img.data[i * 4] = (nx * 0.5 + 0.5) * 255
    img.data[i * 4 + 1] = (ny * 0.5 + 0.5) * 255
    img.data[i * 4 + 2] = (nz * 0.5 + 0.5) * 255
    img.data[i * 4 + 3] = 255
  }
  g.putImageData(img, 0, 0)
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(3, 3)
  t.colorSpace = THREE.NoColorSpace
  return t
}

/** Frosted-glass roughness: soft value noise, so reflections break up a little across each panel. */
export function frostRoughnessMap(size = 128) {
  const [c, g] = canvas(size)
  const cells = 8
  const step = size / cells
  for (let y = 0; y < cells; y++)
    for (let x = 0; x < cells; x++) {
      const v = 70 + Math.random() * 90
      g.fillStyle = `rgb(${v},${v},${v})`
      g.fillRect(x * step, y * step, step, step)
    }
  g.filter = 'blur(6px)'
  g.drawImage(c, 0, 0)
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.colorSpace = THREE.NoColorSpace
  return t
}

/** Soft contact shadow under the panels (a baked radial gradient instead of real-time shadow maps). */
export function contactShadowTexture(size = 256) {
  const [c, g] = canvas(size)
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grad.addColorStop(0, 'rgba(0,0,0,0.55)')
  grad.addColorStop(0.45, 'rgba(0,0,0,0.22)')
  grad.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, size, size)
  return new THREE.CanvasTexture(c)
}
