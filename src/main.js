import * as THREE from 'three'
import './style.css'
import { createWorld } from './world.js'
import {
  buildHero, animateHero, buildLancer, buildRouxls, buildHathy, buildEnemy, buildCandy,
  buildBuildItem, BUILD_TYPES, BUILD_COLORS, HERO_INFO, HERO_ORDER, ENEMY_TYPES,
  makeGlowSprite, glowMat, addMesh,
} from './models.js'
import { audio } from './audio.js'

// ─────────────────────────────────────────────────────────────
//  helpers & static data
// ─────────────────────────────────────────────────────────────
const $ = (id) => document.getElementById(id)
const TAU = Math.PI * 2
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const rnd = (a, b) => a + Math.random() * (b - a)
const lerpAngle = (a, b, k) => {
  let d = b - a
  d = Math.atan2(Math.sin(d), Math.cos(d))
  return a + d * k
}
const SUIT_ICON = { kris: '♥', susie: '♠', ralsei: '✦' }
const BUILD_ICON = { star: '★', tree: '♣', card: '♠', crystal: '◆', boombox: '♫', bounce: '⤒' }
const BUILD_RADIUS = { star: 0.9, tree: 1.05, card: 0.76, crystal: 0.82, boombox: 1.05, bounce: 1.16 }
const BUILD_LIMIT = 80

const REGIONS = {
  plaza: { name: 'RADIANT PLAZA', sub: 'Where every path begins', color: '#ffe08a' },
  fountain: { name: 'FOUNTAIN COURTYARD', sub: 'A geyser of pure wishlight', color: '#7fefff' },
  castle: { name: 'CARD CASTLE GATES', sub: 'Five ribbons seal the way within', color: '#d3b3ff' },
  grove: { name: 'COTTON-CANDY GROVE', sub: 'Sweet trees and softer thoughts', color: '#9bffe2' },
  carnival: { name: 'CARD CARNIVAL', sub: 'Games, fortunes and a sky-wheel', color: '#ffd980' },
  arcade: { name: 'NEON ARCADE', sub: 'Dance floor hums, cabinets sing', color: '#ff8bd8' },
}

const CABINETS = [
  { title: 'HEART BEAT', color: '#ff5fc6', speed: 0.8, zone: 0.27, desc: 'Stop the pulse right in the glowing pocket!' },
  { title: 'SPADE RUN', color: '#5de9ff', speed: 0.94, zone: 0.22, desc: 'A quicker dash — catch the cyan sweet spot!' },
  { title: 'STAR DASH', color: '#ffd65c', speed: 1.08, zone: 0.18, desc: 'Fastest needle in the arcade. Precision pays!' },
]

const ENEMY_SPAWNS = [
  ['spade', -6.5, 15.5], ['diamond', 7.2, 16.0], ['heart', -14.0, -15.0], ['club', 15.0, -14.0],
  ['spade', -25.5, 1.5], ['diamond', 24.5, -0.5], ['heart', 31.5, 8.0], ['club', -35.0, 6.5],
  ['club', 33.5, 0.5], ['spade', -6.8, 36.6], ['heart', 5.8, 20.5], ['diamond', -3.5, 43.2],
  ['knight', -8.4, -45.5],
]

const SHARD_SPOTS = [
  [-5.8, 6.2, 1], [6.0, 5.2, 1], [-6.8, -5.8, 1], [6.8, -5.8, 1], [0, 10.4, 1],
  [0.8, -13.5, 1], [-3.2, -20.5, 1], [-4.0, -23.3, 1], [4.2, -23.3, 1],
  [-13.6, -31.0, 2], [13.6, -31.0, 2], [-6.4, -44.6, 1], [6.4, -44.6, 1],
  [-19.5, -47.0, 2], [19.5, -47.0, 2], [-27.0, -44.0, 2], [27.0, -44.0, 2],
  [-24.0, 3.5, 1], [-33.5, -6.5, 1], [-34.5, 9.5, 1], [-25.5, 10.5, 1],
  [-29.0, 5.4, 1], [-29.0, -4.2, 1], [-23.0, -4.0, 1],
  [25.0, -0.5, 1], [33.0, 4.4, 1], [27.0, 7.5, 1], [36.0, -1.5, 1],
  [22.5, 8.2, 1], [30.5, 10.0, 2],
  [-7.2, 28.0, 1], [7.2, 28.0, 1], [-6.5, 37.8, 1], [5.8, 37.5, 1],
  [0, 34.5, 1], [-11.0, 31.5, 1], [11.0, 31.5, 1], [-3.5, 25.8, 1], [3.5, 25.8, 1],
]

const CANDY_SPOTS = [
  [5.5, 7.2], [-6.5, -11.0], [7.6, -43.4], [-25.5, 8.4], [31.0, 4.0], [6.8, 27.6], [-6.5, 38.2],
]

const TAROT = [
  ['THE STAR', 'A wish you have not spoken yet is already listening. Keep a few Star Shards handy for the road.'],
  ['THE FOUNTAIN', 'Something luminous waits for a friendly nudge. Head north past the plaza and say hello to the water.'],
  ['THE SPADE', 'A round hero with a big heart is closer than you think. Kindness is the best cheat code.'],
  ['THE MOON', 'Tonight the sky is on your side. Drag the camera upward now and then — the moons are watching.'],
  ['THE WHEEL', 'Fortune favours those who build. Press B and leave a little starlight in your wake.'],
]

// ─────────────────────────────────────────────────────────────
//  renderer, scene & world
// ─────────────────────────────────────────────────────────────
const container = $('game')
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
renderer.toneMapping = THREE.ACESFilmicToneMapping
renderer.toneMappingExposure = 1.18
renderer.outputColorSpace = THREE.SRGBColorSpace
container.appendChild(renderer.domElement)
const canvas = renderer.domElement

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 520)
const world = createWorld(scene)

// ─────────────────────────────────────────────────────────────
//  shared game state
// ─────────────────────────────────────────────────────────────
const state = {
  started: false,
  paused: false,
  menuHero: 'kris',
  activeId: 'kris',
  mode: 'play',
  buildIndex: 0,
  colorIndex: 0,
  variant: 0,
  shards: 0,
  kills: 0,
  placedTotal: 0,
  visited: new Set(),
  currentRegion: null,
  locationTime: 0,
  flags: {
    fountain: false, arcadeWin: false, dance: false, tarot: false, prize: false,
    gate: false, allDone: false, builtHint: false, firstBlood: false,
  },
  arcade: { active: false, phase: 'idle', kind: 0, value: 0, dir: 1, speed: 0.85, tries: 0, hits: 0, pauseT: 0, zoneStart: 0.55, zoneEnd: 0.82 },
  danceTime: 0, danceNoteT: 0, danceResetT: 0, danceCombo: 0,
  followerSpeed: {}, followerYaw: {},
  pickupRespawnT: 12,
  uiPulse: {},
}

const members = {}
for (const id of HERO_ORDER) members[id] = { hp: HERO_INFO[id].maxHp, maxHp: HERO_INFO[id].maxHp }

const player = {
  pos: new THREE.Vector3(0, 0.37, 7),
  yaw: Math.PI, vy: 0, grounded: true, speed: 0, kx: 0, kz: 0,
  dashT: 0, dashCd: 0, dashDirX: 0, dashDirZ: -1, jumpCd: 0,
  attackT: 0, attackCd: 0, invuln: 0, cheerT: 0, switchCd: 0,
}

const cam = { yaw: 0, pitch: 0.38, dist: 13.5, look: new THREE.Vector3(0, 2.4, 7) }
let camSnap = true
const camDesired = new THREE.Vector3()

// hero rigs
const rigs = {}
for (const id of HERO_ORDER) {
  const rig = buildHero(id)
  scene.add(rig.group)
  rigs[id] = rig
  state.followerSpeed[id] = 0
  state.followerYaw[id] = Math.PI
}

// world entities & effect containers
const npcs = []
const interactables = []
const enemies = []
const pickups = []
const placed = []
const effects = []
const trail = []
let trailAcc = 0

// input
const keys = new Set()
const touch = { x: 0, y: 0, joyId: null }
let activeTarget = null

// build mode
const ghostPos = new THREE.Vector3()
let ghost = null
let ghostValid = false
let ghostTint = ''
const buildAim = { mode: 'front' }
const mouseNDC = new THREE.Vector2()
let pointerInside = false
const raycaster = new THREE.Raycaster()
const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)
const tmpHit = new THREE.Vector3()

// timers
let t = 0
let mapAccum = 1
let dialogBlipT = 0
const clock = new THREE.Clock()

// ─────────────────────────────────────────────────────────────
//  DOM references
// ─────────────────────────────────────────────────────────────
const ui = {
  menu: $('menu'), hud: $('hud'),
  heroCard: $('heroCard'), heroSuit: $('heroSuit'), heroName: $('heroName'), heroTitle: $('heroTitle'),
  hpFill: $('hpFill'), hpText: $('hpText'), partyPips: $('partyPips'),
  shardsVal: $('shardsVal'), shadowCount: $('shadowCount'), buildCount: $('buildCount'), danceCount: $('danceCount'),
  questList: $('questList'), questToggle: $('questToggle'), questPanel: $('questPanel'),
  locationBanner: $('locationBanner'), locationName: $('locationName'), locationSub: $('locationSub'), toast: $('toast'),
  minimap: $('minimap'), btnMusic: $('btnMusic'), btnSfx: $('btnSfx'), btnHelp: $('btnHelp'),
  prompt: $('prompt'), promptText: $('promptText'), hintBar: $('hintBar'),
  buildPanel: $('buildPanel'), buildTypeLabel: $('buildTypeLabel'), buildPrev: $('buildPrev'), buildNext: $('buildNext'),
  buildItems: $('buildItems'), buildColors: $('buildColors'), buildPlace: $('buildPlace'), buildUndo: $('buildUndo'), buildExit: $('buildExit'),
  dialog: $('dialog'), dialogBadge: $('dialogBadge'), dialogSpeaker: $('dialogSpeaker'), dialogText: $('dialogText'), dialogNext: $('dialogNext'),
  damageFlash: $('damageFlash'),
  arcade: $('arcade'), arcadeTitle: $('arcadeTitle'), arcadeDesc: $('arcadeDesc'), arcadeZone: $('arcadeZone'),
  arcadeMarker: $('arcadeMarker'), arcadeTries: $('arcadeTries'), arcadeHits: $('arcadeHits'), arcadeResult: $('arcadeResult'),
  arcadeStop: $('arcadeStop'), arcadeClose: $('arcadeClose'),
  pause: $('pause'), pauseResume: $('pauseResume'), pauseMusic: $('pauseMusic'), pauseSfx: $('pauseSfx'), pauseHome: $('pauseHome'),
  joyBase: $('joyBase'), joyKnob: $('joyKnob'), startBtn: $('startBtn'),
}
const comboEl = document.createElement('div')
comboEl.className = 'combo hidden'
ui.hud.appendChild(comboEl)

// ─────────────────────────────────────────────────────────────
//  toasts
// ─────────────────────────────────────────────────────────────
const toasts = []
let toastActive = 0
let toastGap = 0

function pushToast(html, icon = '') {
  if (toasts.length > 4) return
  toasts.push({ html, icon })
}
function startNextToast() {
  const n = toasts.shift()
  if (!n) return
  ui.toast.innerHTML = (n.icon ? `<span style="color:var(--gold)">${n.icon}</span> ` : '') + n.html
  ui.toast.classList.add('show')
  toastActive = 2.6
}
function updateToasts(dt) {
  if (toastActive > 0) {
    toastActive -= dt
    if (toastActive <= 0) { ui.toast.classList.remove('show'); toastGap = 0.28 }
  } else if (toastGap > 0) {
    toastGap -= dt
    if (toastGap <= 0 && toasts.length) startNextToast()
  } else if (toasts.length) startNextToast()
}

// ─────────────────────────────────────────────────────────────
//  dialogue
// ─────────────────────────────────────────────────────────────
const dialog = { active: false, queue: [], line: null, shown: 0, onClose: null, blipAcc: 0 }

function say(lines, onClose = null) {
  if (!lines || !lines.length) return
  dialog.queue = lines.map((l) => (typeof l === 'string' ? { speaker: '', color: '#ffd76a', text: l } : l))
  dialog.onClose = onClose
  dialog.active = true
  player.attackT = 0; player.dashT = 0; player.cheerT = 0
  keys.clear()
  document.body.classList.add('talking')
  ui.dialog.classList.remove('hidden')
  nextDialogLine()
}
function nextDialogLine() {
  const l = dialog.queue.shift()
  if (!l) { closeDialog(); return }
  dialog.line = l
  dialog.shown = 0
  dialog.blipAcc = 0
  renderDialogLine()
  audio.play('talkOpen')
}
function renderDialogLine() {
  const l = dialog.line
  if (!l) return
  const speaker = l.speaker || ''
  ui.dialogSpeaker.textContent = speaker || '\u00a0'
  ui.dialogSpeaker.style.setProperty('--sp', l.color)
  ui.dialogBadge.textContent = speaker ? speaker[0] : '✦'
  ui.dialogBadge.style.background = `linear-gradient(135deg, ${l.color}, #ff8ad0)`
  const n = Math.floor(dialog.shown)
  ui.dialogText.textContent = l.text.slice(0, n)
  ui.dialogNext.style.opacity = n >= l.text.length ? '1' : '0.25'
}
function updateDialog(dt) {
  if (!dialog.active || !dialog.line) return
  const full = dialog.line.text
  if (dialog.shown < full.length) {
    dialog.shown = Math.min(full.length, dialog.shown + dt * 64)
    dialog.blipAcc -= dt
    if (dialog.blipAcc <= 0) { dialog.blipAcc = 0.085; audio.play('talk') }
    renderDialogLine()
  }
}
function advanceDialog() {
  if (!dialog.active) return
  if (!dialog.line) { closeDialog(); return }
  if (dialog.shown < dialog.line.text.length) {
    dialog.shown = dialog.line.text.length
    renderDialogLine()
    audio.play('advance')
    return
  }
  audio.play('advance')
  if (dialog.queue.length) nextDialogLine()
  else closeDialog()
}
function closeDialog() {
  dialog.active = false
  dialog.line = null
  dialog.onClose = null
  dialog.queue = []
  ui.dialog.classList.add('hidden')
  document.body.classList.remove('talking')
}

