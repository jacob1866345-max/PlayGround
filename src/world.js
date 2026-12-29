import * as THREE from 'three'
import { texGroundChecker, texPlazaChecker, texPathChecker, texEmblem, texGlowDisc, texRadial } from './textures.js'
import { std, glowMat, addMesh, makeGlowSprite, makeStarGeometry, makeSuitGeometry, glowTexture } from './models.js'
import { TAU, rand, repeatTex, addCircle, enableShadows } from './world_common.js'
import { setupSky, setupLights } from './world_sky.js'
import { buildFountain } from './world_fountain.js'
import { buildCastle } from './world_castle.js'
import { buildGrove } from './world_grove.js'
import { buildCarnival } from './world_carnival.js'
import { buildArcade } from './world_arcade.js'

const C = (h) => new THREE.Color(h)
const COL = {
  geyserA0: C('#47ecff'), geyserB0: C('#5f63ff'), geyserC0: C('#fff0ff'),
  geyserA1: C('#ffe36a'), geyserB1: C('#ff6cbc'), geyserC1: C('#fff8e0'),
  waterDeep0: C('#0a2a72'), waterMid0: C('#1a65c8'), waterBright0: C('#a6faff'),
  waterDeep1: C('#7a3218'), waterMid1: C('#ff8f3a'), waterBright1: C('#fff6b8'),
  lighting0: C('#57eeff'), lighting1: C('#ffc95a'),
  key0: C('#ffe6fb'), key1: C('#fff0d4'),
}

