import * as THREE from 'three'
import { texCloudBlob, texRadial } from './textures.js'
import { std, glowMat, makeGlowSprite, makeStarGeometry } from './models.js'
import { rand, enableShadows, makeCrystal, addFloater } from './world_common.js'

const skyVert = /* glsl */`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const skyFrag = /* glsl */`
  uniform float uTime;
  uniform float uMood;
  uniform vec3 uZenith;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uLow;
  varying vec3 vDir;
  float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  void main() {
    vec3 dir = normalize(vDir);
    float h = dir.y;
    vec3 col = mix(uLow, uHorizon, smoothstep(-0.14, 0.015, h));
    col = mix(col, uMid, smoothstep(0.0, 0.28, h));
    col = mix(col, uZenith, smoothstep(0.2, 0.82, h));
    // glowing horizon band
    float band = exp(-abs(h - 0.02) * 12.0);
    col += vec3(1.0, 0.32, 0.62) * band * 0.55;
    col += vec3(0.25, 0.5, 1.0) * exp(-abs(h - 0.12) * 8.0) * 0.18;
    // aurora ribbons
    float ribbon = sin(dir.x * 6.0 + sin(dir.z * 3.0 + uTime * 0.12) * 1.8 + uTime * 0.04);
    float bandV = smoothstep(0.08, 0.34, h) * smoothstep(0.78, 0.3, h);
    float aur = smoothstep(0.62, 1.0, ribbon) * bandV;
    col += vec3(0.18, 0.94, 0.82) * aur * 0.28 * (0.65 + 0.35 * sin(uTime * 0.4 + dir.z * 4.0));
    col += vec3(0.95, 0.35, 0.9) * smoothstep(0.72, 1.0, sin(dir.z * 5.0 - dir.x * 2.2 + uTime * 0.07)) * bandV * 0.12;
    // procedural stars
    vec3 sd = dir * 135.0;
    vec3 cell = floor(sd);
    vec3 f = fract(sd) - 0.5;
    float rnd = hash(cell);
    float star = smoothstep(0.24, 0.0, length(f)) * step(0.984, rnd);
    float twinkle = 0.55 + 0.45 * sin(uTime * 2.2 + rnd * 80.0);
    float starMask = smoothstep(0.02, 0.22, h);
    col += vec3(0.86, 0.92, 1.0) * star * twinkle * starMask * 1.7;
    // charged golden mood
    col = mix(col, vec3(1.0, 0.72, 0.34), uMood * band * 0.55);
    col += vec3(1.0, 0.35, 0.55) * uMood * bandV * 0.14;
    gl_FragColor = vec4(col, 1.0);
  }