// ─────────────────────────────────────────────────────────────
//  HUD updates
// ─────────────────────────────────────────────────────────────
function flashEl(el) {
  if (!el) return
  el.classList.remove('pulse')
  void el.offsetWidth
  el.classList.add('pulse')
}
function updateShards(pulse = false) {
  ui.shardsVal.textContent = state.shards
  if (pulse) flashEl(ui.shardsVal)
}
function addShards(n) {
  state.shards = Math.max(0, state.shards + n)
  updateShards(n > 0)
}
function updateHeroHud() {
  const info = HERO_INFO[state.activeId]
  const m = members[state.activeId]
  ui.heroName.textContent = info.name
  ui.heroTitle.textContent = info.title
  ui.heroSuit.textContent = SUIT_ICON[state.activeId] || '♥'
  ui.heroSuit.style.setProperty('--c', info.color)
  const pct = clamp((m.hp / m.maxHp) * 100, 0, 100)
  ui.hpFill.style.width = pct + '%'
  ui.hpFill.classList.toggle('low', pct < 30)
  ui.hpText.textContent = `${Math.ceil(m.hp)} / ${m.maxHp}`
  ui.partyPips.innerHTML = HERO_ORDER.map((id) => {
    const inf = HERO_INFO[id]
    const pm = members[id]
    const pp = clamp((pm.hp / pm.maxHp) * 100, 0, 100)
    return `<div class="pip ${id === state.activeId ? 'active' : ''}" data-hero="${id}" style="--c:${inf.color}" title="${inf.name} · ${Math.ceil(pm.hp)}/${pm.maxHp} HP"><span>${SUIT_ICON[id]}</span><div class="pip-bar"><i style="width:${pp}%"></i></div></div>`
  }).join('')
}
function updateStatsHud() {
  ui.shadowCount.textContent = state.kills
  ui.buildCount.textContent = state.placedTotal
  ui.danceCount.textContent = state.danceCombo
}
function healParty(amount) {
  for (const id of HERO_ORDER) {
    const m = members[id]
    m.hp = Math.min(m.maxHp, m.hp + amount)
  }
  updateHeroHud()
}
function flashDamage() {
  ui.damageFlash.classList.add('hit')
  ui.heroCard.classList.remove('shake')
  void ui.heroCard.offsetWidth
  ui.heroCard.classList.add('shake')
  window.setTimeout(() => ui.damageFlash.classList.remove('hit'), 130)
}

const objectives = [
  { id: 'explore', label: 'Visit all 6 districts', max: 6, get: () => state.visited.size, reward: 8 },
  { id: 'fountain', label: 'Attune to the fountain', max: 1, get: () => (state.flags.fountain ? 1 : 0), reward: 6 },
  { id: 'build', label: 'Place 3 creations in build mode', max: 3, get: () => Math.min(3, state.placedTotal), reward: 6 },
  { id: 'shadows', label: 'Banish 5 shadow enemies', max: 5, get: () => Math.min(5, state.kills), reward: 8 },
  { id: 'arcade', label: 'Win a round at the arcade', max: 1, get: () => (state.flags.arcadeWin ? 1 : 0), reward: 5 },
  { id: 'dance', label: 'Groove on the neon dance floor', max: 1, get: () => (state.flags.dance ? 1 : 0), reward: 5 },
]

function refreshObjectives(announce = true) {
  let html = ''
  const newly = []
  for (const o of objectives) {
    const v = Math.min(o.max, o.get())
    const done = v >= o.max
    if (done && !o.done) { o.done = true; if (announce) newly.push(o) }
    html += `<li class="${done ? 'done' : ''}"><span class="q-check">${done ? '✔' : '○'}</span><span class="q-label">${o.label}</span><span class="q-count">${v}/${o.max}</span></li>`
  }
  ui.questList.innerHTML = html
  if (announce && newly.length) {
    const total = newly.reduce((s, o) => s + o.reward, 0)
    addShards(total)
    audio.play('pickup')
    pushToast(`Wish granted! <b>+${total} ✦</b>`, '✦')
  }
  if (announce && objectives.every((o) => o.done) && !state.flags.allDone) {
    state.flags.allDone = true
    addShards(10)
    audio.play('fanfare')
    pushToast('Every wish complete! <b>+10 ✦</b> — the castle seal is listening...', '★')
  }
}

function showLocation(key) {
  const r = REGIONS[key]
  if (!r) return
  ui.locationName.textContent = r.name
  ui.locationSub.textContent = r.sub
  ui.locationName.style.color = r.color
  ui.locationBanner.classList.add('show')
  state.locationTime = 3.4
}
function updateLocationBanner(dt) {
  if (state.locationTime > 0) {
    state.locationTime -= dt
    if (state.locationTime <= 0) ui.locationBanner.classList.remove('show')
  }
}

function updateSoundButtons() {
  const m = audio.musicEnabled
  const s = audio.sfxEnabled
  ui.btnMusic.textContent = m ? '♪ MUSIC' : '♪ MUTED'
  ui.btnMusic.classList.toggle('off', !m)
  ui.btnSfx.textContent = s ? 'SFX' : 'SFX OFF'
  ui.btnSfx.classList.toggle('off', !s)
  ui.pauseMusic.textContent = `MUSIC: ${m ? 'ON' : 'OFF'}`
  ui.pauseSfx.textContent = `SFX: ${s ? 'ON' : 'OFF'}`
  ui.pauseMusic.classList.toggle('off', !m)
  ui.pauseSfx.classList.toggle('off', !s)
}
function toggleMusic(force) {
  audio.init()
  const next = typeof force === 'boolean' ? force : !audio.musicEnabled
  audio.setMusicEnabled(next)
  if (next) audio.startMusic()
  updateSoundButtons()
  if (next) audio.play('ui')
  if (state.started) pushToast(next ? 'Music on — enjoy the dark-world waltz.' : 'Music muted.', '♪')
}
function toggleSfx(force) {
  audio.init()
  const next = typeof force === 'boolean' ? force : !audio.sfxEnabled
  audio.setSfxEnabled(next)
  updateSoundButtons()
  if (next) audio.play('ui')
  if (state.started) pushToast(next ? 'Sound effects on.' : 'Sound effects muted.', '♪')
}

function updateMenuSelection() {
  document.querySelectorAll('.hero-pick').forEach((btn) => {
    btn.classList.toggle('selected', btn.dataset.hero === state.menuHero)
  })
}

// ─────────────────────────────────────────────────────────────
//  NPCs & residents
// ─────────────────────────────────────────────────────────────
function setupNPCs() {
  const defs = [
    {
      id: 'lancer', name: 'LANCER', build: buildLancer, x: -5.2, z: 6.9, yaw: 2.0, r: 0.95,
      lines: () => [
        { speaker: 'LANCER', color: '#6ec0ff', text: 'Hah! Another wanderer enters the dark! I am Lancer — soon-to-be-famous, extremely round prince of mischief!' },
        { speaker: 'LANCER', color: '#6ec0ff', text: 'The Fountain up north is leaking pure wishlight into the sky. Very dramatic. Very sparkly. You should go poke it!' },
        { speaker: 'LANCER', color: '#6ec0ff', text: "If spooky shadows bounce at you, give 'em a bonk with F! And press Q to swap leaders whenever you like." },
      ],
    },
    {
      id: 'rouxls', name: 'ROUXLS KAARD', build: buildRouxls, x: 5.1, z: -24.3, yaw: -0.6, r: 0.85,
      lines: () => [
        { speaker: 'ROUXLS KAARD', color: '#ffd36e', text: 'Halt! Thou standest before the majestic Card Castle, whose gates are bound by five ribbons of light!' },
        { speaker: 'ROUXLS KAARD', color: '#ffd36e', text: "To break the seal? Oh, 'tis simple. Complete every wish upon thy list and the ribbons shall sing for thee. Probably. I am a puzzle master, not a locksmith." },
        { speaker: 'ROUXLS KAARD', color: '#ffd36e', text: 'Now shoo! I must practice mine heroic pose in private. ...Thou mayest tell everyone it looked effortless.' },
      ],
    },
    {
      id: 'hathy', name: 'HATHY', build: buildHathy, x: -23.7, z: 6.2, yaw: 2.5, r: 0.9,
      lines: () => [
        { speaker: 'HATHY', color: '#ff9ad6', text: 'Hathy likes this grove. The big fluffy tree hums when the fireflies come out.' },
        { speaker: 'HATHY', color: '#ff9ad6', text: 'If you are tired, rest under its branches. Hathy will make sure nobody sneezes on you.' },
        { speaker: 'HATHY', color: '#ff9ad6', text: 'Also... the lollipop trees are not for licking. Hathy learned that the hard way.' },
      ],
    },
  ]
  for (const def of defs) {
    const rig = def.build()
    const gy = world.groundHeightAt(def.x, def.z)
    rig.group.position.set(def.x, gy, def.z)
    rig.group.rotation.y = def.yaw
    scene.add(rig.group)
    world.colliders.push({ type: 'circle', x: def.x, z: def.z, r: def.r, npc: true })
    const npc = { ...def, rig, baseY: gy, phase: Math.random() * 6, playerYaw: def.yaw, rigYaw: def.yaw }
    npcs.push(npc)
    interactables.push({
      id: 'npc_' + def.id, x: def.x, z: def.z, r: 3.8,
      label: () => `Talk to ${def.name}`,
      action: () => { audio.play('talkOpen'); say(def.lines()) },
    })
  }
}

function updateNPCs(dt) {
  for (const npc of npcs) {
    const dx = player.pos.x - npc.x
    const dz = player.pos.z - npc.z
    const dist = Math.hypot(dx, dz)
    if (state.started && dist < 7.5) {
      npc.playerYaw = Math.atan2(dx, dz)
      npc.rigYaw = lerpAngle(npc.rigYaw, npc.playerYaw, 1 - Math.exp(-dt * 4.5))
    } else {
      npc.rigYaw = lerpAngle(npc.rigYaw, npc.yaw, 1 - Math.exp(-dt * 1.5))
    }
    npc.rig.group.rotation.y = npc.rigYaw
    if (npc.rig.visual) npc.rig.visual.position.y = Math.sin(t * 1.7 + npc.phase) * 0.045
  }
}

// ─────────────────────────────────────────────────────────────
//  interactable world objects
// ─────────────────────────────────────────────────────────────
function attuneFountain() {
  const on = world.targetEnergy < 0.5
  world.setFountainOvercharged(on)
  const first = !state.flags.fountain
  state.flags.fountain = true
  healParty(999)
  audio.play(on ? 'fountain' : 'confirm')
  spawnRing(new THREE.Vector3(0, 1.8, -35), on ? '#ffe27a' : '#7fefff', 2, 15, 0.9)
  spawnBurst(new THREE.Vector3(0, 7.5, -33), on ? '#ffe27a' : '#8ff4ff', 20, 8, 1.0, 1.7)
  if (on) {
    say([
      { speaker: 'THE FOUNTAIN', color: '#ffe27a', text: first ? 'The geyser swells and turns liquid gold! Warm wishlight washes over the courtyard — and every ache in your party melts away.' : 'Liquid gold surges upward again. The whole plaza glows warmer, and your party is fully healed.' },
      { speaker: 'THE FOUNTAIN', color: '#ffe27a', text: 'The sky blushes amber and rose. Somewhere beyond the clouds, the sealed castle gates seem to hum a little louder.' },
    ])
  } else {
    say([
      { speaker: 'THE FOUNTAIN', color: '#7fefff', text: 'The Fountain settles back into cool cyan ripples. It still hums softly, as if waiting for your next wish.' },
    ])
  }
  refreshObjectives()
  updateStatsHud()
}

function inspectCastle() {
  const allDone = objectives.every((o) => o.done)
  if (allDone && !state.flags.gate) {
    state.flags.gate = true
    addShards(10)
    audio.play('fountain')
    spawnBurst(new THREE.Vector3(0, 8, -55.5), '#ffe27a', 24, 9, 1.2, 1.9)
    spawnRing(new THREE.Vector3(0, 3.2, -55.5), '#ffd76a', 2, 15, 0.9)
    say([
      { speaker: 'THE SEALED GATE', color: '#ff8bd8', text: 'The five ribbons shimmer, recognise your completed wishes, and unravel into starlight! +10 ✦' },
      { speaker: 'THE SEALED GATE', color: '#ff8bd8', text: '"The way within is not quite ready," whispers a warm voice from beyond the gate. "You already carry a world worth shaping. Go and build it."' },
      { speaker: 'NARRATOR', color: '#ffd76a', text: 'Free to roam forever, you are! Keep exploring, keep building, and keep dancing under the moons.' },
    ])
    return
  }
  if (state.flags.gate) {
    say([{ speaker: 'THE SEALED GATE', color: '#ff8bd8', text: 'The gate glows softly, content. Starlight still drifts from where the ribbons used to be.' }])
    return
  }
  const left = objectives.filter((o) => !o.done).length
  say([
    { speaker: 'THE SEALED GATE', color: '#ff8bd8', text: 'Five ribbons of pink light bind the Card Castle gate. They pulse when you come near, like they are reading your wishes.' },
    { speaker: 'THE SEALED GATE', color: '#ff8bd8', text: `${left} wish${left === 1 ? '' : 'es'} still shimmer${left === 1 ? 's' : ''} on your Wish List. Complete them all and return — the ribbons will know what to do.` },
  ])
}

function restAtTree() {
  healParty(999)
  audio.play('heal')
  spawnBurst(new THREE.Vector3(-28.6, 5.6, 1), '#9fffe1', 14, 4.5, 0.9, 1.4)
  spawnRing(new THREE.Vector3(-29, 0.4, 1), '#ff9ad6', 1.5, 7, 0.8)
  say([
    { speaker: 'COTTON TREE', color: '#ff9ad6', text: 'You lean against the giant fluffy trunk. It smells faintly of strawberry clouds, and every worry loosens its grip.' },
    { speaker: 'COTTON TREE', color: '#ff9ad6', text: 'A warm breeze drifts through the grove. Your whole party is fully healed. Hathy nods approvingly.' },
  ])
}

function readTarot() {
  const f = TAROT[Math.floor(Math.random() * TAROT.length)]
  let first = false
  if (!state.flags.tarot) {
    state.flags.tarot = true
    first = true
    addShards(3)
    audio.play('pickup')
  } else {
    audio.play('confirm')
  }
  const lines = [{ speaker: 'LOVE TAROT', color: '#ff7ac8', text: `The cards whisper: ${f[0]}! ${f[1]}` }]
  if (first) lines.push({ speaker: 'LOVE TAROT', color: '#ff7ac8', text: 'A first-reading gift! Three Star Shards slip out of the deck sleeve. Spend them well, darling.' })
  else lines.push({ speaker: 'LOVE TAROT', color: '#ff7ac8', text: 'The cards are fond of repeat visitors. Come back whenever you need a nudge in the right direction!' })
  say(lines)
}

function prizeBooth() {
  if (state.flags.prize) {
    say([{ speaker: 'PRIZE BOOTH', color: '#5fe8ff', text: 'The Lucky Charm already sparkles on your whole party! Wear it proudly — and tell your friends!' }])
    return
  }
  if (state.shards < 3) {
    audio.play('deny')
    say([{ speaker: 'PRIZE BOOTH', color: '#5fe8ff', text: `Ooh, so close! Come back with 3 ✦ and I'll trade you the Lucky Charm — plus 15 max HP for every hero, permanently. You have ${state.shards} ✦.` }])
    return
  }
  addShards(-3)
  state.flags.prize = true
  for (const id of HERO_ORDER) {
    members[id].maxHp += 15
    members[id].hp += 15
  }
  updateHeroHud()
  audio.play('fanfare')
  spawnBurst(new THREE.Vector3(player.pos.x, player.pos.y + 2.2, player.pos.z), '#ffe27a', 16, 6, 0.8, 1.4)
  say([
    { speaker: 'PRIZE BOOTH', color: '#5fe8ff', text: 'One Lucky Charm, fresh off the top shelf! Every hero in your party gains +15 max HP — permanently!' },
    { speaker: 'PRIZE BOOTH', color: '#5fe8ff', text: 'Look at those shiny health bars! That was 3 ✦ very well spent.' },
  ])
}