export function createWorld(scene) {
  scene.fog = new THREE.Fog(0x24125e, 52, 175)
  const world = {
    colliders: [],
    floaters: [],
    bannerSway: [],
    bounds: { minX: -50, maxX: 50, minZ: -54.5, maxZ: 47.5 },
    energy: 0,
    targetEnergy: 0,
    scene,
  }

  setupSky(scene, world)
  setupLights(scene, world)
  buildGround(scene, world)
  buildPlaza(scene, world)
  buildFountain(scene, world)
  buildCastle(scene, world)
  buildGrove(scene, world)
  buildCarnival(scene, world)
  buildArcade(scene, world)
  buildMotes(scene, world)
  buildHorizonSpires(scene, world)

  world.groundHeightAt = (x, z) => {
    if (x * x + z * z < 9.05 * 9.05) return 0.37
    if (Math.abs(x) < 7.45 && z < -50.15 && z > -56.0) {
      const i = Math.min(4, Math.max(0, Math.floor((-z - 50.15) / 1.1)))
      return 0.22 * (i + 1)
    }
    return 0
  }

  world.resolveCollisions = (pos, radius) => {
    for (let iter = 0; iter < 2; iter++) {
      for (const c of world.colliders) {
        if (c.type === 'circle') {
          const dx = pos.x - c.x, dz = pos.z - c.z
          const min = c.r + radius
          const d2 = dx * dx + dz * dz
          if (d2 < min * min) {
            const d = Math.sqrt(d2)
            if (d < 0.0001) { pos.z = c.z + min }
            else { pos.x = c.x + (dx / d) * min; pos.z = c.z + (dz / d) * min }
          }
        } else {
          const cx = Math.max(c.minX, Math.min(pos.x, c.maxX))
          const cz = Math.max(c.minZ, Math.min(pos.z, c.maxZ))
          let dx = pos.x - cx, dz = pos.z - cz
          const d2 = dx * dx + dz * dz
          if (d2 < radius * radius) {
            if (d2 > 0.000001) {
              const d = Math.sqrt(d2)
              pos.x = cx + (dx / d) * radius
              pos.z = cz + (dz / d) * radius
            } else {
              const dl = pos.x - c.minX, dr = c.maxX - pos.x, dn = pos.z - c.minZ, df = c.maxZ - pos.z
              const m = Math.min(dl, dr, dn, df)
              if (m === dl) pos.x = c.minX - radius
              else if (m === dr) pos.x = c.maxX + radius
              else if (m === dn) pos.z = c.minZ - radius
              else pos.z = c.maxZ + radius
            }
          }
        }
      }
    }
    const b = world.bounds
    pos.x = Math.max(b.minX, Math.min(b.maxX, pos.x))
    pos.z = Math.max(b.minZ, Math.min(b.maxZ, pos.z))
  }

  world.setFountainOvercharged = (on) => { world.targetEnergy = on ? 1 : 0 }

  const tmpA = new THREE.Color(), tmpB = new THREE.Color()
  const camPos = new THREE.Vector3()
  world.update = (dt, t, state = {}) => {
    const cam = state.camera
    const f = world.fountain
    // sky follows camera horizontally
    if (cam) {
      cam.getWorldPosition(camPos)
      world.sky.position.x = camPos.x; world.sky.position.z = camPos.z
      world.starPoints.position.x = camPos.x; world.starPoints.position.z = camPos.z
      world.starPoints.rotation.y = t * 0.004
    }
    world.skyUniforms.uTime.value = t
    world.planet.rotation.y += dt * 0.012

    // sun / moon mood
    world.energy += (world.targetEnergy - world.energy) * Math.min(1, dt * 1.15)
    const e = world.energy
    world.skyUniforms.uMood.value = e
    world.hemiLight.intensity = 1.15 - e * 0.05
    world.keyLight.color.copy(COL.key0).lerp(COL.key1, e)
    world.rimLight.color.copy(COL.lighting0).lerp(COL.lighting1, e)

    // fountain
    if (f) {
      // Fade the tall glow column when the orbit camera gets close so it never fills the view.
      const fhx = camPos.x, fhz = camPos.z + 35
      let fFade = Math.min(1, Math.max(0, (Math.hypot(fhx, fhz) - 8.6) / 3.2))
      fFade = fFade * fFade * (3 - 2 * fFade)
      if (camPos.y > 30) fFade = 1
      const fVisible = fFade > 0.01
      f.geyserUniforms.uFade.value = fFade
      f.geyser.visible = fVisible
      f.core.visible = fVisible
      f.baseGlow.visible = fVisible
      f.midGlow.visible = fVisible
      f.topGlow.visible = fVisible
      f.points.visible = fVisible
      for (const o of f.orbits) o.mesh.visible = fVisible
      f.points.material.opacity = 0.95 * fFade
      f.midGlow.material.opacity = 0.3 * fFade
      f.topGlow.material.opacity = 0.42 * fFade
      f.waterUniforms.uTime.value = t
      f.geyserUniforms.uTime.value = t
      f.waterUniforms.uEnergy.value = e
      f.geyserUniforms.uEnergy.value = e
      const fu = f.geyserUniforms
      fu.uA.value.copy(COL.geyserA0).lerp(COL.geyserA1, e)
      fu.uB.value.copy(COL.geyserB0).lerp(COL.geyserB1, e)
      fu.uC.value.copy(COL.geyserC0).lerp(COL.geyserC1, e)
      const wu = f.waterUniforms
      wu.uDeep.value.copy(COL.waterDeep0).lerp(COL.waterDeep1, e)
      wu.uMid.value.copy(COL.waterMid0).lerp(COL.waterMid1, e)
      wu.uBright.value.copy(COL.waterBright0).lerp(COL.waterBright1, e)
      world.fountainLight.color.copy(COL.lighting0).lerp(COL.lighting1, e)
      world.fountainLight.intensity = 520 + e * 260
      world.castleLight.intensity = 260 + e * 180
      f.swirl.rotation.z = t * 0.22 + e * 0.3
      f.core.scale.set(1 + Math.sin(t * 5) * 0.09 + e * 0.2, 1, 1 + Math.cos(t * 4.3) * 0.09 + e * 0.2)
      f.coreMat.color.setRGB(0.9 + e * 0.1, 0.99, 1.0 - e * 0.35)
      f.coreMat.opacity = (0.58 + Math.sin(t * 5.2) * 0.08 + e * 0.15) * fFade
      f.baseGlow.material.opacity = (0.56 + Math.sin(t * 3.1) * 0.06 + e * 0.12) * fFade
      f.topGlow.scale.setScalar(16 + Math.sin(t * 2.1) * 2.2 + e * 5)
      f.splash1.scale.setScalar(1 + Math.sin(t * 2.6) * 0.08)
      f.splash2.scale.setScalar(1 + Math.sin(t * 2.1 + 1) * 0.1)
      f.splash1.scale.z = 1; f.splash2.scale.z = 1
      f.splash1.material.emissive.setRGB(0.65, 0.95, 1).lerp(tmpA.set('#ffd36a'), e)
      for (const o of f.orbits) {
        o.mesh.rotation.z = o.rz + Math.sin(t * o.speed + o.phase) * 0.18
        o.mesh.rotation.x = Math.PI / 2 + o.rx + Math.cos(t * o.speed * 0.7 + o.phase) * 0.12
        const s = 1 + Math.sin(t * 1.4 + o.phase) * 0.04 + e * 0.08
        o.mesh.scale.set(s, s, 1)
      }
      // rising particles
      const pos = f.pgeo.attributes.position.array
      const count = f.pdata.length
      for (let i = 0; i < count; i++) {
        const d = f.pdata[i]
        const life = (t * d.speed + d.off) % 1
        const ang = d.a + t * 0.32 + Math.sin(life * 6.0 + d.a) * 0.35
        const r = d.r * (0.35 + life * 0.95) + Math.sin(t * d.wobS + d.a * 3) * d.wob * life
        pos[i * 3] = Math.cos(ang) * r
        pos[i * 3 + 1] = life * (25.5 + e * 2.5)
        pos[i * 3 + 2] = Math.sin(ang) * r
      }
      f.pgeo.attributes.position.needsUpdate = true
      f.points.material.color.setRGB(0.78 + e * 0.22, 0.98, 1.0 - e * 0.3)
    }

    // floaters (cards, islands, notes, crystals)
    for (const fl of world.floaters) {
      const o = fl.obj
      o.position.y = fl.baseY + Math.sin(t * fl.speed + fl.phase) * fl.amp
      if (o.isSprite || fl.noSpin) continue
      if (fl.spin) {
        if (fl.spinAxis === 'y') o.rotation.y = fl.baseRot + t * fl.spin
        else if (fl.spinAxis === 'z') o.rotation.z = fl.baseRot + Math.sin(t * fl.speed + fl.phase) * 0.15
      }
      if (fl.cardTilt !== undefined) o.rotation.z = fl.cardTilt + Math.sin(t * 0.6 + fl.phase) * 0.12
    }
    for (const b of world.bannerSway) {
      b.obj.rotation[b.axis] = Math.sin(t * 1.9 + b.phase) * b.amp + Math.sin(t * 4.1 + b.phase) * b.amp * 0.3
    }
    if (world.topStar) world.topStar.rotation.y = t * 0.5
    if (world.roseWindow) world.roseWindow.material.emissiveIntensity = 1.05 + Math.sin(t * 2.3) * 0.15 + e * 0.4

    // plaza centrepiece
    const pc = world.plazaCenter
    if (pc) {
      pc.star.rotation.y = t * 0.85
      pc.star.position.y = 4.35 + Math.sin(t * 1.6) * 0.22
      pc.ring1.rotation.z = t * 0.55
      pc.ring2.rotation.z = -t * 0.4
      pc.orbiters.rotation.y = t * 0.65
      pc.glow.material.opacity = 0.3 + Math.sin(t * 2.2) * 0.06 + e * 0.12
    }

    // ferris wheel
    const fer = world.ferris
    if (fer) {
      fer.wheel.rotation.z += dt * (fer.speed + e * 0.5)
      fer.hubStar.rotation.z = -fer.wheel.rotation.z * 2.0
      for (const gd of fer.gondolas) {
        const a = gd.angle + fer.wheel.rotation.z
        gd.obj.position.set(Math.cos(a) * 6.4, Math.sin(a) * 6.4, 0)
        gd.obj.rotation.z = -a + Math.sin(t * 2.2 + gd.angle * 3) * 0.06
      }
    }

    // dance floor
    if (world.danceTiles) {
      const pp = state.playerPos
      for (const tile of world.danceTiles) {
        const near = pp && (pp.x - tile.x) ** 2 + (pp.z - tile.z) ** 2 < 1.65 * 1.65
        tile.hit = Math.max(0, tile.hit - dt * 2.3)
        if (near) tile.hit = 1
        const pulse = 0.5 + 0.5 * Math.sin(t * 3.2 + tile.phase)
        tile.mat.emissiveIntensity = 0.5 + pulse * 0.3 + tile.hit * 1.5 + e * 0.15
        tile.inset.emissiveIntensity = 0.32 + pulse * 0.25 + tile.hit * 1.2
        const sc = 1 + tile.hit * 0.035
        tile.mesh.scale.y = sc
      }
    }
    if (world.danceEq) {
      for (let i = 0; i < world.danceEq.length; i++) {
        world.danceEq[i].scale.y = 1 + Math.abs(Math.sin(t * 7.5 + i * 1.5)) * 1.6
      }
    }
    if (world.boombox) {
      world.boombox.position.y = Math.sin(t * 7.5) * 0.035
      world.boombox.rotation.z = Math.sin(t * 3.75) * 0.015
    }

    // karaoke notes
    if (world.notes) {
      for (const n of world.notes) {
        const life = (t * 0.14 + n.phase) % 1
        n.sprite.position.set(n.x0 + Math.sin(t * n.wobS + n.phase * 9) * n.wob, 3.0 + life * 6.0, n.z0 + Math.cos(t * n.wobS * 0.7 + n.phase * 5) * n.wob * 0.5)
        n.mat.opacity = Math.sin(Math.min(1, life * 1.2) * Math.PI) * 0.85
      }
    }

    // grove fireflies
    const gf = world.groveFireflies
    if (gf) {
      const p = gf.positions
      for (let i = 0; i < gf.seeds.length; i++) {
        const s = gf.seeds[i]
        p[i * 3] = s.x + Math.sin(t * s.s * 0.5 + s.p) * s.r * 1.8
        p[i * 3 + 1] = s.y + Math.sin(t * s.s + s.p * 2) * 0.7
        p[i * 3 + 2] = s.z + Math.cos(t * s.s * 0.4 + s.p * 1.3) * s.r * 1.8
      }
      gf.geometry.attributes.position.needsUpdate = true
    }

    // ambient motes
    const mo = world.motes
    if (mo) {
      const p = mo.positions
      for (let i = 0; i < mo.seeds.length; i++) {
        const s = mo.seeds[i]
        p[i * 3] = s.x + Math.sin(t * s.s + s.p) * 1.6
        p[i * 3 + 1] = s.y + Math.sin(t * s.s * 1.5 + s.p * 2.2) * 0.9
        p[i * 3 + 2] = s.z + Math.cos(t * s.s * 0.8 + s.p) * 1.6
      }
      mo.geometry.attributes.position.needsUpdate = true
      mo.points.material.opacity = 0.66 + Math.sin(t * 1.3) * 0.1
    }

    // clouds
    for (const c of world.clouds) {
      c.sprite.position.x = c.baseX + Math.sin(t * c.speed + c.phase) * 12
      c.sprite.position.y += Math.sin(t * 0.2 + c.phase) * 0.0015
    }
  }

  return world
}

