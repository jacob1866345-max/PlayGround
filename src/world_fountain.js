import * as THREE from 'three'
import { texPlazaChecker, texGlowDisc, texRadial } from './textures.js'
import { std, glowMat, addMesh, makeGlowSprite, makeSuitGeometry, glowTexture } from './models.js'
import { repeatTex, addCircle, enableShadows, rand } from './world_common.js'

const geyserVert = /* glsl */`
  uniform float uTime;
  varying vec2 vUv;
  varying float vH;
  void main() {
    vUv = uv;
    vH = clamp((position.y + 12.0) / 24.0, 0.0, 1.0);
    vec3 p = position;
    float sway = 0.1 + vH * 0.95;
    p.x += sin(uTime * 1.9 + vH * 8.5) * sway + sin(uTime * 3.2 + vH * 21.0) * sway * 0.32;
    p.z += cos(uTime * 1.6 + vH * 7.5) * sway + cos(uTime * 2.7 + vH * 18.0) * sway * 0.3;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`
const geyserFrag = /* glsl */`
  uniform float uTime;
  uniform float uEnergy;
  uniform float uFade;
  uniform vec3 uA;
  uniform vec3 uB;
  uniform vec3 uC;
  varying vec2 vUv;
  varying float vH;
  void main() {
    float seam = abs(sin(vUv.x * 3.14159265 * 16.0));
    float wave = sin(vUv.x * 6.2831853 * 20.0 + vH * 30.0 - uTime * 3.1 + sin(vH * 11.0 - uTime * 1.5) * 2.6);
    float streak = smoothstep(-0.25, 0.78, wave) * (0.35 + 0.65 * seam);
    float fade = pow(1.0 - vH, 1.32) * smoothstep(0.0, 0.025, vH);
    float alpha = (0.2 + 0.8 * streak) * fade;
    vec3 col = mix(uA, uB, smoothstep(0.0, 0.58, vH));
    col = mix(col, uC, pow(streak, 2.0) * (1.0 - vH * 0.55));
    col += vec3(1.0, 0.82, 0.55) * uEnergy * 0.22;
    gl_FragColor = vec4(col, alpha * 0.94 * uFade);
  }
`
const waterVert = /* glsl */`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const waterFrag = /* glsl */`
  uniform float uTime;
  uniform float uEnergy;
  uniform vec3 uDeep;
  uniform vec3 uMid;
  uniform vec3 uBright;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    float ang = atan(p.y, p.x);
    float ripples = sin(r * 35.0 - uTime * 3.0) * 0.5 + 0.5;
    float swirl = sin(ang * 8.0 + r * 9.0 - uTime * 1.3 + sin(r * 7.0 + uTime * 0.6) * 2.0) * 0.5 + 0.5;
    float star = pow(ripples * swirl, 2.3);
    vec3 col = mix(uDeep, uMid, smoothstep(0.0, 0.92, r));
    col = mix(col, uBright, star * 0.8);
    // bright rim near the basin wall
    col += vec3(0.55, 0.95, 1.0) * smoothstep(0.84, 0.98, r) * 0.22;
    col += vec3(1.0, 0.8, 0.55) * uEnergy * (0.16 + star * 0.3);
    gl_FragColor = vec4(col, 1.0);
  }