`

export function setupSky(scene, world) {
  const uniforms = {
    uTime: { value: 0 },
    uMood: { value: 0 },
    uZenith: { value: new THREE.Color('#07031f') },
    uMid: { value: new THREE.Color('#3a1a92') },
    uHorizon: { value: new THREE.Color('#e957a6') },
    uLow: { value: new THREE.Color('#150b3b') },
  }
  const mat = new THREE.ShaderMaterial({
    uniforms, vertexShader: skyVert, fragmentShader: skyFrag,
    side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
  })
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(320, 40, 24), mat)
  mesh.frustumCulled = false
  mesh.renderOrder = -10
  scene.add(mesh)
  world.sky = mesh
  world.skyUniforms = uniforms

  // Big warm moon, small cyan moon, and a ringed distant planet.
  const mkBody = (geo, color, pos, opacity = 1) => {
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, fog: false, transparent: opacity < 1, opacity }))
    m.position.set(...pos)
    scene.add(m)
    return m
  }
  const moon = mkBody(new THREE.IcosahedronGeometry(13, 4), '#ffe3f6', [-66, 67, -185])
  moon.rotation.z = 0.3
  const moonGlow = makeGlowSprite('#ff8fd4', 74, 0.55)
  moonGlow.position.copy(moon.position)
  scene.add(moonGlow)
  // soft crescent shadow + craters
  const craterMat = new THREE.MeshBasicMaterial({ color: '#e8b9e2', fog: false, transparent: true, opacity: 0.55 })
  for (const [cx, cy, r] of [[-4, 3, 2.8], [4, -2, 2.1], [-1, -5, 1.6], [5, 5, 1.2]]) {
    const c = new THREE.Mesh(new THREE.CircleGeometry(r, 16), craterMat)
    c.position.set(moon.position.x + cx, moon.position.y + cy, moon.position.z + 12.4)
    scene.add(c)
  }
  const moon2 = mkBody(new THREE.IcosahedronGeometry(5.5, 3), '#9af3ff', [87, 78, -195])
  const moon2Glow = makeGlowSprite('#6fe8ff', 34, 0.5)
  moon2Glow.position.copy(moon2.position)
  scene.add(moon2)
  const planet = new THREE.Group()
  planet.position.set(48, 82, -238)
  const pSphere = new THREE.Mesh(new THREE.IcosahedronGeometry(17, 3), new THREE.MeshBasicMaterial({ color: '#d47bd8', fog: false }))
  planet.add(pSphere)
  const ringMat = new THREE.MeshBasicMaterial({ color: '#ffc67c', fog: false, transparent: true, opacity: 0.8, side: THREE.DoubleSide })
  const ring1 = new THREE.Mesh(new THREE.RingGeometry(23, 29, 56), ringMat)
  ring1.rotation.set(1.25, 0.1, 0.42)
  const ring2 = new THREE.Mesh(new THREE.RingGeometry(31, 32.4, 56), ringMat)
  ring2.rotation.set(1.25, 0.1, 0.42)
  planet.add(ring1, ring2)
  const pGlow = makeGlowSprite('#e98bff', 78, 0.3); planet.add(pGlow)
  scene.add(planet)
  world.planet = planet

  // A scatter of big, bright shader-stars on top of the dome.
  const starGeo = new THREE.BufferGeometry()
  const starPos = []
  for (let i = 0; i < 170; i++) {
    const theta = rand(0, Math.PI * 2)
    const y = rand(0.08, 0.98)
    const rr = Math.sqrt(1 - y * y)
    starPos.push(Math.cos(theta) * rr * 290, y * 290, Math.sin(theta) * rr * 290)
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3))
  const starMat = new THREE.PointsMaterial({ map: texRadial('rgba(255,255,255,1)', 'rgba(255,220,255,0.7)', 'rgba(180,140,255,0)'), color: '#fff2ff', size: 3.2, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, sizeAttenuation: true })
  const starPoints = new THREE.Points(starGeo, starMat)
  starPoints.frustumCulled = false
  scene.add(starPoints)
  world.starPoints = starPoints

  // Drifting translucent clouds near the horizon.
  const cloudTex = texCloudBlob()
  world.clouds = []
  const cloudDefs = [
    [-60, 34, -110, 46, 23, '#b89aff'], [55, 30, -125, 52, 26, '#ff9ad0'],
    [-20, 42, -170, 64, 32, '#8a76ff'], [95, 48, -150, 58, 29, '#7bd8ff'],
    [-105, 52, -160, 62, 31, '#ff9ad0'], [8, 24, -118, 42, 21, '#6e5be0'],
  ]
  for (const [x, y, z, sx, sy, col] of cloudDefs) {
    const sm = new THREE.SpriteMaterial({ map: cloudTex, color: col, transparent: true, opacity: 0.34, depthWrite: false, fog: false })
    const s = new THREE.Sprite(sm); s.position.set(x, y, z); s.scale.set(sx, sy, 1)
    scene.add(s)
    world.clouds.push({ sprite: s, baseX: x, speed: rand(0.015, 0.04), phase: rand(0, 6) })
  }

  buildFloatingIslands(scene, world)
  return mesh
}

function buildFloatingIslands(scene, world) {
  const rock = std('#2c1c68', { roughness: 0.85 })
  const rock2 = std('#3c2990', { roughness: 0.8 })
  const topMat = std('#2c6e8f', { roughness: 0.8 })
  const pinkRoof = std('#d23b98', { roughness: 0.5, emissive: '#7a125c', emissiveIntensity: 0.4 })
  const cyanCrystal = glowMat('#54ecff', 1.2)
  const pinkCrystal = glowMat('#ff69c4', 1.2)

  // Left: crystal island
  const a = new THREE.Group()
  a.position.set(-64, 34, -104)
  a.rotation.z = 0.06
  const colA = new THREE.Mesh(new THREE.CylinderGeometry(12, 1.4, 24, 9, 3), rock)
  colA.position.y = -6
  const topA = new THREE.Mesh(new THREE.CylinderGeometry(12.4, 11.6, 2, 9), topMat)
  topA.position.y = 6.4
  a.add(colA, topA)
  for (let i = 0; i < 7; i++) {
    const cr = makeCrystal(i % 2 ? pinkCrystal : cyanCrystal, rand(-7, 7), 10 + rand(0, 2), rand(-4, 4), rand(0.7, 1.4), rand(2.4, 5.2), rand(-0.25, 0.25), rand(-0.3, 0.3))
    a.add(cr)
  }
  // glowing waterfall ribbon down the side
  const fall = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 16), new THREE.MeshBasicMaterial({ color: '#73f1ff', transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }))
  fall.position.set(2, -2, 9.2); fall.rotation.x = -0.25
  a.add(fall)
  const glowA = makeGlowSprite('#71e9ff', 34, 0.25); glowA.position.y = 7; a.add(glowA)
  scene.add(a)
  a.userData.float = true
  world.floaters.push({ obj: a, baseY: 34, amp: 1.4, speed: 0.35, phase: 0.5, spin: 0.006, spinAxis: 'y', baseRot: 0, isIsland: true })

  // Right: tiny sky castle island
  const b = new THREE.Group()
  b.position.set(64, 42, -116)
  b.rotation.z = -0.05
  const colB = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 1.2, 22, 9, 3), rock2)
  colB.position.y = -6
  const topB = new THREE.Mesh(new THREE.CylinderGeometry(10.8, 10, 1.8, 9), topMat)
  topB.position.y = 5.6
  b.add(colB, topB)
  for (const [x, z, r, h] of [[-3, 1, 2.3, 10], [3, -2, 1.8, 7.5], [4.8, 3, 1.5, 6]]) {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.15, h, 10), rock2)
    t.position.set(x, 6.5 + h / 2, z); b.add(t)
    const c = new THREE.Mesh(new THREE.ConeGeometry(r * 1.5, r * 2.6, 10), pinkRoof)
    c.position.set(x, 6.5 + h + r * 1.2, z); b.add(c)
    const w = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.5), new THREE.MeshBasicMaterial({ color: '#ffe68f', fog: false }))
    w.position.set(x, 6.5 + h * 0.62, z + r + 0.03); b.add(w)
  }
  const glowB = makeGlowSprite('#ff9bd8', 28, 0.22); glowB.position.y = 8; b.add(glowB)
  scene.add(b)
  world.floaters.push({ obj: b, baseY: 42, amp: 1.6, speed: 0.3, phase: 2.1, spin: -0.004, spinAxis: 'y', baseRot: 0, isIsland: true })
}

export function setupLights(scene, world) {
  const hemi = new THREE.HemisphereLight('#b4ccff', '#3b1c64', 1.15)
  scene.add(hemi)
  world.hemiLight = hemi

  const key = new THREE.DirectionalLight('#ffe6fb', 2.35)
  key.position.set(-26, 48, 24)
  key.target.position.set(0, 0, -8)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  key.shadow.camera.left = -48
  key.shadow.camera.right = 48
  key.shadow.camera.top = 50
  key.shadow.camera.bottom = -48
  key.shadow.camera.near = 1
  key.shadow.camera.far = 150
  key.shadow.bias = -0.0005
  key.shadow.normalBias = 0.04
  scene.add(key, key.target)
  world.keyLight = key

  const rim = new THREE.DirectionalLight('#62dfff', 0.85)
  rim.position.set(30, 26, -38)
  scene.add(rim)
  world.rimLight = rim

  const addPoint = (color, intensity, distance, x, y, z, decay = 2) => {
    const l = new THREE.PointLight(color, intensity, distance, decay)
    l.position.set(x, y, z)
    scene.add(l)
    return l
  }
  world.fountainLight = addPoint('#57eeff', 520, 46, 0, 8, -34, 1.7)
  world.plazaLight = addPoint('#ff6ac9', 180, 26, 0, 7, 0, 2)
  world.groveLight = addPoint('#79ffd2', 170, 26, -29, 6, 1, 2)
  world.carnivalLight = addPoint('#ffd36a', 210, 28, 29, 7, 2, 2)
  world.arcadeLight = addPoint('#ff5fd2', 240, 30, 0, 7, 34, 2)
  world.castleLight = addPoint('#b885ff', 260, 36, 0, 16, -50, 2)
}