// ───────────────────────── ground & paths ─────────────────────────

function buildGround(scene, world) {
  const groundTex = repeatTex(texGroundChecker(), 24, 24)
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(260, 260),
    new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.92, metalness: 0.06, color: '#b9a8ff' })
  )
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true
  scene.add(ground)

  const pathTex = texPathChecker()
  function addPath(cx, cz, w, d, rx, ry, edgeColor) {
    const mat = new THREE.MeshStandardMaterial({ map: repeatTex(pathTex, rx, ry), roughness: 0.7, metalness: 0.12, color: '#c5b4ff' })
    const geo = new THREE.PlaneGeometry(w, d)
    geo.rotateX(-Math.PI / 2)
    const m = new THREE.Mesh(geo, mat)
    m.position.set(cx, 0.018, cz)
    scene.add(m)
    m.receiveShadow = true
  }
  // north path (plaza → fountain courtyard)
  addPath(0, -15.4, 5.2, 14.4, 2, 5.5)
  addGlowStrip(scene, -2.74, 0.055, -15.4, 0.1, 14.2, '#5cecff')
  addGlowStrip(scene, 2.74, 0.055, -15.4, 0.1, 14.2, '#ff6bc8')
  // courtyard → castle stairs
  addPath(0, -24.7, 6.2, 2.8, 2.2, 1.1)
  // south path (plaza → arcade)
  addPath(0, 15.2, 5.0, 15.4, 2, 5.8)
  addGlowStrip(scene, -2.64, 0.055, 15.2, 0.1, 15.0, '#ff5bc8')
  addGlowStrip(scene, 2.64, 0.055, 15.2, 0.1, 15.0, '#5cecff')
  // west & east paths
  addPath(-15.4, 2, 14.4, 3.8, 5.5, 1.5)
  addGlowStrip(scene, -15.4, 0.055, 2 - 2.04, 14.2, 0.1, '#7cffd8')
  addGlowStrip(scene, -15.4, 0.055, 2 + 2.04, 14.2, 0.1, '#ff7bd0')
  addPath(15.4, 2, 14.4, 3.8, 5.5, 1.5)
  addGlowStrip(scene, 15.4, 0.055, 2 - 2.04, 14.2, 0.1, '#ffd35f')
  addGlowStrip(scene, 15.4, 0.055, 2 + 2.04, 14.2, 0.1, '#ff7bd0')

  // little glow arrows pointing into each district near the hub
  for (const [x, z, ry, col] of [[-9.6, 2, Math.PI / 2, '#8dffe2'], [9.6, 2, -Math.PI / 2, '#ffe07b']]) {
    const a = new THREE.Group()
    a.position.set(x, 0.07, z)
    a.rotation.y = ry
    addMesh(a, new THREE.ConeGeometry(0.3, 0.75, 4), glowMat(col, 1.4), 0, 0.02, 0, 0, 0, 0, 1, 1, 0.25)
    scene.add(a)
  }

  // dark crystal shards scattered in the outskirts
  const shardMat = std('#2a1a66', { roughness: 0.55, metalness: 0.2, emissive: '#2d1280', emissiveIntensity: 0.35 })
  let s = 7
  const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 }
  for (let i = 0; i < 44; i++) {
    const a = rnd() * TAU, r = 30 + rnd() * 18
    const x = Math.cos(a) * r, z = Math.sin(a) * r * 0.96
    // keep the main path lanes clear
    if (Math.abs(x) < 6 && Math.abs(z) < 24) continue
    if (Math.abs(x) > 17 && Math.abs(z) < 10) continue
    if (z < -42 && Math.abs(x) < 36) continue
    if (x < -18 && x > -44 && z > -14 && z < 16) continue
    if (x > 18 && x < 46 && z > -12 && z < 15) continue
    if (Math.abs(x) < 15 && z > 24 && z < 44) continue
    const h = 0.7 + rnd() * 1.7
    const sh = addMesh(scene, new THREE.ConeGeometry(0.35 + rnd() * 0.45, h, 5), shardMat, x, h / 2, z, (rnd() - 0.5) * 0.4, rnd() * TAU, (rnd() - 0.5) * 0.4)
    sh.castShadow = true
    if (i % 3 === 0) {
      const tip = addMesh(scene, new THREE.OctahedronGeometry(0.22, 0), glowMat(i % 2 ? '#6cecff' : '#ff6ac8', 1.6), x, h * 0.72, z)
      tip.castShadow = false
    }
  }
}