function peekTent() {
  say([
    { speaker: 'BIG TOP', color: '#ffd36a', text: 'You peek through the curtain. Inside the big top, paper stars hang from invisible strings and a tiny carousel turns all by itself.' },
    { speaker: 'BIG TOP', color: '#ffd36a', text: 'A sign reads: "Out to lunch — back after the Ferris wheel stops spinning." It is definitely still spinning.' },
  ])
}

function bustMove() {
  if (dialog.active) return
  player.cheerT = 1.5
  state.flags.dance = true
  audio.play('confirm')
  spawnRing(new THREE.Vector3(player.pos.x, player.pos.y + 0.2, player.pos.z), '#ff7ac8', 0.5, 3.6, 0.5)
  refreshObjectives()
  pushToast('Dance moves activated!', '♫')
}

function useBoombox() {
  audio.init()
  const next = !audio.musicEnabled
  audio.setMusicEnabled(next)
  if (next) audio.startMusic()
  updateSoundButtons()
  audio.play('ui')
  pushToast(next ? 'The giant boombox drops the beat!' : 'Boombox on standby — music muted.', '♫')
}

function setupInteractables() {
  interactables.push(
    { id: 'fountain', x: 0, z: -35, r: 14.2, label: () => 'Attune to the Fountain', action: attuneFountain },
    { id: 'castle', x: 0, z: -52.0, r: 4.8, label: () => 'Inspect the sealed gate', action: inspectCastle },
    { id: 'tree', x: -30.2, z: 0.6, r: 5.0, label: () => 'Rest under the cotton tree', action: restAtTree },
    { id: 'tent', x: 28.2, z: -1.2, r: 3.0, label: () => 'Peek inside the big top', action: peekTent },
    { id: 'tarot', x: 23.4, z: 10.2, r: 4.9, label: () => 'Get a reading at Love Tarot', action: readTarot },
    { id: 'prize', x: 34.4, z: 10.6, r: 4.9, label: () => (state.flags.prize ? 'Chat with the prize clerk' : 'Trade 3 ✦ for the Lucky Charm'), action: prizeBooth },
    { id: 'dance', x: 0, z: 30.9, r: 5.2, label: () => 'Bust a dance move', action: bustMove },
    { id: 'boombox', x: 10.3, z: 36.2, r: 3.8, label: () => (audio.musicEnabled ? 'Toggle the boombox music' : 'Wake the boombox music'), action: useBoombox },
  )
  const cabX = [-8.8, 0, 8.8]
  CABINETS.forEach((c, i) => {
    interactables.push({
      id: 'arcade' + i, x: cabX[i], z: 39.5, r: 3.3,
      label: () => `Play ${c.title}`,
      action: () => openArcade(i),
    })
  })
}

// ─────────────────────────────────────────────────────────────
//  transient visual effects
// ─────────────────────────────────────────────────────────────
function spawnBurst(pos, color, count = 8, speed = 5, life = 0.5, size = 1.0) {
  for (let i = 0; i < count; i++) {
    const s = makeGlowSprite(color, size, 0.95)
    s.position.copy(pos)
    const a = Math.random() * TAU
    const up = rnd(-0.35, 1)
    const h = Math.sqrt(Math.max(0.05, 1 - up * up))
    const sp = speed * rnd(0.45, 1.15)
    const vel = new THREE.Vector3(Math.cos(a) * h * sp, up * sp + 1.2, Math.sin(a) * h * sp)
    scene.add(s)
    effects.push({ kind: 'sprite', obj: s, vel, life: life * rnd(0.75, 1.15), maxLife: life, size, opacity: 0.95, gravity: -3.2 })
  }
}
function spawnRing(pos, color, r0 = 0.5, r1 = 3, life = 0.45) {
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
  const m = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 48), mat)
  m.position.copy(pos)
  m.rotation.x = -Math.PI / 2
  m.scale.setScalar(r0)
  scene.add(m)
  effects.push({ kind: 'ring', obj: m, life, maxLife: life, startScale: r0, endScale: r1, opacity: 0.85 })
}
function updateEffects(dt) {
  for (let i = effects.length - 1; i >= 0; i--) {
    const ef = effects[i]
    ef.life -= dt
    const k = clamp(1 - ef.life / ef.maxLife, 0, 1)
    if (ef.life <= 0) {
      scene.remove(ef.obj)
      if (ef.kind === 'slash') {
        ef.obj.traverse((o) => {
          if (o.isMesh) { o.geometry.dispose(); o.material.dispose() }
        })
      } else {
        if (ef.obj.material) ef.obj.material.dispose()
        if (ef.kind === 'ring' && ef.obj.geometry) ef.obj.geometry.dispose()
      }
      effects.splice(i, 1)
      continue
    }
    if (ef.kind === 'sprite') {
      ef.vel.y += ef.gravity * dt
      ef.obj.position.addScaledVector(ef.vel, dt)
      ef.obj.scale.setScalar(ef.size * (0.65 + k * 0.8))
      ef.obj.material.opacity = ef.opacity * Math.pow(1 - k, 1.25)
    } else if (ef.kind === 'slash') {
      const e = 1 - Math.pow(1 - k, 2.2)
      ef.obj.scale.setScalar(0.78 + e * 0.42)
      ef.obj.position.y += dt * 0.8
      ef.obj.traverse((o) => { if (o.isMesh && o.material) o.material.opacity = ef.opacity * (1 - k) })
    } else {
      const e = 1 - Math.pow(1 - k, 2.4)
      ef.obj.scale.setScalar(ef.startScale + (ef.endScale - ef.startScale) * e)
      ef.obj.material.opacity = ef.opacity * (1 - k)
    }
  }
}

// ─────────────────────────────────────────────────────────────
//  shadow enemies
// ─────────────────────────────────────────────────────────────
function makeEnemyBar(e) {
  const cv = document.createElement('canvas')
  cv.width = 128; cv.height = 28
  const tex = new THREE.CanvasTexture(cv)
  tex.colorSpace = THREE.SRGBColorSpace
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, fog: false })
  const sp = new THREE.Sprite(mat)
  sp.renderOrder = 12
  e.barCanvas = cv; e.barCtx = cv.getContext('2d'); e.barTex = tex; e.bar = sp
  return sp
}
function drawEnemyBar(e) {
  const ctx = e.barCtx
  if (!ctx) return
  const w = 128, h = 28
  ctx.clearRect(0, 0, w, h)
  const rr = (x, y, ww, hh, r) => {
    ctx.beginPath()
    ctx.moveTo(x + r, y)
    ctx.arcTo(x + ww, y, x + ww, y + hh, r)
    ctx.arcTo(x + ww, y + hh, x, y + hh, r)
    ctx.arcTo(x, y + hh, x, y, r)
    ctx.arcTo(x, y, x + ww, y, r)
    ctx.closePath()
  }
  rr(3, 5, 122, 18, 9)
  ctx.fillStyle = 'rgba(10,5,30,0.86)'
  ctx.fill()
  ctx.lineWidth = 2
  ctx.strokeStyle = e.def.boss ? '#ffd76a' : 'rgba(255,255,255,0.65)'
  ctx.stroke()
  const frac = clamp(e.hp / e.maxHp, 0, 1)
  if (frac > 0) {
    rr(7, 9, 114 * frac, 10, 5)
    ctx.fillStyle = e.def.boss ? '#ffcf4d' : e.def.color
    ctx.fill()
    rr(9, 11, Math.max(0, 110 * frac - 4), 3, 1.5)
    ctx.fillStyle = 'rgba(255,255,255,0.34)'
    ctx.fill()
  }
  if (e.barTex) e.barTex.needsUpdate = true
}

function setupEnemies() {
  for (const [type, x, z] of ENEMY_SPAWNS) {
    const def = ENEMY_TYPES[type]
    const rig = buildEnemy(type)
    const gy = world.groundHeightAt(x, z)
    rig.group.position.set(x, gy, z)
    world.resolveCollisions(rig.group.position, def.radius * 0.7)
    rig.group.position.y = world.groundHeightAt(rig.group.position.x, rig.group.position.z)
    scene.add(rig.group)
    const e = {
      type, def, rig, hp: def.hp, maxHp: def.hp, alive: true, aggro: false, attackCd: rnd(0.4, 1.4),
      windup: 0, windupMax: 0.42, hitFlash: 0, phase: Math.random() * 6, respawnT: 0, radius: def.radius,
      spawn: new THREE.Vector3().copy(rig.group.position), pos: rig.group.position, bar: null, barCanvas: null, barCtx: null, barTex: null,
    }
    const bar = makeEnemyBar(e)
    bar.position.y = def.barHeight + 0.65
    bar.scale.set(def.boss ? 3.1 : 2.15, def.boss ? 0.68 : 0.47, 1)
    rig.group.add(bar)
    bar.visible = !!def.boss
    drawEnemyBar(e)
    enemies.push(e)
  }
}

function respawnEnemy(e) {
  e.alive = true
  e.hp = e.maxHp
  e.aggro = false
  e.windup = 0
  e.hitFlash = 0
  e.attackCd = rnd(0.5, 1.3)
  e.respawnT = 0
  e.pos.copy(e.spawn)
  e.rig.group.visible = true
  e.rig.visual.scale.setScalar(1)
  e.rig.visual.position.set(0, 0, 0)
  e.rig.visual.rotation.set(0, 0, 0)
  e.rig.group.rotation.set(0, 0, 0)
  e.bar.visible = !!e.def.boss
  drawEnemyBar(e)
  spawnRing(new THREE.Vector3(e.pos.x, e.pos.y + 0.25, e.pos.z), e.def.color, 0.5, 3.6, 0.6)
  spawnBurst(new THREE.Vector3(e.pos.x, e.pos.y + 1.6, e.pos.z), e.def.color, 9, 4.5, 0.5, 1.1)
}

function killEnemy(e) {
  e.alive = false
  e.aggro = false
  e.windup = 0
  e.respawnT = e.def.boss ? 34 : 17
  e.rig.group.visible = false
  e.bar.visible = false
  audio.play('enemyDown')
  const c = new THREE.Vector3(e.pos.x, e.pos.y + 1.8, e.pos.z)
  spawnBurst(c, e.def.color, e.def.boss ? 30 : 16, e.def.boss ? 10 : 7.5, e.def.boss ? 1.2 : 0.8, e.def.boss ? 1.9 : 1.35)
  spawnRing(new THREE.Vector3(e.pos.x, e.pos.y + 0.3, e.pos.z), e.def.color, 0.7, e.def.boss ? 11 : 6, e.def.boss ? 0.9 : 0.6)
  state.kills++
  ui.shadowCount.textContent = state.kills
  flashEl(ui.shadowCount)
  refreshObjectives()
  if (e.def.boss) {
    for (let i = 0; i < 12; i++) spawnPickup('shard', e.spawn.x + rnd(-3, 3), 3, e.spawn.z + rnd(-3, 3), 2, true)
    spawnPickup('candy', e.spawn.x - 1.5, 3, e.spawn.z + 1.5, 35, true)
    spawnPickup('candy', e.spawn.x + 1.5, 3, e.spawn.z - 1.5, 35, true)
  } else {
    const drops = 2 + (Math.random() < 0.5 ? 1 : 0)
    for (let i = 0; i < drops; i++) spawnPickup('shard', e.spawn.x + rnd(-1.4, 1.4), 2.6, e.spawn.z + rnd(-1.4, 1.4), 1, true)
    if (Math.random() < 0.34) spawnPickup('candy', e.spawn.x + rnd(-1, 1), 2.6, e.spawn.z + rnd(-1, 1), 30, true)
  }
  pushToast(`${e.def.name} banished!`, e.def.boss ? '★' : '✦')
}

function hitEnemy(e, dmg, dx, dz) {
  e.hp = Math.max(0, e.hp - dmg)
  e.hitFlash = 0.2
  e.aggro = true
  const d = Math.hypot(dx, dz) || 1
  const push = e.def.boss ? 0.28 : 0.75
  e.pos.x += (dx / d) * push
  e.pos.z += (dz / d) * push
  world.resolveCollisions(e.pos, e.radius * 0.8)
  drawEnemyBar(e)
  e.bar.visible = true
  const p = new THREE.Vector3(e.pos.x, e.pos.y + e.def.barHeight * 0.62, e.pos.z)
  spawnBurst(p, e.def.color, 6, 4.8, 0.35, 0.95)
  spawnRing(new THREE.Vector3(e.pos.x, e.pos.y + 0.25, e.pos.z), e.def.color, 0.5, 2.4, 0.28)
  audio.play('hit')
  if (e.hp <= 0) killEnemy(e)
}

// ─────────────────────────────────────────────────────────────
//  pickups (star shards & candy)
// ─────────────────────────────────────────────────────────────
const pickupSpots = []
const shardGeo = new THREE.OctahedronGeometry(0.28, 0)
const shardGeoCore = new THREE.OctahedronGeometry(0.14, 0)

function makeShardMesh(value = 1) {
  const g = new THREE.Group()
  const color = value >= 2 ? '#ffe27a' : '#ff8bd8'
  const oct = addMesh(g, shardGeo, glowMat(color, 1.9, { roughness: 0.2, metalness: 0.25 }), 0, 0, 0, 0, 0, 0, 1, 1.5, 1)
  addMesh(g, shardGeoCore, glowMat('#fff6cf', 2.2), 0, 0, 0.05, 0, 0, 0, 1, 1.4, 1)
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.03, 6, 20), glowMat(color, 1.7))
  halo.rotation.x = Math.PI / 2
  g.add(halo)
  const gl = makeGlowSprite(color, value >= 2 ? 2.7 : 1.9, 0.55)
  g.add(gl)
  g.userData = { halo, oct, glow: gl }
  return g
}

function spawnPickup(kind, x, y, z, value = 1, temp = false, spot = null, alt = false) {
  const gy = world.groundHeightAt(x, z)
  const baseY = gy + Math.max(0.4, y || 1.15)
  const mesh = kind === 'shard' ? makeShardMesh(value) : buildCandy(alt)
  mesh.position.set(x, baseY, z)
  scene.add(mesh)
  const p = {
    kind, x, z, y: baseY, value, mesh, temp, spot, alt,
    phase: Math.random() * TAU, age: 0, homing: false, collected: false,
  }
  pickups.push(p)
  return p
}