`

export function buildFountain(scene, world) {
  const group = new THREE.Group()
  group.position.set(0, 0, -35)
  scene.add(group)

  const stone = std('#2e1f76', { roughness: 0.62, metalness: 0.18 })
  const stoneLight = std('#4936a6', { roughness: 0.55, metalness: 0.2 })
  const rimMat = std('#7e6fe6', { roughness: 0.32, metalness: 0.28, emissive: '#5b3cff', emissiveIntensity: 0.38 })
  const trim = std('#ffd36e', { roughness: 0.3, metalness: 0.55, emissive: '#ffb13d', emissiveIntensity: 0.3 })
  const darkBlue = std('#141b50', { roughness: 0.4, metalness: 0.2, side: THREE.DoubleSide })

  // courtyard floor
  const floorMat = new THREE.MeshStandardMaterial({ map: repeatTex(texPlazaChecker(), 3.4, 3.4), roughness: 0.72, metalness: 0.08, color: '#c9b7ff' })
  const floor = new THREE.Mesh(new THREE.CircleGeometry(15.6, 56), floorMat)
  floor.rotation.x = -Math.PI / 2
  floor.position.set(0, 0.028, -35)
  floor.receiveShadow = true
  scene.add(floor)
  const floorRing = addMesh(scene, new THREE.TorusGeometry(15.45, 0.12, 8, 72), glowMat('#ff7bcf', 1.1), 0, 0.05, -35, Math.PI / 2)
  floorRing.material.emissiveIntensity = 0.9

  // teal glow soaked into the plaza around the basin
  const glowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(19, 48),
    new THREE.MeshBasicMaterial({ map: texGlowDisc('#42e9ff'), transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false })
  )
  glowDisc.rotation.x = -Math.PI / 2
  glowDisc.position.set(0, 0.045, -2)
  group.add(glowDisc)

  // stepped platform + basin
  addMesh(group, new THREE.CylinderGeometry(9.95, 10.55, 0.34, 48), stone, 0, 0.17, 0)
  addMesh(group, new THREE.TorusGeometry(9.55, 0.12, 8, 64), glowMat('#63f1ff', 1.3), 0, 0.35, 0, Math.PI / 2)
  addMesh(group, new THREE.CylinderGeometry(8.55, 8.95, 1.15, 56, 1, true), std('#3b2890', { roughness: 0.55, metalness: 0.2, side: THREE.DoubleSide }), 0, 0.9, 0)
  addMesh(group, new THREE.CylinderGeometry(8.2, 8.45, 1.05, 56, 1, true), darkBlue, 0, 0.9, 0)
  addMesh(group, new THREE.TorusGeometry(8.76, 0.1, 8, 64), trim, 0, 1.08, 0, Math.PI / 2)
  addMesh(group, new THREE.TorusGeometry(8.62, 0.33, 10, 72), rimMat, 0, 1.48, 0, Math.PI / 2)
  addMesh(group, new THREE.TorusGeometry(8.32, 0.055, 6, 72), glowMat('#9af8ff', 1.7), 0, 1.82, 0, Math.PI / 2)
  addMesh(group, new THREE.TorusGeometry(8.95, 0.08, 6, 72), glowMat('#ff7bd0', 1.2), 0, 0.38, 0, Math.PI / 2)

  // suit medallions ringing the basin wall
  const suits = ['spade', 'heart', 'diamond', 'club']
  const medalCols = ['#64f1ff', '#ff77c8', '#ffd868', '#b999ff']
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + Math.PI / 12
    const r = 8.83
    const suit = suits[i % 4]
    const m = addMesh(group, makeSuitGeometry(suit, 0.36, 0.13), glowMat(medalCols[i % 4], 1.25), Math.sin(a) * r, 1.16, Math.cos(a) * r, 0, a, 0)
    m.castShadow = false
  }

  // water surface
  const waterUniforms = {
    uTime: { value: 0 }, uEnergy: { value: 0 },
    uDeep: { value: new THREE.Color('#0a2a72') }, uMid: { value: new THREE.Color('#1a65c8') }, uBright: { value: new THREE.Color('#a6faff') },
  }
  const waterMat = new THREE.ShaderMaterial({ uniforms: waterUniforms, vertexShader: waterVert, fragmentShader: waterFrag, toneMapped: false })
  const water = new THREE.Mesh(new THREE.CircleGeometry(8.28, 64), waterMat)
  water.rotation.x = -Math.PI / 2
  water.position.y = 1.28
  group.add(water)
  // a second, gently counter-rotating swirl layer for depth
  const swirlMat = new THREE.MeshBasicMaterial({ map: texGlowDisc('#7ff6ff'), transparent: true, opacity: 0.38, blending: THREE.AdditiveBlending, depthWrite: false })
  const swirl = new THREE.Mesh(new THREE.CircleGeometry(4.2, 40), swirlMat)
  swirl.rotation.x = -Math.PI / 2
  swirl.position.y = 1.31
  group.add(swirl)
  world.fountainWaterSwirl = swirl

  // geyser
  const geyserUniforms = {
    uTime: { value: 0 }, uEnergy: { value: 0 }, uFade: { value: 1 },
    uA: { value: new THREE.Color('#47ecff') }, uB: { value: new THREE.Color('#5f63ff') }, uC: { value: new THREE.Color('#fff0ff') },
  }
  const geyserMat = new THREE.ShaderMaterial({
    uniforms: geyserUniforms, vertexShader: geyserVert, fragmentShader: geyserFrag,
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false,
  })
  const geyser = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 1.05, 24, 36, 24, true), geyserMat)
  geyser.position.y = 1.35 + 12
  geyser.renderOrder = 3
  group.add(geyser)

  // bright inner core
  const coreMat = new THREE.MeshBasicMaterial({ color: '#e5fdff', transparent: true, opacity: 0.62, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.42, 19, 18, 1, true), coreMat)
  core.position.y = 1.4 + 9.5
  core.renderOrder = 2
  group.add(core)

  // base splash rings
  const splash1 = addMesh(group, new THREE.TorusGeometry(1.55, 0.2, 8, 40), glowMat('#a6faff', 1.8), 0, 1.44, 0, Math.PI / 2)
  const splash2 = addMesh(group, new THREE.TorusGeometry(2.55, 0.11, 8, 40), glowMat('#ff84d6', 1.5), 0, 1.46, 0, Math.PI / 2)
  const baseGlow = makeGlowSprite('#5cecff', 17, 0.6); baseGlow.position.y = 2.2; group.add(baseGlow)
  const midGlow = makeGlowSprite('#7a8cff', 12, 0.3); midGlow.position.y = 10; group.add(midGlow)
  const topGlow = makeGlowSprite('#aef7ff', 16, 0.42); topGlow.position.y = 24.5; group.add(topGlow)

  // orbiting energy rings
  const orbits = []
  const orbitDefs = [
    { r: 2.7, y: 6.2, tube: 0.07, col: '#68f2ff', rx: 0.2, rz: 0.12, speed: 0.5 },
    { r: 3.5, y: 11.4, tube: 0.06, col: '#ff84d8', rx: -0.25, rz: 0.2, speed: -0.36 },
    { r: 2.3, y: 16.6, tube: 0.055, col: '#ffe37d', rx: 0.3, rz: -0.22, speed: 0.62 },
    { r: 4.3, y: 21.0, tube: 0.05, col: '#8fefff', rx: 0.1, rz: 0.3, speed: -0.28 },
  ]
  for (const d of orbitDefs) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(d.r, d.tube, 6, 48), glowMat(d.col, 1.8))
    ring.position.y = d.y
    ring.rotation.set(Math.PI / 2 + d.rx, 0, d.rz)
    group.add(ring)
    orbits.push({ mesh: ring, ...d, phase: Math.random() * 6 })
  }

  // rising light particles
  const COUNT = 190
  const pos = new Float32Array(COUNT * 3)
  const pdata = []
  for (let i = 0; i < COUNT; i++) {
    pdata.push({
      a: rand(0, Math.PI * 2), r: rand(0.2, 2.5), speed: rand(0.045, 0.11), off: Math.random(),
      wob: rand(0.1, 0.5), wobS: rand(0.8, 2.2), size: rand(0.6, 1.4),
    })
  }
  const pgeo = new THREE.BufferGeometry()
  pgeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  const pmat = new THREE.PointsMaterial({
    map: glowTexture(), color: '#c8fbff', size: 0.52, transparent: true, opacity: 0.95,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true, fog: false, toneMapped: false,
  })
  const points = new THREE.Points(pgeo, pmat)
  points.frustumCulled = false
  points.position.y = 1.4
  group.add(points)

  // a few little basin lights (purely visual, tiny spheres)
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2
    addMesh(group, new THREE.SphereGeometry(0.14, 8, 6), glowMat(i % 2 ? '#ff8ddb' : '#8ff6ff', 2.2), Math.cos(a) * 7.9, 1.44, Math.sin(a) * 7.9)
  }

  enableShadows(group, false, false)
  floor.receiveShadow = true
  world.colliders.push({ type: 'circle', x: 0, z: -35, r: 10.62 })
  world.fountain = {
    group, waterUniforms, geyserUniforms, geyserMat, geyser, waterMat, orbits, points, pdata, pgeo,
    baseGlow, midGlow, topGlow, core, coreMat, splash1, splash2, swirl,
    energy: 0, target: 0,
  }
  return group
}