function addGlowStrip(scene, x, y, z, w, d, color) {
  const m = addMesh(scene, new THREE.BoxGeometry(w, 0.045, d), glowMat(color, 0.95), x, y, z)
  m.material.roughness = 0.4
  m.receiveShadow = false
  m.castShadow = false
  return m
}

// ───────────────────────── central plaza ─────────────────────────

function buildPlaza(scene, world) {
  const daisMat = std('#32217d', { roughness: 0.55, metalness: 0.22 })
  addMesh(scene, new THREE.CylinderGeometry(9.0, 9.22, 0.36, 72), daisMat, 0, 0.18, 0).receiveShadow = true
  const topMat = new THREE.MeshStandardMaterial({ map: repeatTex(texPlazaChecker(), 2.4, 2.4), roughness: 0.6, metalness: 0.15, color: '#d8c8ff' })
  const top = new THREE.Mesh(new THREE.CircleGeometry(8.98, 72), topMat)
  top.rotation.x = -Math.PI / 2
  top.position.y = 0.365
  top.receiveShadow = true
  scene.add(top)
  addMesh(scene, new THREE.TorusGeometry(8.92, 0.15, 8, 80), glowMat('#ff6ecb', 1.25), 0, 0.36, 0, Math.PI / 2)
  addMesh(scene, new THREE.TorusGeometry(8.55, 0.06, 6, 80), glowMat('#6ceeff', 1.5), 0, 0.385, 0, Math.PI / 2)

  // painted delta emblem inlaid into the dais
  const emblemMat = new THREE.MeshBasicMaterial({ map: texEmblem(), transparent: true, opacity: 0.88, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
  const emblem = new THREE.Mesh(new THREE.PlaneGeometry(15.6, 15.6), emblemMat)
  emblem.rotation.x = -Math.PI / 2
  emblem.position.y = 0.385
  emblem.renderOrder = 1
  scene.add(emblem)

  // hovering star centrepiece
  const pc = new THREE.Group()
  const star = new THREE.Mesh(makeStarGeometry(0.82, 0.36, 0.34), glowMat('#ffe27a', 2.1))
  star.position.y = 4.35
  star.castShadow = false
  pc.add(star)
  const innerStar = new THREE.Mesh(makeStarGeometry(0.36, 0.16, 0.18), glowMat('#fff7cf', 2.6))
  innerStar.position.z = 0.1
  star.add(innerStar)
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.055, 6, 44), glowMat('#63efff', 1.6))
  ring1.position.y = 4.35; ring1.rotation.x = 1.15
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.042, 6, 44), glowMat('#ff72c8', 1.5))
  ring2.position.y = 4.35; ring2.rotation.set(1.0, 0.4, 0.4)
  pc.add(ring1, ring2)
  const glow = makeGlowSprite('#ff86d5', 8.5, 0.32); glow.position.y = 4.35; pc.add(glow)
  const orbiters = new THREE.Group()
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU
    const gem = addMesh(orbiters, new THREE.OctahedronGeometry(0.22, 0), glowMat(['#67efff', '#ff7bd0', '#ffe27b', '#b48cff'][i], 2.0), Math.cos(a) * 2.6, 4.35 + Math.sin(a * 2.1) * 0.7, Math.sin(a) * 2.6, 0, 0, 0, 1, 1.45, 1)
    gem.castShadow = false
  }
  pc.add(orbiters)
  scene.add(pc)
  world.plazaCenter = { group: pc, star, ring1, ring2, glow, orbiters }
  // soft pool of pink light around the centrepiece
  const floorGlow = new THREE.Mesh(new THREE.CircleGeometry(7.4, 40), new THREE.MeshBasicMaterial({ map: texGlowDisc('#ffc56a'), transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false }))
  floorGlow.rotation.x = -Math.PI / 2
  floorGlow.position.y = 0.39
  scene.add(floorGlow)

  // four crystal-topped pillars frame the plaza
  const stone = std('#3d2b93', { roughness: 0.58, metalness: 0.22 })
  const stoneDark = std('#2a1b6c', { roughness: 0.65, metalness: 0.18 })
  const cols = ['#6cecff', '#ff6fc9', '#ffe17a', '#b58cff']
  ;[45, 135, 225, 315].forEach((deg, i) => {
    const a = (deg * Math.PI) / 180
    const x = Math.cos(a) * 12.6, z = Math.sin(a) * 12.6
    const col = cols[i]
    addMesh(scene, new THREE.CylinderGeometry(1.0, 1.25, 0.55, 8), stoneDark, x, 0.275, z)
    addMesh(scene, new THREE.CylinderGeometry(0.86, 0.95, 0.24, 8), glowMat(col, 0.65), x, 0.66, z)
    addMesh(scene, new THREE.CylinderGeometry(0.5, 0.64, 3.8, 10), stone, x, 2.65, z)
    addMesh(scene, new THREE.TorusGeometry(0.58, 0.09, 6, 18), glowMat(col, 1.2), x, 4.42, z, Math.PI / 2)
    addMesh(scene, new THREE.BoxGeometry(1.36, 0.36, 1.36), stone, x, 4.78, z)
    addMesh(scene, new THREE.OctahedronGeometry(0.52, 0), glowMat(col, 2.0), x, 5.62, z, 0, 0, 0, 1, 1.35, 1)
    const gl = makeGlowSprite(col, 5.8, 0.48); gl.position.set(x, 5.62, z); scene.add(gl)
    addMesh(scene, new THREE.ConeGeometry(0.36, 0.55, 4), stone, x, 6.48, z, 0, Math.PI / 4, 0)
    addCircle(world, x, z, 1.22)
    // small glowing floor tiles flanking each pillar
    const fa = a + 0.12
    addMesh(scene, new THREE.BoxGeometry(0.55, 0.06, 0.55), glowMat(col, 1.25), Math.cos(fa) * 10.9, 0.05, Math.sin(fa) * 10.9, 0, Math.PI / 4, 0)
  })
}

