/**
 * GLSL for the hero scene. Written by hand so no extra library is needed.
 * - background: procedural atmosphere (fbm noise) with soft light shafts
 * - particles: GPU particles that travel along the flow connectors, then drift as a cloud
 * - grade: final pass with chromatic aberration, split-tone colour grade, vignette and film grain
 */

const noise = /* glsl */ `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = p * 2.03 + 17.0;
      a *= 0.5;
    }
    return v;
  }
`

export const backgroundVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    // A full-screen quad drawn behind everything, independent of the camera.
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`

export const backgroundFragment = /* glsl */ `
  uniform float uTime;
  uniform float uAspect;
  uniform float uIntensity;
  uniform float uRays;
  uniform vec2 uLight;
  uniform vec3 uBg;
  uniform vec3 uC1;
  uniform vec3 uC2;
  varying vec2 vUv;
  ${noise}
  void main() {
    vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
    float t = uTime * 0.035;
    float n1 = fbm(p * 1.5 + vec2(t, -t * 0.6));
    float n2 = fbm(p * 2.3 - vec2(t * 0.7, t) + n1 * 1.4);
    vec3 col = uBg;
    col = mix(col, uC1, smoothstep(0.42, 0.95, n2) * uIntensity);
    col = mix(col, uC2, smoothstep(0.6, 1.05, fbm(p * 1.1 + n2 + 3.0)) * uIntensity * 0.5);
    // Light shafts: angular noise around a light point, fading with distance.
    vec2 d = p - uLight;
    float ang = atan(d.y, d.x);
    float rays = fbm(vec2(ang * 5.0, t * 3.0));
    col += uC1 * pow(rays, 3.0) * smoothstep(1.5, 0.0, length(d)) * uRays;
    gl_FragColor = vec4(col, 1.0);
  }
`

export const particleVertex = /* glsl */ `
  uniform vec3 uA[8];
  uniform vec3 uB[8];
  uniform float uTime;
  uniform float uProgress;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute float aEdge;
  attribute float aPhase;
  attribute float aSpeed;
  attribute vec3 aRand;
  varying float vAlpha;
  varying float vMix;
  void main() {
    float t = fract(aPhase + uTime * aSpeed);
    int e = int(aEdge);
    // Along a connector while the diagram is a flow ...
    vec3 onEdge = mix(uA[e], uB[e], t) + aRand * 0.04;
    // ... and a slow cloud around the interface once it has assembled.
    vec3 cloud = aRand * vec3(3.6, 2.3, 1.6);
    cloud += vec3(sin(uTime * 0.21 + aRand.y * 9.0), cos(uTime * 0.17 + aRand.x * 7.0), 0.0) * 0.12;
    float k = smoothstep(0.1, 0.8, uProgress);
    vec3 p = mix(onEdge, cloud, k);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (0.6 + abs(aRand.z)) * (9.0 / -mv.z);
    float travel = sin(t * 3.14159);
    float twinkle = 0.25 + 0.35 * (0.5 + 0.5 * sin(uTime * 1.3 + aRand.y * 20.0));
    vAlpha = mix(travel, twinkle, k);
    vMix = 0.5 + 0.5 * aRand.x;
  }
`

export const particleFragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uGlow;
  varying float vAlpha;
  varying float vMix;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    a *= a;
    gl_FragColor = vec4(mix(uColorA, uColorB, step(0.82, vMix)) * uGlow, a * vAlpha);
  }
`

export const gradeVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const gradeFragment = /* glsl */ `
  uniform sampler2D tDiffuse;
  uniform float uTime;
  uniform float uGrain;
  uniform float uVignette;
  uniform float uAberration;
  uniform float uGrade;
  uniform vec3 uShadow;
  uniform vec3 uHighlight;
  uniform vec2 uResolution;
  varying vec2 vUv;
  void main() {
    vec2 c = vUv - 0.5;
    float r2 = dot(c, c);
    vec2 off = c * uAberration * r2;
    vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
    float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(col, col * mix(uShadow, uHighlight, smoothstep(0.0, 1.0, l)), uGrade);
    col *= 1.0 - uVignette * smoothstep(0.08, 0.5, r2);
    float g = fract(sin(dot(floor(vUv * uResolution) + fract(uTime) * 61.0, vec2(12.9898, 78.233))) * 43758.5453);
    col += (g - 0.5) * uGrain;
    gl_FragColor = vec4(col, 1.0);
  }
`