function setupPickups() {
  SHARD_SPOTS.forEach(([x, z, value]) => {
    const spot = { kind: 'shard', x, y: 1.25, z, value, alt: false, timer: 0, active: true }
    pickupSpots.push(spot)
    spawnPickup('shard', x, spot.y, z, value, false, spot, false)
  })
  CANDY_SPOTS.forEach(([x, z], i) => {
    const alt = i % 2 === 1
    const spot = { kind: 'candy', x, y: 1.05, z, value: 32, alt, timer: 0, active: true }
    pickupSpots.push(spot)
    spawnPickup('candy', x, spot.y, z, 32, false, spot, alt)
  })
}

function updatePickupSpots(dt) {
  for (const s of pickupSpots) {
    if (s.active) continue
    s.timer -= dt
    if (s.timer <= 0) {
      s.active = true
      spawnPickup(s.kind, s.x, s.y, s.z, s.value, false, s, s.alt)
    }
  }
}

function collectPickup(p, index) {
  p.collected = true
  if (p.kind === 'shard') {
    addShards(p.value)
    audio.play('pickup')
  } else {
    const healed = healActive(p.value)
    audio.play(healed > 0 ? 'heal' : 'pickup')
    if (healed > 0) pushToast(`Yum! <b>+${Math.round(healed)} HP</b> for ${HERO_INFO[state.activeId].name}.`, '♥')
  }
  spawnBurst(p.mesh.position.clone(), p.kind === 'shard' ? (p.value >= 2 ? '#ffe27a' : '#ff9bd9') : '#ff9ad6', 5, 3.2, 0.35, 0.8)
  if (p.spot) {
    p.spot.active = false
    p.spot.timer = p.kind === 'candy' ? 26 : 15
  }
  scene.remove(p.mesh)
  pickups.splice(index, 1)
}

function updatePickups(dt) {
  updatePickupSpots(dt)
  const canMagnet = state.started && !dialog.active && !state.arcade.active && !state.paused
  const tx = player.pos.x
  const ty = player.pos.y + 1.35
  const tz = player.pos.z
  for (let i = pickups.length - 1; i >= 0; i--) {
    const p = pickups[i]
    p.age += dt
    p.mesh.rotation.y += dt * 1.9
    if (p.mesh.userData && p.mesh.userData.halo) p.mesh.userData.halo.rotation.z += dt * 2.4
    const bob = Math.sin(t * 2.3 + p.phase) * 0.16
    if (p.homing) {
      const dx = tx - p.mesh.position.x
      const dy = ty - p.mesh.position.y
      const dz = tz - p.mesh.position.z
      const d = Math.hypot(dx, dy, dz)
      if (d < 0.85) { collectPickup(p, i); continue }
      const step = Math.min(d, (13 + p.age * 16) * dt)
      p.mesh.position.x += (dx / d) * step
      p.mesh.position.y += (dy / d) * step
      p.mesh.position.z += (dz / d) * step
    } else {
      p.mesh.position.y = p.y + bob
      if (canMagnet) {
        const dx = tx - p.mesh.position.x
        const dz = tz - p.mesh.position.z
        if (dx * dx + dz * dz < 3.4 * 3.4) p.homing = true
      }
      if (p.temp && p.age > 100) {
        scene.remove(p.mesh)
        pickups.splice(i, 1)
      }
    }
  }
}

function healActive(amount) {
  const m = members[state.activeId]
  if (!m) return 0
  const before = m.hp
  m.hp = Math.min(m.maxHp, m.hp + amount)
  if (m.hp !== before) updateHeroHud()
  return m.hp - before
}

// ─────────────────────────────────────────────────────────────
//  combat
// ─────────────────────────────────────────────────────────────
const ATTACK_DUR = 0.4
const projectiles = []
const combat = { comboCount: 0, comboTimer: 0 }
let camShake = 0

function registerHit() {
  combat.comboCount++
  combat.comboTimer = 2.4
  if (combat.comboCount >= 2) {
    comboEl.textContent = `${combat.comboCount} HIT COMBO!`
    comboEl.classList.remove('hidden')
    comboEl.style.animation = 'none'
    void comboEl.offsetWidth
    comboEl.style.animation = ''
  }
}

function updateCombat(dt) {
  if (combat.comboTimer > 0) {
    combat.comboTimer -= dt
    if (combat.comboTimer <= 0) {
      combat.comboCount = 0
      comboEl.classList.add('hidden')
    }
  }
}

function spawnSlash(pos, yaw, color, reach) {
  const g = new THREE.Group()
  g.position.set(pos.x, pos.y + 1.25, pos.z)
  g.rotation.y = yaw
  const geo = new THREE.RingGeometry(reach * 0.3, reach, 22, 1, Math.PI / 2 - 1.05, 2.1)
  const mat = new THREE.MeshBasicMaterial({
    color, transparent: true, opacity: 0.92, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  })
  const m = new THREE.Mesh(geo, mat)
  m.rotation.x = Math.PI / 2 - 0.18
  g.add(m)
  scene.add(g)
  effects.push({ kind: 'slash', obj: g, life: 0.26, maxLife: 0.26, opacity: 0.92 })
}

function performAttack() {
  if (state.mode === 'build' || dialog.active || state.arcade.active || state.paused) return
  if (player.attackCd > 0) return
  const id = state.activeId
  player.attackT = ATTACK_DUR
  player.attackCd = id === 'susie' ? 0.62 : id === 'kris' ? 0.46 : 0.58
  player.attackPending = true
  player.attackSeq = (player.attackSeq || 0) + 1
  if (id === 'ralsei') {
    audio.play('cast')
  } else {
    const sfx = ['slash1', 'slash2', 'slash3']
    audio.play(sfx[(player.attackSeq - 1) % sfx.length])
    const reach = id === 'susie' ? 4.2 : 3.4
    spawnSlash(player.pos, player.yaw, HERO_INFO[id].accent, reach * 0.95)
  }
}

function resolveMeleeHit() {
  const id = state.activeId
  const info = HERO_INFO[id]
  const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw)
  const reach = id === 'susie' ? 4.2 : 3.4
  const dmg = info.damage + Math.floor(combat.comboCount / 3) * 2
  let hitAny = false
  for (const e of enemies) {
    if (!e.alive) continue
    const dx = e.pos.x - player.pos.x
    const dz = e.pos.z - player.pos.z
    const d = Math.hypot(dx, dz)
    if (d > reach + e.radius) continue
    const dot = (dx * fx + dz * fz) / (d || 1)
    if (dot < 0.12 && d > 1.6) continue
    hitEnemy(e, dmg, dx, dz)
    registerHit()
    hitAny = true
  }
  if (hitAny) camShake = Math.max(camShake, 0.14)
}

function castOrb() {
  const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw)
  const mesh = new THREE.Group()
  addMesh(mesh, new THREE.SphereGeometry(0.28, 12, 10), glowMat('#a9ffd6', 2.2), 0, 0, 0, 0, 0, 0, 1, 1, 1.5)
  const ring = addMesh(mesh, new THREE.TorusGeometry(0.44, 0.05, 6, 22), glowMat('#ffb0e6', 1.8), 0, 0, 0, Math.PI / 2, 0, 0)
  const gl = makeGlowSprite('#a9ffd6', 2.8, 0.7)
  mesh.add(gl)
  mesh.position.set(player.pos.x + fx * 1.05, player.pos.y + 2.0, player.pos.z + fz * 1.05)
  scene.add(mesh)
  projectiles.push({
    mesh, spin: ring, vx: fx * 24, vz: fz * 24, life: 1.05,
    dmg: HERO_INFO.ralsei.damage + Math.floor(combat.comboCount / 3) * 2,
  })
  spawnBurst(mesh.position.clone(), '#a9ffd6', 6, 2.5, 0.3, 0.85)
}

function resolveAttack() {
  if (state.activeId === 'ralsei') castOrb()
  else resolveMeleeHit()
}

function updateProjectiles(dt) {
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i]
    p.life -= dt
    p.mesh.position.x += p.vx * dt
    p.mesh.position.z += p.vz * dt
    p.spin.rotation.y += dt * 9
    let dead = p.life <= 0
    if (!dead) {
      for (const e of enemies) {
        if (!e.alive) continue
        const dx = e.pos.x - p.mesh.position.x
        const dz = e.pos.z - p.mesh.position.z
        const rr = e.radius + 1.0
        if (dx * dx + dz * dz < rr * rr) {
          hitEnemy(e, p.dmg, p.vx, p.vz)
          registerHit()
          spawnBurst(p.mesh.position.clone(), '#9effd0', 10, 5, 0.45, 1.1)
          healParty(4)
          dead = true
          break
        }
      }
    }
    if (dead) {
      scene.remove(p.mesh)
      p.mesh.traverse((o) => {
        if (o.isMesh) { o.geometry.dispose(); o.material.dispose() }
      })
      projectiles.splice(i, 1)
    }
  }
}

// ─────────────────────────────────────────────────────────────
//  party, hero state & followers
// ─────────────────────────────────────────────────────────────
function damagePlayer(amount, fromX, fromZ) {
  if (!state.started || dialog.active || state.paused || state.arcade.active || state.mode === 'build') return
  if (player.invuln > 0 || player.dashT > 0) return
  const m = members[state.activeId]
  if (!m || m.hp <= 0) return
  m.hp = Math.max(0, m.hp - amount)
  player.invuln = 0.9
  const dx = player.pos.x - fromX
  const dz = player.pos.z - fromZ
  const d = Math.hypot(dx, dz) || 1
  player.kx += (dx / d) * 8.5
  player.kz += (dz / d) * 8.5
  flashDamage()
  audio.play('hurt')
  camShake = 0.35
  spawnBurst(new THREE.Vector3(player.pos.x, player.pos.y + 1.6, player.pos.z), '#ff6b8f', 8, 5, 0.45, 1.0)
  updateHeroHud()
  if (m.hp <= 0) handleFaint()
}

function handleFaint() {
  const oldId = state.activeId
  const others = HERO_ORDER.filter((id) => id !== oldId && members[id].hp > 0)
  if (others.length) {
    pushToast(`${HERO_INFO[oldId].name} needs a breather — ${HERO_INFO[others[0]].name} steps up!`, '♥')
    doSwitch(others[0], false)
  } else {
    pushToast('The party regroups at the Radiant Plaza...', '✦')
    healParty(999)
    player.invuln = 1.6
    teleportPlayerTo(0, 0.37, 7, Math.PI)
    audio.play('fountain')
  }
}

function doSwitch(id, silent = false) {
  const prev = state.activeId
  if (prev === id) return
  state.activeId = id
  state.switchCd = 0.45
  const rig = rigs[id]
  rig.group.visible = true
  rig.group.position.copy(player.pos)
  rig.group.rotation.y = player.yaw
  state.followerYaw[id] = player.yaw
  state.followerSpeed[id] = 0
  updateHeroHud()
  if (!silent) {
    const info = HERO_INFO[id]
    spawnRing(new THREE.Vector3(player.pos.x, player.pos.y + 0.25, player.pos.z), info.color, 0.6, 3.4, 0.45)
    spawnBurst(new THREE.Vector3(player.pos.x, player.pos.y + 1.7, player.pos.z), info.color, 10, 5, 0.5, 1.1)
    audio.play('confirm')
  }
}

function switchHero(id) {
  if (!state.started || dialog.active || state.arcade.active || state.paused) return
  if (!id || id === state.activeId) return
  if (state.switchCd > 0) return
  const m = members[id]
  if (!m || m.hp <= 0) {
    audio.play('deny')
    pushToast(`${HERO_INFO[id].name} is taking a breather!`, '♥')
    return
  }
  doSwitch(id, false)
}

function switchNextHero() {
  if (!state.started || dialog.active || state.arcade.active || state.paused) return
  const others = HERO_ORDER.filter((id) => id !== state.activeId && members[id].hp > 0)
  if (!others.length) {
    audio.play('deny')
    pushToast('No one else is ready to step in!', '♥')
    return
  }
  switchHero(others[0])
}

function snapFormation() {
  const activeRig = rigs[state.activeId]
  activeRig.group.position.copy(player.pos)
  activeRig.group.rotation.y = player.yaw
  const forward = [Math.sin(player.yaw), Math.cos(player.yaw)]
  const right = [Math.cos(player.yaw), -Math.sin(player.yaw)]
  let idx = 0
  for (const id of HERO_ORDER) {
    if (id === state.activeId) continue
    const side = idx === 0 ? -1 : 1
    const back = 1.9 + idx * 0.35
    const x = player.pos.x - forward[0] * back + right[0] * side * 1.45
    const z = player.pos.z - forward[1] * back + right[1] * side * 1.45
    const v = new THREE.Vector3(x, 0, z)
    world.resolveCollisions(v, 0.45)
    const rig = rigs[id]
    rig.group.position.set(v.x, world.groundHeightAt(v.x, v.z), v.z)
    rig.group.rotation.y = player.yaw
    rig.group.visible = true
    state.followerYaw[id] = player.yaw
    state.followerSpeed[id] = 0
    idx++
  }
}

function teleportPlayerTo(x, y, z, yaw = Math.PI) {
  player.pos.set(x, y, z)
  player.yaw = yaw
  player.vx = 0; player.vz = 0
  player.vy = 0
  player.kx = 0; player.kz = 0
  player.dashT = 0
  player.grounded = true
  player.speed = 0
  camSnap = true
  snapFormation()
}

const _followerVec = new THREE.Vector3()
function updateFollowers(dt) {
  const forward = [Math.sin(player.yaw), Math.cos(player.yaw)]
  const right = [Math.cos(player.yaw), -Math.sin(player.yaw)]
  let idx = 0
  for (const id of HERO_ORDER) {
    if (id === state.activeId) continue
    const side = idx === 0 ? -1 : 1
    const back = 1.9 + idx * 0.35
    const tx = player.pos.x - forward[0] * back + right[0] * side * 1.45
    const tz = player.pos.z - forward[1] * back + right[1] * side * 1.45
    const rig = rigs[id]
    const pos = rig.group.position
    const ox = pos.x, oz = pos.z
    const dx = tx - ox, dz = tz - oz
    const dist = Math.hypot(dx, dz)
    const k = 1 - Math.exp(-dt * (dist > 7 ? 8 : 5.2))
    _followerVec.set(ox + dx * k, 0, oz + dz * k)
    world.resolveCollisions(_followerVec, 0.45)
    pos.x = _followerVec.x
    pos.z = _followerVec.z
    pos.y = world.groundHeightAt(pos.x, pos.z)
    const spd = Math.hypot(pos.x - ox, pos.z - oz) / Math.max(dt, 0.001)
    state.followerSpeed[id] += (Math.min(spd, 13) - state.followerSpeed[id]) * Math.min(1, dt * 10)
    let targetYaw = state.followerYaw[id]
    if (spd > 0.7) targetYaw = Math.atan2(pos.x - ox, pos.z - oz)
    else if (player.speed < 1) targetYaw = player.yaw
    state.followerYaw[id] = lerpAngle(state.followerYaw[id], targetYaw, 1 - Math.exp(-dt * 8))
    rig.group.rotation.y = state.followerYaw[id]
    rig.group.visible = true
    animateHero(rig, t, { speed: state.followerSpeed[id], grounded: true, cheer: player.cheerT > 0 })
    idx++
  }
}