function buildMotes(scene, world) {
  const COUNT = 240
  const seeds = []
  const positions = new Float32Array(COUNT * 3)
  const colors = new Float32Array(COUNT * 3)
  const pal = [C('#ff9bdc'), C('#8ff4ff'), C('#ffe79a'), C('#c4a8ff')]
  for (let i = 0; i < COUNT; i++) {
    const s = { x: rand(-52, 52), y: rand(0.8, 16), z: rand(-62, 48), p: rand(0, TAU), s: rand(0.25, 0.7) }
    seeds.push(s)
    positions[i * 3] = s.x; positions[i * 3 + 1] = s.y; positions[i * 3 + 2] = s.z
    const c = pal[i % pal.length]
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  const mat = new THREE.PointsMaterial({ map: glowTexture(), vertexColors: true, size: 0.42, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true, fog: false })
  const points = new THREE.Points(geo, mat)
  points.frustumCulled = false
  scene.add(points)
  world.motes = { points, seeds, positions, geometry: geo }
}

function buildHorizonSpires(scene, world) {
  const rock = std('#261861', { roughness: 0.78, metalness: 0.1, flatShading: true })
  const rock2 = std('#342189', { roughness: 0.7, metalness: 0.12, flatShading: true })
  let seed = 31
  const rnd = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647 }
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * TAU + rnd() * 0.12
    // leave the castle approach open
    if (Math.abs(a - Math.PI * 1.5) < 0.42) continue
    const r = 60 + rnd() * 16
    const x = Math.cos(a) * r, z = Math.sin(a) * r
    const h = 7 + rnd() * 16
    const w = 2.4 + rnd() * 3.8
    const m = addMesh(scene, new THREE.ConeGeometry(w, h, 5), i % 2 ? rock : rock2, x, h / 2 - 0.5, z, (rnd() - 0.5) * 0.2, rnd() * TAU, (rnd() - 0.5) * 0.2)
    m.castShadow = false
    if (i % 3 === 0) {
      const col = i % 2 ? '#ff6fca' : '#63ecff'
      const gem = addMesh(scene, new THREE.OctahedronGeometry(0.8 + rnd() * 0.6, 0), glowMat(col, 1.6), x, h * 0.83, z, 0, 0, 0, 1, 1.6, 1)
      gem.castShadow = false
      const gl = makeGlowSprite(col, 9 + rnd() * 5, 0.3); gl.position.set(x, h * 0.9, z); scene.add(gl)
    }
  }
}