// ─────────────────────────────────────────────────────────────
//  player movement & controls
// ─────────────────────────────────────────────────────────────
function currentMoveVector() {
  let up = 0, rightAmt = 0
  if (keys.has('KeyW') || keys.has('ArrowUp')) up += 1
  if (keys.has('KeyS') || keys.has('ArrowDown')) up -= 1
  if (keys.has('KeyD') || keys.has('ArrowRight')) rightAmt += 1
  if (keys.has('KeyA') || keys.has('ArrowLeft')) rightAmt -= 1
  if (touch.joyId !== null) {
    up -= touch.y
    rightAmt += touch.x
  }
  up = clamp(up, -1, 1)
  rightAmt = clamp(rightAmt, -1, 1)
  const fx = -Math.sin(cam.yaw), fz = -Math.cos(cam.yaw)
  const rx = Math.cos(cam.yaw), rz = -Math.sin(cam.yaw)
  let mx = fx * up + rx * rightAmt
  let mz = fz * up + rz * rightAmt
  const len = Math.hypot(mx, mz)
  if (len > 1) { mx /= len; mz /= len }
  return { x: mx, z: mz, mag: Math.min(1, len) }
}

function tryJump() {
  if (!state.started || dialog.active || state.arcade.active || state.paused || state.mode === 'build') return
  if (!player.grounded || player.jumpCd > 0) return
  player.vy = 9.4
  player.grounded = false
  player.jumpCd = 0.18
  audio.play('jump')
}

function tryDash() {
  if (!state.started || dialog.active || state.arcade.active || state.paused || state.mode === 'build') return
  if (player.dashCd > 0 || player.dashT > 0) return
  const mv = currentMoveVector()
  let dx = mv.x, dz = mv.z
  if (Math.hypot(dx, dz) < 0.15) {
    dx = Math.sin(player.yaw)
    dz = Math.cos(player.yaw)
  } else {
    const l = Math.hypot(dx, dz)
    dx /= l; dz /= l
  }
  player.dashDirX = dx
  player.dashDirZ = dz
  player.dashT = 0.24
  player.dashCd = 0.82
  player.yaw = Math.atan2(dx, dz)
  trailAcc = 0
  audio.play('dash')
  spawnRing(new THREE.Vector3(player.pos.x, player.pos.y + 0.25, player.pos.z), HERO_INFO[state.activeId].accent, 0.5, 2.8, 0.3)
}

function updatePlayer(dt) {
  // timers
  if (player.attackCd > 0) player.attackCd = Math.max(0, player.attackCd - dt)
  if (player.dashCd > 0) player.dashCd = Math.max(0, player.dashCd - dt)
  if (player.jumpCd > 0) player.jumpCd = Math.max(0, player.jumpCd - dt)
  if (player.invuln > 0) player.invuln = Math.max(0, player.invuln - dt)
  if (player.cheerT > 0) player.cheerT = Math.max(0, player.cheerT - dt)
  if (player.switchCd > 0) player.switchCd = Math.max(0, player.switchCd - dt)
  if (player.bounceCd > 0) player.bounceCd = Math.max(0, player.bounceCd - dt)
  if (player.attackT > 0) {
    player.attackT = Math.max(0, player.attackT - dt)
    if (player.attackPending && player.attackT <= ATTACK_DUR * 0.46) {
      player.attackPending = false
      resolveAttack()
    }
    if (player.attackT <= 0) player.attackT = 0
  }

  const canControl = !dialog.active && !state.arcade.active && !state.paused && state.mode !== 'build'
  const mv = canControl ? currentMoveVector() : { x: 0, z: 0, mag: 0 }
  const info = HERO_INFO[state.activeId]
  let speed = info.speed
  if (player.attackT > 0) speed *= 0.55

  let vx = 0, vz = 0
  if (player.dashT > 0) {
    player.dashT = Math.max(0, player.dashT - dt)
    vx = player.dashDirX * 26
    vz = player.dashDirZ * 26
    player.vx = player.dashDirX * 10
    player.vz = player.dashDirZ * 10
    trailAcc -= dt
    if (trailAcc <= 0) { trailAcc = 0.035; spawnDashTrail() }
  } else {
    const accel = 1 - Math.exp(-dt * (mv.mag > 0.05 ? 12 : 9))
    player.vx = (player.vx || 0) + (mv.x * speed * mv.mag - (player.vx || 0)) * accel
    player.vz = (player.vz || 0) + (mv.z * speed * mv.mag - (player.vz || 0)) * accel
    if (mv.mag > 0.08) player.yaw = lerpAngle(player.yaw, Math.atan2(mv.x, mv.z), 1 - Math.exp(-dt * 13))
    vx = player.vx
    vz = player.vz
  }
  vx += player.kx
  vz += player.kz
  player.kx *= Math.exp(-dt * 7)
  player.kz *= Math.exp(-dt * 7)
  if (Math.abs(player.kx) < 0.02) player.kx = 0
  if (Math.abs(player.kz) < 0.02) player.kz = 0

  player.pos.x += vx * dt
  player.pos.z += vz * dt
  world.resolveCollisions(player.pos, 0.55)

  const gy = world.groundHeightAt(player.pos.x, player.pos.z)
  if (player.grounded) {
    player.pos.y = gy
    player.vy = 0
  } else {
    player.vy -= 26 * dt
    player.pos.y += player.vy * dt
    if (player.pos.y <= gy && player.vy <= 0) {
      player.pos.y = gy
      player.vy = 0
      player.grounded = true
    }
  }

  // star bouncer pads
  if (player.bounceCd <= 0) {
    for (const p of placed) {
      if (p.type !== 'bounce') continue
      const dx = player.pos.x - p.x
      const dz = player.pos.z - p.z
      if (dx * dx + dz * dz < 1.15 * 1.15 && player.pos.y <= p.y + 0.65 && player.vy <= 0.6) {
        player.vy = 16.4
        player.grounded = false
        player.pos.y = p.y + 0.12
        player.bounceCd = 0.25
        p.pulse = 1
        audio.play('bounce')
        spawnRing(new THREE.Vector3(p.x, p.y + 0.25, p.z), p.color, 0.6, 3.1, 0.42)
        spawnBurst(new THREE.Vector3(p.x, p.y + 0.7, p.z), p.color, 8, 4.2, 0.5, 1.0)
        break
      }
    }
  }

  player.speed = Math.hypot(vx, vz)

  const rig = rigs[state.activeId]
  rig.group.visible = true
  rig.group.position.copy(player.pos)
  rig.group.rotation.y = player.yaw
  animateHero(rig, t, {
    speed: player.speed,
    grounded: player.grounded,
    vy: player.vy,
    attack: player.attackT > 0 ? 1 - player.attackT / ATTACK_DUR : null,
    cheer: player.cheerT > 0,
  })
}

// ─────────────────────────────────────────────────────────────
//  camera
// ─────────────────────────────────────────────────────────────
const MIN_PITCH = 0.08
const MAX_PITCH = 1.16
const MIN_DIST = 6.5
const MAX_DIST = 22

function updateCamera(dt) {
  if (camSnap) {
    cam.look.set(player.pos.x, player.pos.y + 2.05, player.pos.z)
    camSnap = false
  } else {
    cam.look.x += (player.pos.x - cam.look.x) * (1 - Math.exp(-dt * 9))
    cam.look.y += (player.pos.y + 2.05 - cam.look.y) * (1 - Math.exp(-dt * 4.5))
    cam.look.z += (player.pos.z - cam.look.z) * (1 - Math.exp(-dt * 9))
  }
  const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch)
  camDesired.set(
    cam.look.x + Math.sin(cam.yaw) * cp * cam.dist,
    Math.max(0.7, cam.look.y + sp * cam.dist),
    cam.look.z + Math.cos(cam.yaw) * cp * cam.dist
  )
  // Keep the camera out of the castle facade (the fountain glow fades near the camera instead).
  const blocked = (x, y, z) => x > -37 && x < 37 && z < -54.75 && z > -92 && y < 44
  let camT = 1
  if (blocked(camDesired.x, camDesired.y, camDesired.z)) {
    const ox = camDesired.x - cam.look.x, oy = camDesired.y - cam.look.y, oz = camDesired.z - cam.look.z
    for (let i = 1; i <= 28; i++) {
      const tt = 1 - i / 28
      if (!blocked(cam.look.x + ox * tt, cam.look.y + oy * tt, cam.look.z + oz * tt)) { camT = tt; break }
    }
  }
  camera.position.set(
    cam.look.x + (camDesired.x - cam.look.x) * camT,
    Math.max(0.7, cam.look.y + (camDesired.y - cam.look.y) * camT),
    cam.look.z + (camDesired.z - cam.look.z) * camT
  )
  if (camShake > 0) {
    camShake = Math.max(0, camShake - dt * 1.7)
    const s = camShake * 0.35
    camera.position.x += rnd(-s, s)
    camera.position.y += rnd(-s, s)
    camera.position.z += rnd(-s, s)
  }
  camera.lookAt(cam.look)
}

// ─────────────────────────────────────────────────────────────
//  enemy behaviour
// ─────────────────────────────────────────────────────────────
function updateEnemies(dt) {
  const lockAI = dialog.active || state.arcade.active || state.paused || state.mode === 'build'
  for (const e of enemies) {
    if (!e.alive) {
      e.respawnT -= dt
      if (e.respawnT <= 0) respawnEnemy(e)
      continue
    }
    if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt)
    if (e.attackCd > 0) e.attackCd = Math.max(0, e.attackCd - dt)

    const dx = player.pos.x - e.pos.x
    const dz = player.pos.z - e.pos.z
    const dist = Math.hypot(dx, dz)
    const canAggro = state.started && !lockAI && members[state.activeId].hp > 0
    if (canAggro && dist < (e.def.boss ? 15 : 10.5)) e.aggro = true
    if (dist > 28) e.aggro = false

    const reach = e.radius + 1.25
    let moving = false
    if (e.aggro && canAggro) {
      const yaw = Math.atan2(dx, dz)
      e.rig.group.rotation.y = lerpAngle(e.rig.group.rotation.y, yaw, 1 - Math.exp(-dt * 6))
      if (e.windup > 0) {
        e.windup -= dt
        const wk = 1 - clamp(e.windup / e.windupMax, 0, 1)
        e.rig.visual.rotation.x = -Math.sin(wk * Math.PI * 0.5) * 0.32
        if (e.windup <= 0) {
          e.windup = 0
          const sdx = player.pos.x - e.pos.x
          const sdz = player.pos.z - e.pos.z
          const sd = Math.hypot(sdx, sdz)
          const sreach = e.def.boss ? 5.0 : reach + 1.35
          spawnRing(new THREE.Vector3(e.pos.x, e.pos.y + 0.25, e.pos.z), e.def.color, e.radius * 0.8, sreach, 0.35)
          spawnBurst(new THREE.Vector3(e.pos.x + Math.sin(e.rig.group.rotation.y) * 1.2, e.pos.y + 1.4, e.pos.z + Math.cos(e.rig.group.rotation.y) * 1.2), e.def.color, 7, 4.5, 0.4, 0.95)
          if (sd < sreach) damagePlayer(e.def.damage, e.pos.x, e.pos.z)
          e.attackCd = e.def.boss ? 1.5 : rnd(0.9, 1.4)
          e.rig.visual.rotation.x = 0
        }
      } else if (dist > reach) {
        const sp = e.def.speed
        e.pos.x += (dx / dist) * sp * dt
        e.pos.z += (dz / dist) * sp * dt
        world.resolveCollisions(e.pos, e.radius * 0.7)
        moving = true
      } else if (e.attackCd <= 0) {
        e.windup = e.windupMax = e.def.boss ? 0.62 : 0.42
        spawnRing(new THREE.Vector3(e.pos.x, e.pos.y + 0.22, e.pos.z), e.def.color, e.radius * 0.7, reach + (e.def.boss ? 3.2 : 1.35), e.windup)
      }
    } else {
      e.rig.visual.rotation.x *= Math.exp(-dt * 6)
      const idleYaw = Math.atan2(-e.spawn.x, -e.spawn.z)
      e.rig.group.rotation.y = lerpAngle(e.rig.group.rotation.y, idleYaw, 1 - Math.exp(-dt * 1.4))
      if (e.windup > 0) { e.windup = 0; e.rig.visual.rotation.x = 0 }
    }

    const gy = world.groundHeightAt(e.pos.x, e.pos.z)
    e.pos.y = gy

    const bob = moving
      ? Math.abs(Math.sin(t * (e.def.boss ? 5 : 8) + e.phase)) * 0.16
      : Math.sin(t * 1.8 + e.phase) * 0.08
    e.rig.visual.position.y = bob
    if (e.windup <= 0) e.rig.visual.rotation.z = Math.sin(t * 2.1 + e.phase) * 0.035
    e.rig.visual.scale.setScalar(1 + (e.hitFlash > 0 ? e.hitFlash * 1.25 : 0))

    const parts = e.rig.parts
    if (parts.aura) {
      parts.aura.rotation.y = t * 1.4 + e.phase
      parts.aura.scale.setScalar(1 + Math.sin(t * 3 + e.phase) * 0.06 + (e.windup > 0 ? 0.16 : 0))
    }
    e.rig.visual.traverse((o) => {
      if (o.userData && o.userData.orbit) {
        const oo = o.userData.orbit
        o.position.set(Math.cos(t * oo.speed + e.phase) * oo.radius, oo.y + Math.sin(t * 2 + oo.side) * 0.16, Math.sin(t * oo.speed + e.phase) * oo.radius)
      }
    })
    e.bar.visible = e.def.boss ? true : (e.hp < e.maxHp && (e.aggro || dist < 18))
  }
}

// ─────────────────────────────────────────────────────────────
//  dash trail, world effects & placed items
// ─────────────────────────────────────────────────────────────
function spawnDashTrail() {
  const info = HERO_INFO[state.activeId]
  const s = makeGlowSprite(info.accent, 2.3, 0.5)
  s.position.set(player.pos.x, player.pos.y + 1.45, player.pos.z)
  scene.add(s)
  trail.push({ obj: s, life: 0.26, maxLife: 0.26, opacity: 0.5 })
}

function updateTrail(dt) {
  for (let i = trail.length - 1; i >= 0; i--) {
    const tr = trail[i]
    tr.life -= dt
    if (tr.life <= 0) {
      scene.remove(tr.obj)
      tr.obj.material.dispose()
      trail.splice(i, 1)
      continue
    }
    const k = clamp(tr.life / tr.maxLife, 0, 1)
    tr.obj.material.opacity = tr.opacity * k
    tr.obj.scale.setScalar(2.3 * (1.35 - k * 0.35))
  }
}

function updatePlaced(dt) {
  for (const item of placed) {
    const ud = item.group.userData || {}
    if (item.spin) {
      if (item.type === 'card') {
        item.spin.rotation.y = t * 0.9 + item.seed
        item.spin.position.y = 2.25 + Math.sin(t * 1.6 + item.seed) * 0.12
      } else {
        item.spin.rotation.y = t * 1.2 + item.seed
      }
    } else if (item.type === 'bounce') {
      if (ud.top) ud.top.emissiveIntensity = 0.6 + (0.5 + 0.5 * Math.sin(t * 3.2 + item.seed)) * 0.6 + item.pulse * 1.2
      const glow = ud.glow
      if (glow) glow.material.opacity = 0.3 + 0.15 * Math.sin(t * 3 + item.seed) + item.pulse * 0.4
    } else if (item.type === 'boombox') {
      if (ud.eq) {
        for (let i = 0; i < ud.eq.length; i++) {
          ud.eq[i].scale.y = 0.55 + Math.abs(Math.sin(t * 6 + i * 1.4 + item.seed)) * 1.45
        }
      }
    } else if (item.type === 'crystal') {
      if (ud.glow) ud.glow.material.opacity = 0.42 + 0.14 * Math.sin(t * 2.4 + item.seed)
    } else if (item.type === 'star') {
      if (ud.glow) ud.glow.material.opacity = 0.38 + 0.12 * Math.sin(t * 2.2 + item.seed)
    }
    if (item.pulse > 0) item.pulse = Math.max(0, item.pulse - dt * 3.5)
  }
}

// ─────────────────────────────────────────────────────────────
//  arcade cabinets
// ─────────────────────────────────────────────────────────────
function randomizeArcadeZone() {
  const a = state.arcade
  const w = a.zoneEnd - a.zoneStart
  a.zoneStart = rnd(0.12, 0.88 - w)
  a.zoneEnd = a.zoneStart + w
}

function updateArcadeHud() {
  const a = state.arcade
  ui.arcadeTries.textContent = a.tries
  ui.arcadeHits.textContent = a.hits
  ui.arcadeZone.style.left = (a.zoneStart * 100) + '%'
  ui.arcadeZone.style.width = ((a.zoneEnd - a.zoneStart) * 100) + '%'
  ui.arcadeMarker.style.left = (a.value * 100) + '%'
}

function openArcade(i) {
  if (dialog.active || state.paused) return
  audio.init()
  const c = CABINETS[i]
  const a = state.arcade
  a.active = true
  a.kind = i
  a.phase = 'aim'
  a.speed = c.speed
  a.zoneEnd = (c.zone || 0.22)
  a.zoneStart = 0
  randomizeArcadeZone()
  a.value = rnd(0.05, 0.35)
  a.dir = Math.random() < 0.5 ? -1 : 1
  a.tries = 0
  a.hits = 0
  a.pauseT = 0
  ui.arcadeTitle.textContent = c.title
  ui.arcadeTitle.style.color = c.color
  ui.arcadeDesc.textContent = c.desc
  ui.arcadeResult.textContent = ''
  ui.arcadeResult.className = 'arcade-result'
  ui.arcadeStop.textContent = 'STOP!'
  ui.arcadeStop.disabled = false
  ui.arcade.classList.remove('hidden')
  keys.clear()
  touch.x = 0; touch.y = 0; touch.joyId = null
  if (ui.joyKnob) ui.joyKnob.style.transform = ''
  updateArcadeHud()
  audio.play('talkOpen')
}

function updateArcade(dt) {
  const a = state.arcade
  if (!a.active) return
  if (a.phase === 'aim') {
    a.value += a.dir * a.speed * dt
    if (a.value >= 1) { a.value = 1; a.dir = -1 }
    else if (a.value <= 0) { a.value = 0; a.dir = 1 }
    ui.arcadeMarker.style.left = (a.value * 100) + '%'
  } else if (a.phase === 'result') {
    a.pauseT -= dt
    if (a.pauseT <= 0) {
      if (a.tries >= 3) {
        finishArcade()
      } else {
        a.phase = 'aim'
        a.value = 0
        a.dir = 1
        ui.arcadeResult.textContent = ''
        ui.arcadeResult.className = 'arcade-result'
        ui.arcadeStop.disabled = false
        ui.arcadeMarker.style.left = '0%'
      }
    }
  }
}

function stopArcade() {
  const a = state.arcade
  if (!a.active) return
  if (a.phase === 'done') { openArcade(a.kind); return }
  if (a.phase !== 'aim') return
  const hit = a.value >= a.zoneStart && a.value <= a.zoneEnd
  a.tries++
  if (hit) {
    a.hits++
    addShards(3)
    audio.play('pickup')
    ui.arcadeResult.textContent = 'PERFECT! +3 ✦'
    ui.arcadeResult.className = 'arcade-result good'
    const c = CABINETS[a.kind]
    spawnBurst(new THREE.Vector3(player.pos.x, player.pos.y + 2.2, player.pos.z), c.color, 10, 4, 0.45, 1.0)
  } else {
    audio.play('deny')
    ui.arcadeResult.textContent = a.value < a.zoneStart ? 'Too early!' : 'Too late!'
    ui.arcadeResult.className = 'arcade-result bad'
  }
  ui.arcadeTries.textContent = a.tries
  ui.arcadeHits.textContent = a.hits
  a.phase = 'result'
  a.pauseT = 0.95
  ui.arcadeStop.disabled = true
}

function finishArcade() {
  const a = state.arcade
  a.phase = 'done'
  ui.arcadeStop.disabled = false
  ui.arcadeStop.textContent = 'PLAY AGAIN'
  if (a.hits > 0) {
    const first = !state.flags.arcadeWin
    state.flags.arcadeWin = true
    if (a.hits === 3) {
      addShards(6)
      audio.play('fanfare')
      ui.arcadeResult.textContent = 'JACKPOT! 3/3 — bonus +6 ✦'
      pushToast('Arcade jackpot! <b>+6 ✦</b>', '★')
    } else {
      audio.play('confirm')
      ui.arcadeResult.textContent = `You did it! ${a.hits}/3 hits`
    }
    ui.arcadeResult.className = 'arcade-result good'
    if (first) refreshObjectives()
  } else {
    audio.play('deny')
    ui.arcadeResult.textContent = 'No hits — give it another go!'
    ui.arcadeResult.className = 'arcade-result bad'
  }
}

function closeArcade() {
  const a = state.arcade
  if (!a.active) return
  a.active = false
  a.phase = 'idle'
  ui.arcade.classList.add('hidden')
  audio.play('ui')
  keys.clear()
}

// ─────────────────────────────────────────────────────────────
//  dance floor, regions, prompts
// ─────────────────────────────────────────────────────────────
const DANCE_COLORS = ['#ff5fc6', '#5de9ff', '#ffe36a', '#b58cff']

function updateDance(dt) {
  if (!state.started) return
  const onFloor = Math.abs(player.pos.x) < 4.7 && Math.abs(player.pos.z - 30.9) < 4.7
  const grooving = onFloor && state.mode !== 'build' && !dialog.active && !state.arcade.active && !state.paused && (player.speed > 2.0 || player.cheerT > 0)
  if (grooving) {
    state.danceResetT = 2.4
    state.danceTime += dt
    state.danceNoteT -= dt
    if (state.danceNoteT <= 0) {
      state.danceNoteT = 1.0
      state.danceCombo++
      ui.danceCount.textContent = state.danceCombo
      flashEl(ui.danceCount)
      const col = DANCE_COLORS[state.danceCombo % DANCE_COLORS.length]
      spawnRing(new THREE.Vector3(player.pos.x, player.pos.y + 0.22, player.pos.z), col, 0.5, 2.6, 0.45)
      spawnBurst(new THREE.Vector3(player.pos.x, player.pos.y + 2.2, player.pos.z), col, 5, 3.0, 0.5, 0.9)
      if (state.danceCombo % 5 === 0) audio.play('ui')
      if (state.danceCombo === 5 && !state.flags.dance) {
        state.flags.dance = true
        audio.play('fanfare')
        pushToast('Dance floor unlocked! Groove on!', '♫')
        refreshObjectives()
      }
      if (state.danceCombo > 0 && state.danceCombo % 12 === 0) {
        addShards(1)
        pushToast(`Dance combo x${state.danceCombo}! <b>+1 ✦</b>`, '♫')
      }
    }
  } else if (state.danceResetT > 0) {
    state.danceResetT -= dt
    if (state.danceResetT <= 0) {
      if (state.danceCombo >= 5) pushToast(`Dance combo ended at x${state.danceCombo}.`, '♫')
      state.danceCombo = 0
      state.danceTime = 0
      state.danceNoteT = 0
      ui.danceCount.textContent = '0'
    }
  }
}

function regionAt(x, z) {
  if (z < -49) return 'castle'
  if (Math.hypot(x, z + 35) < 18.5) return 'fountain'
  if (z > 24 && Math.abs(x) < 16) return 'arcade'
  if (x < -16) return 'grove'
  if (x > 16) return 'carnival'
  return 'plaza'
}

function updateRegion() {
  if (!state.started) return
  const key = regionAt(player.pos.x, player.pos.z)
  if (key === state.currentRegion) return
  state.currentRegion = key
  const isNew = !state.visited.has(key)
  state.visited.add(key)
  showLocation(key)
  if (isNew) {
    spawnBurst(new THREE.Vector3(player.pos.x, player.pos.y + 2.2, player.pos.z), REGIONS[key].color, 8, 4.5, 0.6, 1.0)
    refreshObjectives()
  }
}

function hidePrompt() {
  activeTarget = null
  ui.prompt.classList.add('hidden')
}

function updateInteract() {
  if (!state.started || dialog.active || state.paused || state.arcade.active || state.mode === 'build') {
    hidePrompt()
    return
  }
  let best = null
  let bestD = Infinity
  for (const it of interactables) {
    const d = Math.hypot(player.pos.x - it.x, player.pos.z - it.z)
    if (d <= it.r && d < bestD) { best = it; bestD = d }
  }
  activeTarget = best
  if (best) {
    const label = typeof best.label === 'function' ? best.label() : best.label
    if (ui.promptText.textContent !== label) ui.promptText.textContent = label
    ui.prompt.classList.remove('hidden')
  } else {
    ui.prompt.classList.add('hidden')
  }
}

function doInteract() {
  if (!state.started) return
  if (dialog.active) { advanceDialog(); return }
  if (state.arcade.active) {
    if (state.arcade.phase === 'aim' || state.arcade.phase === 'done') stopArcade()
    return
  }
  if (state.paused) return
  if (state.mode === 'build') { placeItem(); return }
  if (activeTarget) activeTarget.action()
}

// ─────────────────────────────────────────────────────────────
//  minimap
// ─────────────────────────────────────────────────────────────
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function updateMinimap(dt) {
  mapAccum += dt
  if (mapAccum < 0.08) return
  mapAccum = 0
  const ctx = ui.minimap.getContext('2d')
  if (!ctx) return
  const W = 320, H = 320, S = 2.55, cx = W / 2, cy = H / 2 + 8
  const X = (x) => cx + x * S
  const Y = (z) => cy + z * S
  ctx.clearRect(0, 0, W, H)
  const bg = ctx.createRadialGradient(cx, cy, 20, cx, cy, 162)
  bg.addColorStop(0, '#24145f')
  bg.addColorStop(1, '#0b0626')
  ctx.fillStyle = bg
  ctx.beginPath(); ctx.arc(cx, cy, 158, 0, TAU); ctx.fill()

  ctx.save()
  ctx.beginPath(); ctx.arc(cx, cy, 156, 0, TAU); ctx.clip()

  // paths
  ctx.strokeStyle = 'rgba(165,145,255,0.22)'
  ctx.lineWidth = 5
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(X(0), Y(2)); ctx.lineTo(X(0), Y(-26))
  ctx.moveTo(X(0), Y(2)); ctx.lineTo(X(0), Y(25))
  ctx.moveTo(X(-24), Y(2)); ctx.lineTo(X(24), Y(2))
  ctx.stroke()

  // region blobs
  const blob = (x, z, r, fill, stroke) => {
    ctx.beginPath(); ctx.arc(X(x), Y(z), r * S, 0, TAU)
    ctx.fillStyle = fill; ctx.fill()
    ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke()
  }
  blob(0, 2, 9, 'rgba(255,110,203,0.10)', 'rgba(255,110,203,0.45)')
  blob(0, -35, 10.4, 'rgba(90,230,255,0.14)', 'rgba(90,230,255,0.55)')
  blob(-29, 1, 8.2, 'rgba(120,255,210,0.10)', 'rgba(120,255,210,0.42)')
  blob(30, 3, 8.8, 'rgba(255,210,110,0.10)', 'rgba(255,210,110,0.45)')

  // arcade pad + castle
  ctx.fillStyle = 'rgba(255,90,200,0.13)'
  ctx.strokeStyle = 'rgba(255,90,200,0.5)'
  ctx.lineWidth = 1.5
  roundRect(ctx, X(-13.5), Y(25.5), 27 * S, 17 * S, 5); ctx.fill(); ctx.stroke()
  ctx.fillStyle = 'rgba(170,130,255,0.18)'
  ctx.strokeStyle = 'rgba(170,130,255,0.55)'
  roundRect(ctx, X(-16), Y(-58), 32 * S, 10 * S, 4); ctx.fill(); ctx.stroke()

  // labels
  ctx.fillStyle = 'rgba(255,225,170,0.72)'
  ctx.font = '700 9px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('CASTLE', X(0), Y(-57.2))
  ctx.fillText('FOUNTAIN', X(0), Y(-30.4))
  ctx.fillText('ARCADE', X(0), Y(40.9))
  ctx.fillText('GROVE', X(-29), Y(8.6))
  ctx.fillText('CARNIVAL', X(30), Y(11.6))

  // placed creations
  for (const p of placed) {
    ctx.fillStyle = p.color
    ctx.beginPath(); ctx.arc(X(p.x), Y(p.z), 2.2, 0, TAU); ctx.fill()
  }
  // pickups
  for (const p of pickups) {
    ctx.fillStyle = p.kind === 'candy' ? '#ff9ad6' : '#ffe27a'
    ctx.beginPath(); ctx.arc(X(p.mesh.position.x), Y(p.mesh.position.z), p.kind === 'candy' ? 2.5 : 1.7, 0, TAU); ctx.fill()
  }
  // npcs
  for (const n of npcs) {
    ctx.fillStyle = n.id === 'lancer' ? '#6ec0ff' : n.id === 'rouxls' ? '#ffd36e' : '#ff9ad6'
    ctx.beginPath(); ctx.arc(X(n.x), Y(n.z), 3, 0, TAU); ctx.fill()
  }
  // enemies
  for (const e of enemies) {
    if (!e.alive) continue
    const ex = X(e.spawn.x), ez = Y(e.spawn.z)
    ctx.fillStyle = '#ff5b7f'
    ctx.beginPath(); ctx.arc(ex, ez, e.def.boss ? 4.5 : 2.8, 0, TAU); ctx.fill()
    if (e.def.boss) {
      ctx.strokeStyle = 'rgba(255,220,120,0.9)'
      ctx.lineWidth = 1.5
      ctx.beginPath(); ctx.arc(ex, ez, 6.8, 0, TAU); ctx.stroke()
    }
  }
  // player arrow
  const px = X(player.pos.x), pz = Y(player.pos.z)
  const yaw = player.yaw
  const fx = Math.sin(yaw), fz = Math.cos(yaw)
  const rx = Math.cos(yaw), rz = -Math.sin(yaw)
  ctx.save()
  ctx.translate(px, pz)
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'
  ctx.lineWidth = 1.5
  ctx.beginPath(); ctx.arc(0, 0, 7.5 + Math.sin(t * 4) * 1.5, 0, TAU); ctx.stroke()
  ctx.shadowColor = '#ffe27a'
  ctx.shadowBlur = 12
  ctx.fillStyle = '#fff6cc'
  ctx.beginPath()
  ctx.moveTo(fx * 8.5, fz * 8.5)
  ctx.lineTo(-fx * 5 + rx * 4.8, -fz * 5 + rz * 4.8)
  ctx.lineTo(-fx * 2.5, -fz * 2.5)
  ctx.lineTo(-fx * 5 - rx * 4.8, -fz * 5 - rz * 4.8)
  ctx.closePath(); ctx.fill()
  ctx.restore()
  ctx.restore()

  ctx.strokeStyle = 'rgba(180,150,255,0.55)'
  ctx.lineWidth = 2
  ctx.beginPath(); ctx.arc(cx, cy, 157, 0, TAU); ctx.stroke()
}

// ─────────────────────────────────────────────────────────────
//  build mode
// ─────────────────────────────────────────────────────────────
const buildState = { ghostRing: null }
const buildPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)
const BUILD_ICON_BY_ID = { star: '★', tree: '♣', card: '♠', crystal: '◆', boombox: '♫', bounce: '⤒' }

function currentBuildType() { return BUILD_TYPES[state.buildIndex % BUILD_TYPES.length] }
function currentBuildColor() { return BUILD_COLORS[state.colorIndex % BUILD_COLORS.length] }

function buildPanelUI() {
  ui.buildItems.innerHTML = BUILD_TYPES.map((bt, i) =>
    `<button class="build-item${i === state.buildIndex ? ' selected' : ''}" data-idx="${i}" type="button" title="${bt.name} — ${bt.desc}">${BUILD_ICON[bt.icon] || BUILD_ICON_BY_ID[bt.id] || '★'}</button>`
  ).join('')
  ui.buildColors.innerHTML = BUILD_COLORS.map((c, i) =>
    `<button class="swatch${i === state.colorIndex ? ' selected' : ''}" data-idx="${i}" type="button" style="--sw:${c}" aria-label="Colour ${i + 1}"></button>`
  ).join('')
  ui.buildTypeLabel.textContent = currentBuildType().name
}

function getGhostRing() {
  if (!buildState.ghostRing) {
    const mat = new THREE.MeshBasicMaterial({
      color: '#7dffb0', transparent: true, opacity: 0.9, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    })
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 48), mat)
    ring.rotation.x = -Math.PI / 2
    ring.visible = false
    scene.add(ring)
    buildState.ghostRing = ring
  }
  return buildState.ghostRing
}

function makeGhost() {
  if (ghost) scene.remove(ghost)
  const type = currentBuildType()
  ghost = buildBuildItem(type.id, currentBuildColor(), state.variant)
  ghost.traverse((o) => {
    if (o.isMesh) {
      o.material = o.material.clone()
      o.material.transparent = true
      o.material.opacity = 0.55
      o.material.depthWrite = false
      o.castShadow = false
      o.receiveShadow = false
    } else if (o.isSprite) {
      o.material = o.material.clone()
      o.material.opacity = 0.32
    }
  })
  ghost.visible = false
  scene.add(ghost)
  const ring = getGhostRing()
  ring.visible = false
}

function computeGhostValid(x, z, r) {
  if (!state.started) return false
  const b = world.bounds
  if (x < b.minX + r + 0.6 || x > b.maxX - r - 0.6 || z < b.minZ + r + 0.6 || z > b.maxZ - r - 0.6) return false
  if (Math.hypot(x - player.pos.x, z - player.pos.z) < r + 0.95) return false
  for (const c of world.colliders) {
    if (c.type === 'circle') {
      if (Math.hypot(x - c.x, z - c.z) < c.r + r + 0.12) return false
    } else {
      const cx = clamp(x, c.minX, c.maxX)
      const cz = clamp(z, c.minZ, c.maxZ)
      if (Math.hypot(x - cx, z - cz) < r + 0.1) return false
    }
  }
  for (const p of placed) {
    if (Math.hypot(x - p.x, z - p.z) < r + p.r + 0.04) return false
  }
  return true
}

function applyGhostTransform() {
  if (!ghost) return
  const type = currentBuildType()
  const r = BUILD_RADIUS[type.id] || 0.9
  const b = world.bounds
  ghostPos.x = clamp(ghostPos.x, b.minX + r + 0.6, b.maxX - r - 0.6)
  ghostPos.z = clamp(ghostPos.z, b.minZ + r + 0.6, b.maxZ - r - 0.6)
  const gy = world.groundHeightAt(ghostPos.x, ghostPos.z)
  ghost.position.set(ghostPos.x, gy, ghostPos.z)
  ghost.rotation.y = Math.atan2(camera.position.x - ghostPos.x, camera.position.z - ghostPos.z)
  ghost.visible = state.mode === 'build'
  ghostValid = computeGhostValid(ghostPos.x, ghostPos.z, r)
  const ring = getGhostRing()
  ring.position.set(ghostPos.x, gy + 0.06, ghostPos.z)
  ring.scale.setScalar(r)
  ring.material.color.set(ghostValid ? '#7dffb0' : '#ff6b7f')
  ring.visible = state.mode === 'build'
}

function setGhostDefault() {
  const r = BUILD_RADIUS[currentBuildType().id] || 0.9
  const d = 2.8 + r
  // Try a few comfortable spots around the hero so the ghost lands somewhere valid.
  const offsets = [0, 0.55, -0.55, 1.1, -1.1, 1.65, -1.65, Math.PI]
  for (const mul of [1, 1.45]) {
    for (const off of offsets) {
      const a = player.yaw + off
      ghostPos.set(player.pos.x + Math.sin(a) * d * mul, 0, player.pos.z + Math.cos(a) * d * mul)
      applyGhostTransform()
      if (ghostValid) return
    }
  }
  const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw)
  ghostPos.set(player.pos.x + fx * d, 0, player.pos.z + fz * d)
  applyGhostTransform()
}

function updateGhostFromPointer() {
  if (!ghost) return false
  const rect = canvas.getBoundingClientRect()
  mouseNDC.x = ((pointer.clientX - rect.left) / rect.width) * 2 - 1
  mouseNDC.y = -((pointer.clientY - rect.top) / rect.height) * 2 + 1
  raycaster.setFromCamera(mouseNDC, camera)
  // try the plaza dais first, then the main ground plane
  buildPlane.constant = -0.37
  let hit = raycaster.ray.intersectPlane(buildPlane, tmpHit)
  if (!hit || tmpHit.x * tmpHit.x + tmpHit.z * tmpHit.z > 9.05 * 9.05) {
    buildPlane.constant = 0
    hit = raycaster.ray.intersectPlane(buildPlane, tmpHit)
  }
  if (!hit) return false
  ghostPos.set(tmpHit.x, 0, tmpHit.z)
  applyGhostTransform()
  return true
}

function toggleBuild(force) {
  if (!state.started || dialog.active || state.arcade.active || state.paused) return
  const want = typeof force === 'boolean' ? force : state.mode !== 'build'
  if (want === (state.mode === 'build')) return
  if (want) {
    state.mode = 'build'
    document.body.classList.add('building')
    ui.buildPanel.classList.remove('hidden')
    hidePrompt()
    keys.clear()
    touch.x = 0; touch.y = 0; touch.joyId = null
    if (ui.joyKnob) ui.joyKnob.style.transform = ''
    buildPanelUI()
    if (!ghost) makeGhost()
    else ghost.visible = true
    pointer.clientX = window.innerWidth / 2
    pointer.clientY = window.innerHeight / 2
    if (pointerInside && pointer.hasMouse) updateGhostFromPointer()
    else setGhostDefault()
    applyGhostTransform()
    audio.play('talkOpen')
  } else {
    state.mode = 'play'
    document.body.classList.remove('building')
    ui.buildPanel.classList.add('hidden')
    if (ghost) ghost.visible = false
    if (buildState.ghostRing) buildState.ghostRing.visible = false
    ghostValid = false
    keys.clear()
    audio.play('ui')
  }
}

function cycleBuild(dir) {
  if (state.mode !== 'build') return
  state.buildIndex = (state.buildIndex + dir + BUILD_TYPES.length) % BUILD_TYPES.length
  makeGhost()
  buildPanelUI()
  applyGhostTransform()
  audio.play('ui')
}

function cycleColor(dir) {
  if (state.mode !== 'build') return
  state.colorIndex = (state.colorIndex + dir + BUILD_COLORS.length) % BUILD_COLORS.length
  makeGhost()
  buildPanelUI()
  applyGhostTransform()
  audio.play('ui')
}

function placeItem() {
  if (state.mode !== 'build' || !ghost) return
  applyGhostTransform()
  const type = currentBuildType()
  const color = currentBuildColor()
  const r = BUILD_RADIUS[type.id] || 0.9
  if (!ghostValid) {
    audio.play('deny')
    pushToast("Can't build there — find a little more room!", '▣')
    return
  }
  if (placed.length >= BUILD_LIMIT) {
    audio.play('deny')
    pushToast(`Build limit reached (${BUILD_LIMIT}). Remove something first!`, '▣')
    return
  }
  const gy = world.groundHeightAt(ghostPos.x, ghostPos.z)
  const group = buildBuildItem(type.id, color, state.variant)
  group.position.set(ghostPos.x, gy, ghostPos.z)
  group.rotation.y = ghost.rotation.y
  scene.add(group)
  let collider = null
  if (type.id !== 'bounce') {
    collider = { type: 'circle', x: ghostPos.x, z: ghostPos.z, r: Math.max(0.55, r * 0.78), build: true }
    world.colliders.push(collider)
  }
  const item = {
    group, type: type.id, color, x: ghostPos.x, z: ghostPos.z, y: gy, r,
    collider, spin: group.userData.spin || null, pulse: 0, seed: Math.random() * 6,
  }
  placed.push(item)
  state.placedTotal++
  state.variant = (state.variant + 1) % 4
  updateStatsHud()
  flashEl(ui.buildCount)
  audio.play('place')
  spawnRing(new THREE.Vector3(ghostPos.x, gy + 0.15, ghostPos.z), color, 0.5, r * 2.4, 0.45)
  spawnBurst(new THREE.Vector3(ghostPos.x, gy + 1.2, ghostPos.z), color, 10, 4.2, 0.5, 1.1)
  refreshObjectives()
  setGhostDefault()
}

function removePlacedItem(item) {
  scene.remove(item.group)
  if (item.collider) {
    const idx = world.colliders.indexOf(item.collider)
    if (idx >= 0) world.colliders.splice(idx, 1)
  }
  spawnRing(new THREE.Vector3(item.x, item.y + 0.15, item.z), item.color, item.r * 1.6, 0.4, 0.35)
  spawnBurst(new THREE.Vector3(item.x, item.y + 0.9, item.z), item.color, 6, 3.2, 0.4, 0.9)
  audio.play('remove')
}

function undoBuild() {
  if (state.mode !== 'build') return
  const item = placed.pop()
  if (!item) { audio.play('deny'); return }
  removePlacedItem(item)
  pushToast('Last creation undone.', '▣')
  applyGhostTransform()
}

function removeNearestBuild() {
  if (state.mode !== 'build') return
  const useGhost = pointerInside && pointer.hasMouse
  const cx = useGhost ? ghostPos.x : player.pos.x
  const cz = useGhost ? ghostPos.z : player.pos.z
  const maxD = useGhost ? 2.8 : 4.2
  let best = null, bestD = Infinity
  for (const p of placed) {
    const d = Math.hypot(p.x - cx, p.z - cz)
    if (d < bestD) { bestD = d; best = p }
  }
  if (!best || bestD > maxD) {
    audio.play('deny')
    pushToast('No creation close enough to remove.', '▣')
    return
  }
  const idx = placed.indexOf(best)
  if (idx >= 0) placed.splice(idx, 1)
  removePlacedItem(best)
  applyGhostTransform()
}

// ─────────────────────────────────────────────────────────────
//  menu, pause, toasts & sound wiring
// ─────────────────────────────────────────────────────────────
let menuT = 0
let introQueued = false

function updateMenuCamera() {
  const a = menuT * 0.055
  camera.position.set(Math.sin(a) * 26, 12.5 + Math.sin(menuT * 0.16) * 1.3, 8 + Math.cos(a) * 26)
  camera.lookAt(0, 6.4, -10)
}

function placeMenuRigs(instant = false, dt = 0.016) {
  const order = [state.menuHero, ...HERO_ORDER.filter((id) => id !== state.menuHero)]
  order.forEach((id, i) => {
    const rig = rigs[id]
    const tx = i === 0 ? 0 : (i === 1 ? -2.3 : 2.3)
    const tz = i === 0 ? 4.8 : 7.1
    const ty = world.groundHeightAt(tx, tz)
    const g = rig.group
    if (instant) {
      g.position.set(tx, ty, tz)
    } else {
      const k = 1 - Math.exp(-dt * 3.5)
      g.position.x += (tx - g.position.x) * k
      g.position.z += (tz - g.position.z) * k
      g.position.y = ty
    }
    const dx = camera.position.x - g.position.x
    const dz = camera.position.z - g.position.z
    const face = Math.atan2(dx, dz) + (i === 0 ? 0 : i === 1 ? 0.22 : -0.22)
    if (instant) g.rotation.y = face
    else g.rotation.y = lerpAngle(g.rotation.y, face, 1 - Math.exp(-dt * 2.6))
    g.visible = true
    animateHero(rig, t, {
      speed: 0, grounded: true,
      cheer: i === 0 && Math.sin(menuT * 0.85) > 0.93,
    })
  })
}

function updateMenuScene(dt) {
  menuT += dt
  updateMenuCamera()
  placeMenuRigs(false, dt)
  updateNPCs(dt)
  updateEffects(dt)
}

function selectMenuHero(id) {
  if (state.started || !HERO_INFO[id]) return
  state.menuHero = id
  state.activeId = id
  updateMenuSelection()
  updateHeroHud()
  audio.init()
  audio.play('ui')
}

function startGame() {
  if (state.started) return
  state.started = true
  state.paused = false
  state.mode = 'play'
  state.activeId = state.menuHero
  document.body.classList.remove('paused', 'building', 'talking')
  document.body.classList.add('playing')
  ui.menu.classList.add('hidden')
  ui.hud.setAttribute('aria-hidden', 'false')
  audio.init()
  audio.startMusic()
  audio.play('start')
  cam.yaw = 0
  cam.pitch = 0.38
  cam.dist = 13.5
  camSnap = true
  updateHeroHud()
  updateStatsHud()
  updateSoundButtons()
  teleportPlayerTo(0, 0.37, 7, Math.PI)
  updateCamera(0.016)
  refreshObjectives(false)
  state.currentRegion = null
  updateRegion()
  updateInteract()
  for (const e of enemies) e.aggro = false
  if (!introQueued) {
    introQueued = true
    window.setTimeout(showIntroDialog, 620)
  }
}

function showIntroDialog() {
  if (!state.started) return
  if (state.paused || state.arcade.active || dialog.active) {
    window.setTimeout(showIntroDialog, 500)
    return
  }
  say([
    { speaker: 'NARRATOR', color: '#ffd76a', text: 'The Fountain of Wishes hums across the dark world, and its light has chosen you.' },
    { speaker: 'NARRATOR', color: '#ffd76a', text: 'Follow the glowing paths: befriend the locals, banish rowdy shadows with F, complete your Wish List — and press B whenever you want to build something wonderful.' },
  ])
}

function togglePause(force) {
  if (!state.started || state.arcade.active) return
  if (dialog.active) return
  const next = typeof force === 'boolean' ? force : !state.paused
  if (next === state.paused) return
  if (next && state.mode === 'build') toggleBuild(false)
  state.paused = next
  document.body.classList.toggle('paused', next)
  ui.pause.classList.toggle('hidden', !next)
  keys.clear()
  touch.x = 0; touch.y = 0; touch.joyId = null
  if (ui.joyKnob) ui.joyKnob.style.transform = ''
  audio.play('ui')
}

function returnToPlaza() {
  teleportPlayerTo(0, 0.37, 7, Math.PI)
  state.currentRegion = null
  updateRegion()
  togglePause(false)
  pushToast('Returned to the Radiant Plaza.', '✦')
  audio.play('confirm')
}

// ─────────────────────────────────────────────────────────────
//  input: keyboard, pointer, touch
// ─────────────────────────────────────────────────────────────
const pointer = {
  down: false, id: null, button: 0, type: 'mouse', x: 0, y: 0, lastX: 0, lastY: 0,
  moved: false, clientX: window.innerWidth / 2, clientY: window.innerHeight / 2, hasMouse: false,
}

function markTouch() {
  if (!document.body.classList.contains('touch')) document.body.classList.add('touch')
}

function updateJoy(e) {
  const rect = ui.joyBase.getBoundingClientRect()
  const cx = rect.left + rect.width / 2
  const cy = rect.top + rect.height / 2
  let dx = e.clientX - cx
  let dy = e.clientY - cy
  const max = rect.width * 0.34
  const len = Math.hypot(dx, dy)
  if (len > max) { dx = (dx / len) * max; dy = (dy / len) * max }
  touch.x = dx / max
  touch.y = dy / max
  ui.joyKnob.style.transform = `translate(${dx}px, ${dy}px)`
}

function releaseJoy(e) {
  if (touch.joyId !== e.pointerId) return
  touch.joyId = null
  touch.x = 0
  touch.y = 0
  ui.joyKnob.style.transform = ''
}

function setupEvents() {
  // menu
  document.querySelectorAll('.hero-pick').forEach((btn) => {
    btn.addEventListener('click', () => selectMenuHero(btn.dataset.hero))
  })
  ui.startBtn.addEventListener('click', startGame)

  // HUD chips & blocks
  ui.btnMusic.addEventListener('click', () => toggleMusic())
  ui.btnSfx.addEventListener('click', () => toggleSfx())
  ui.btnHelp.addEventListener('click', () => togglePause(true))
  ui.questToggle.addEventListener('click', () => {
    const collapsed = ui.questPanel.classList.toggle('collapsed')
    ui.questToggle.textContent = collapsed ? '+' : '–'
    audio.init()
    audio.play('ui')
  })
  ui.partyPips.addEventListener('click', (e) => {
    const pip = e.target.closest('.pip')
    if (pip && pip.dataset.hero) switchHero(pip.dataset.hero)
  })
  ui.prompt.addEventListener('click', () => doInteract())
  ui.dialog.addEventListener('click', () => { if (dialog.active) advanceDialog() })

  // pause menu
  ui.pauseResume.addEventListener('click', () => togglePause(false))
  ui.pauseMusic.addEventListener('click', () => toggleMusic())
  ui.pauseSfx.addEventListener('click', () => toggleSfx())
  ui.pauseHome.addEventListener('click', returnToPlaza)

  // arcade
  ui.arcadeStop.addEventListener('click', stopArcade)
  ui.arcadeClose.addEventListener('click', closeArcade)

  // build panel
  ui.buildPrev.addEventListener('click', () => cycleBuild(-1))
  ui.buildNext.addEventListener('click', () => cycleBuild(1))
  ui.buildItems.addEventListener('click', (e) => {
    const btn = e.target.closest('.build-item')
    if (!btn || state.mode !== 'build') return
    state.buildIndex = Number(btn.dataset.idx) || 0
    makeGhost()
    buildPanelUI()
    applyGhostTransform()
    audio.play('ui')
  })
  ui.buildColors.addEventListener('click', (e) => {
    const btn = e.target.closest('.swatch')
    if (!btn || state.mode !== 'build') return
    state.colorIndex = Number(btn.dataset.idx) || 0
    makeGhost()
    buildPanelUI()
    applyGhostTransform()
    audio.play('ui')
  })
  ui.buildPlace.addEventListener('click', placeItem)
  ui.buildUndo.addEventListener('click', undoBuild)
  ui.buildExit.addEventListener('click', () => toggleBuild(false))

  // keyboard
  window.addEventListener('keydown', (e) => {
    const code = e.code
    const movement = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']
    if (movement.includes(code)) keys.add(code)
    if (e.repeat) return

    if (code === 'Tab') {
      if (state.started && state.mode === 'build') { e.preventDefault(); cycleBuild(e.shiftKey ? -1 : 1) }
      return
    }
    if (code === 'Space' && state.started && !state.paused) e.preventDefault()
    if ((code === 'ArrowUp' || code === 'ArrowDown' || code === 'ArrowLeft' || code === 'ArrowRight') && state.started) e.preventDefault()

    if (!state.started) {
      if (code === 'Enter' || code === 'Space') { e.preventDefault(); startGame() }
      else if (code === 'Digit1') selectMenuHero('kris')
      else if (code === 'Digit2') selectMenuHero('susie')
      else if (code === 'Digit3') selectMenuHero('ralsei')
      return
    }

    if (code === 'Escape') {
      if (state.arcade.active) { closeArcade(); return }
      if (dialog.active) { closeDialog(); return }
      if (state.mode === 'build') { toggleBuild(false); return }
      togglePause()
      return
    }
    if (code === 'KeyM') { toggleMusic(); return }
    if (code === 'KeyN') { toggleSfx(); return }
    if (state.paused) return
    if (state.arcade.active) {
      if (code === 'Space' || code === 'KeyE' || code === 'Enter') {
        if (state.arcade.phase === 'aim' || state.arcade.phase === 'done') stopArcade()
      }
      return
    }
    if (dialog.active) {
      if (code === 'KeyE' || code === 'Space' || code === 'Enter') advanceDialog()
      return
    }
    if (code === 'KeyB') { toggleBuild(); return }
    if (code === 'KeyQ') { switchNextHero(); return }
    if (code === 'KeyF') { performAttack(); return }
    if (code === 'KeyE' || code === 'Enter') { doInteract(); return }
    if (code === 'Space') { tryJump(); return }
    if (code === 'ShiftLeft' || code === 'ShiftRight') { tryDash(); return }
    if (state.mode === 'build') {
      if (code === 'KeyR') cycleBuild(1)
      else if (code === 'KeyC') cycleColor(1)
      else if (code === 'KeyX' || code === 'Delete' || code === 'Backspace') removeNearestBuild()
      else if (code === 'KeyU') undoBuild()
      else if (code === 'Digit1' || code === 'Digit2' || code === 'Digit3' || code === 'Digit4' || code === 'Digit5' || code === 'Digit6') {
        state.buildIndex = Math.min(BUILD_TYPES.length - 1, Number(code.slice(5)) - 1)
        makeGhost()
        buildPanelUI()
        applyGhostTransform()
      }
    }
  })
  window.addEventListener('keyup', (e) => { keys.delete(e.code) })
  window.addEventListener('blur', () => {
    keys.clear()
    pointer.down = false
    touch.joyId = null
    touch.x = 0; touch.y = 0
  })

  // canvas pointer controls
  canvas.addEventListener('contextmenu', (e) => e.preventDefault())
  canvas.addEventListener('pointerdown', (e) => {
    if (!state.started) return
    if (e.pointerType === 'mouse') pointer.hasMouse = true
    else { markTouch(); pointer.hasMouse = false }
    pointerInside = true
    pointer.down = true
    pointer.id = e.pointerId
    pointer.button = e.button
    pointer.type = e.pointerType
    pointer.x = e.clientX; pointer.y = e.clientY
    pointer.lastX = e.clientX; pointer.lastY = e.clientY
    pointer.clientX = e.clientX; pointer.clientY = e.clientY
    pointer.moved = false
    try { canvas.setPointerCapture(e.pointerId) } catch (err) { /* noop */ }
    if (state.mode === 'build' && !state.paused && !state.arcade.active) {
      if (e.pointerType === 'mouse' && e.button === 0) updateGhostFromPointer()
    }
  })
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') {
      pointer.hasMouse = true
      pointerInside = true
      pointer.clientX = e.clientX
      pointer.clientY = e.clientY
      if (state.started && state.mode === 'build' && !state.paused && !state.arcade.active) updateGhostFromPointer()
    } else if (e.buttons) {
      markTouch()
    }
    if (!pointer.down || e.pointerId !== pointer.id) return
    const dx = e.clientX - pointer.lastX
    const dy = e.clientY - pointer.lastY
    pointer.lastX = e.clientX
    pointer.lastY = e.clientY
    if (!pointer.moved && Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y) > 7) pointer.moved = true
    const building = state.mode === 'build'
    let orbit = true
    if (building) {
      if (pointer.type === 'mouse') orbit = pointer.button !== 0 || pointer.moved
      else orbit = pointer.moved
    }
    if (orbit && state.started && !state.paused && !state.arcade.active) {
      cam.yaw -= dx * 0.0055
      cam.pitch = clamp(cam.pitch + dy * 0.004, MIN_PITCH, MAX_PITCH)
    }
  })
  const endPointer = (e) => {
    if (!pointer.down || e.pointerId !== pointer.id) return
    const wasClick = !pointer.moved
    const btn = pointer.button
    const ptype = pointer.type
    pointer.down = false
    pointer.id = null
    if (state.started && !state.paused && !state.arcade.active && state.mode === 'build' && wasClick) {
      if (ptype === 'mouse' && btn !== 0) return
      pointer.clientX = e.clientX
      pointer.clientY = e.clientY
      updateGhostFromPointer()
      placeItem()
    }
  }
  canvas.addEventListener('pointerup', endPointer)
  canvas.addEventListener('pointercancel', () => { pointer.down = false; pointer.id = null })
  canvas.addEventListener('pointerleave', () => { if (!pointer.down) pointerInside = false })
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault()
    if (state.started && !state.paused && !state.arcade.active) {
      cam.dist = clamp(cam.dist + e.deltaY * 0.012, MIN_DIST, MAX_DIST)
    }
  }, { passive: false })

  // virtual joystick
  ui.joyBase.addEventListener('pointerdown', (e) => {
    if (!state.started || state.paused || state.arcade.active) return
    e.preventDefault()
    markTouch()
    touch.joyId = e.pointerId
    try { ui.joyBase.setPointerCapture(e.pointerId) } catch (err) { /* noop */ }
    updateJoy(e)
  })
  ui.joyBase.addEventListener('pointermove', (e) => {
    if (touch.joyId === e.pointerId) updateJoy(e)
  })
  ui.joyBase.addEventListener('pointerup', releaseJoy)
  ui.joyBase.addEventListener('pointercancel', releaseJoy)

  // touch action buttons
  document.querySelectorAll('.tbtn').forEach((btn) => {
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault()
      if (!state.started) return
      markTouch()
      const act = btn.dataset.act
      if (dialog.active) {
        if (act === 'interact' || act === 'attack' || act === 'jump') advanceDialog()
        return
      }
      if (state.arcade.active) {
        if (act === 'interact' || act === 'attack' || act === 'jump') {
          if (state.arcade.phase === 'aim' || state.arcade.phase === 'done') stopArcade()
        }
        return
      }
      if (state.paused) return
      if (act === 'attack') performAttack()
      else if (act === 'jump') tryJump()
      else if (act === 'dash') tryDash()
      else if (act === 'build') toggleBuild()
      else if (act === 'swap') switchNextHero()
      else if (act === 'interact') doInteract()
    })
    btn.addEventListener('contextmenu', (e) => e.preventDefault())
  })

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
  })
}

// ─────────────────────────────────────────────────────────────
//  main loop & boot
// ─────────────────────────────────────────────────────────────
function tick(dt) {
  if (!state.started) {
    updateMenuScene(dt)
    world.update(dt, t, { camera, playerPos: player.pos })
    return
  }
  if (state.paused) return

  if (state.arcade.active) updateArcade(dt)
  if (dialog.active) updateDialog(dt)

  updateCombat(dt)
  updatePlayer(dt)
  updateFollowers(dt)
  updateEnemies(dt)
  updateProjectiles(dt)
  updatePickups(dt)
  updatePlaced(dt)
  updateEffects(dt)
  updateTrail(dt)
  updateNPCs(dt)
  updateDance(dt)
  updateRegion()
  updateInteract()
  updateToasts(dt)
  updateLocationBanner(dt)
  updateCamera(dt)

  if (state.mode === 'build' && ghost) {
    if (pointerInside && pointer.hasMouse) updateGhostFromPointer()
    else applyGhostTransform()
  }

  updateMinimap(dt)
  world.update(dt, t, { camera, playerPos: player.pos })
}

let loopStarted = false
function animate() {
  requestAnimationFrame(animate)
  const dt = Math.min(clock.getDelta(), 0.05)
  if (!state.started || !state.paused) t += dt
  else t += 0
  tick(dt)
  renderer.render(scene, camera)
}

function boot() {
  state.paused = false
  state.mode = 'play'
  setupNPCs()
  setupEnemies()
  setupPickups()
  setupInteractables()
  setupEvents()
  buildPanelUI()
  updateHeroHud()
  updateStatsHud()
  updateSoundButtons()
  updateMenuSelection()
  refreshObjectives(false)
  updateSoundButtons()
  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) markTouch()
  // place the party for the title-screen backdrop
  menuT = 0
  updateMenuCamera()
  placeMenuRigs(true)
  if (!loopStarted) {
    loopStarted = true
    animate()
  }
}

boot()

// small debugging / verification hook
window.__game = { state, player, cam, world, scene, camera, enemies, placed, pickups, rigs, startGame, selectMenuHero, toggleBuild, placeItem, teleportPlayerTo }
