/**
 * Tiny procedural soundtrack + SFX engine (no audio files).
 * Everything is synthesised with WebAudio once the player presses Start.
 */
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12)

// 8 bars of an original bouncy dark-world waltz-ish arcade tune in D minor.
const BARS = [
  { root: 38, chord: [50, 53, 57] }, // Dm
  { root: 34, chord: [46, 50, 53] }, // Bb
  { root: 41, chord: [53, 57, 60] }, // F
  { root: 36, chord: [48, 52, 55] }, // C
  { root: 38, chord: [50, 53, 57] }, // Dm
  { root: 34, chord: [46, 50, 53] }, // Bb
  { root: 41, chord: [53, 57, 60] }, // F
  { root: 36, chord: [48, 52, 55] }, // C
]
const MELODY = [
  [74, null, 69, null, 77, null, 76, 74, null, 72, null, 69, null, 65, null, 69],
  [70, null, 74, null, 77, 76, 74, null, 72, null, 70, 69, 70, null, 74, null],
  [72, null, 77, 76, 74, 72, 69, null, 72, null, 74, 72, 69, null, 72, 74],
  [76, null, 79, null, 76, 74, 72, 76, 74, null, 72, 70, 69, 67, 69, null],
  [74, 77, 81, 77, 79, 77, 74, 72, 74, null, 69, 72, 74, 77, 76, 74],
  [70, null, 74, 77, 79, 77, 74, null, 70, 72, 74, null, 77, 76, 74, 70],
  [69, 72, 77, 76, 74, 72, 69, 72, 74, null, 77, 74, 72, 74, 77, 79],
  [76, 79, 84, 79, 76, 74, 72, 74, 76, 72, 69, 67, 69, 72, 74, 76],
]
const LEAD_IN = [0, 1, 2, 3, 1, 0, 2, 1, 0, 2, 3, 2, 1, 0, 1, 2]

export class AudioEngine {
  constructor() {
    this.ctx = null
    this.master = null
    this.musicBus = null
    this.sfxBus = null
    this.delay = null
    this.noiseBuffer = null
    this.musicEnabled = true
    this.sfxEnabled = true
    this.step = 0
    this.stepDur = 60 / 134 / 4
    this.nextTime = 0
    this.timer = null
    this.scheduler = this.scheduler.bind(this)
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {})
      return
    }
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    try {
      this.ctx = new AC()
      this.master = this.ctx.createGain()
      this.master.gain.value = 0.86
      this.master.connect(this.ctx.destination)

      this.musicBus = this.ctx.createGain()
      this.musicBus.gain.value = this.musicEnabled ? 0.5 : 0
      this.musicBus.connect(this.master)

      this.sfxBus = this.ctx.createGain()
      this.sfxBus.gain.value = 0.62
      this.sfxBus.connect(this.master)

      // A musical ping-pong-ish delay for the lead and sparkles.
      this.delay = this.ctx.createDelay(0.7)
      this.delay.delayTime.value = this.stepDur * 3
      const fb = this.ctx.createGain()
      fb.gain.value = 0.24
      const wet = this.ctx.createGain()
      wet.gain.value = 0.18
      const damp = this.ctx.createBiquadFilter()
      damp.type = 'lowpass'
      damp.frequency.value = 2600
      this.delay.connect(damp); damp.connect(fb); fb.connect(this.delay)
      this.delay.connect(wet); wet.connect(this.master)
      this.delaySend = this.ctx.createGain()
      this.delaySend.gain.value = 1
      this.delaySend.connect(this.delay)

      // Noise buffer for percussion and whooshes.
      const len = this.ctx.sampleRate
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate)
      const data = buf.getChannelData(0)
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
      this.noiseBuffer = buf
    } catch (e) {
      console.warn('Audio unavailable', e)
      this.ctx = null
    }
  }

  startMusic() {
    this.init()
    if (!this.ctx) return
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {})
    if (this.timer) return
    this.nextTime = this.ctx.currentTime + 0.08
    this.timer = setInterval(this.scheduler, 40)
  }

  scheduler() {
    if (!this.ctx) return
    while (this.nextTime < this.ctx.currentTime + 0.28) {
      this.scheduleStep(this.step, this.nextTime)
      this.step = (this.step + 1) % 128
      this.nextTime += this.stepDur
    }
  }

  setMusicEnabled(on) {
    this.musicEnabled = on
    if (this.musicBus && this.ctx) this.musicBus.gain.setTargetAtTime(on ? 0.5 : 0, this.ctx.currentTime, 0.08)
  }

  setSfxEnabled(on) {
    this.sfxEnabled = on
    if (this.sfxBus && this.ctx) this.sfxBus.gain.setTargetAtTime(on ? 0.62 : 0, this.ctx.currentTime, 0.04)
  }

  scheduleStep(step, t) {
    const bar = Math.floor(step / 16) % 8
    const s = step % 16
    const { root, chord } = BARS[bar]
    // Pad chord at the start of each bar.
    if (s === 0) {
      for (const n of chord) this.mNote(midi(n), t, this.stepDur * 15, 0.032, 'triangle', this.musicBus, 0.06, 0.25)
    }
    // Bass groove.
    const bassPattern = [0, null, 0, 7, null, 0, 12, null, 0, null, 0, 7, null, 0, 12, 7]
    const bp = bassPattern[s]
    if (bp !== null) {
      const note = midi(root + bp)
      this.mNote(note, t, this.stepDur * 1.7, 0.25, 'triangle', this.musicBus, 0.006, 0.08)
      this.mNote(note * 2, t, this.stepDur * 0.8, 0.045, 'square', this.musicBus, 0.004, 0.04)
    }
    // Bubbly arpeggio.
    const arpNote = midi(chord[LEAD_IN[s] % chord.length] + 12)
    const arpVol = s % 4 === 0 ? 0.075 : 0.045
    this.mNote(arpNote, t, this.stepDur * 0.9, arpVol, 'triangle', this.musicBus, 0.004, 0.05)
    if (s % 8 === 4) this.send(this.mNote(arpNote * 2, t, this.stepDur * 0.7, 0.018, 'sine', this.musicBus, 0.002, 0.03), 0.5)

    // Lead melody.
    const lead = MELODY[bar][s]
    if (lead !== null) {
      const node = this.mNote(midi(lead), t, this.stepDur * (s % 2 === 0 ? 1.6 : 1.0), 0.09, 'square', this.musicBus, 0.006, 0.07, 1500)
      this.send(node, 0.35)
    }
    // Soft percussion.
    if (s === 0 || s === 8 || s === 10) this.kick(t, s === 0 ? 0.22 : 0.13)
    if (s === 4 || s === 12) this.hat(t, 0.075, 0.13)
    if (s % 2 === 1) this.hat(t, 0.018, 0.08)
    if (s === 2 || s === 6 || s === 14) this.snare(t, 0.055)
  }

  // ——— low-level voices ———
  mNote(freq, t, dur, vol, type = 'square', dest = null, attack = 0.005, release = 0.08, lowpass = 0) {
    if (!this.ctx) return null
    const o = this.ctx.createOscillator()
    const g = this.ctx.createGain()
    o.type = type
    o.frequency.setValueAtTime(freq, t)
    let out = o
    if (lowpass) {
      const f = this.ctx.createBiquadFilter()
      f.type = 'lowpass'; f.frequency.value = lowpass; f.Q.value = 1.2
      o.connect(f); out = f
    }
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + attack)
    g.gain.setValueAtTime(Math.max(0.0002, vol), t + Math.max(attack, dur - release))
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + release)
    out.connect(g); g.connect(dest || this.musicBus)
    o.start(t); o.stop(t + dur + release + 0.03)
    return g
  }

  send(node, amount = 0.4) {
    if (!node || !this.delaySend || !this.ctx) return
    const g = this.ctx.createGain()
    g.gain.value = amount
    node.connect(g); g.connect(this.delaySend)
  }

  kick(t, vol = 0.2) {
    const o = this.ctx.createOscillator(); const g = this.ctx.createGain()
    o.type = 'sine'
    o.frequency.setValueAtTime(130, t)
    o.frequency.exponentialRampToValueAtTime(42, t + 0.12)
    g.gain.setValueAtTime(vol, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.17)
    o.connect(g); g.connect(this.musicBus)
    o.start(t); o.stop(t + 0.2)
  }

  hat(t, vol = 0.04, dur = 0.05) {
    if (!this.noiseBuffer) return
    const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuffer
    const f = this.ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 6200
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    src.connect(f); f.connect(g); g.connect(this.musicBus)
    src.start(t, Math.random() * 0.6, dur + 0.02)
  }

  snare(t, vol = 0.06) {
    if (!this.noiseBuffer) return
    const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuffer
    const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1700; f.Q.value = 0.7
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11)
    src.connect(f); f.connect(g); g.connect(this.musicBus)
    src.start(t, Math.random() * 0.5, 0.12)
  }

  // ——— SFX ———
  tone(freq, dur = 0.12, { type = 'square', vol = 0.16, slideTo = 0, delay = 0, dest = null, attack = 0.005, release = 0.06 } = {}) {
    if (!this.ctx || this.ctx.state === 'suspended') return
    const t = this.ctx.currentTime + delay
    const o = this.ctx.createOscillator(); const g = this.ctx.createGain()
    o.type = type
    o.frequency.setValueAtTime(freq, t)
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(Math.max(0.0003, vol), t + attack)
    g.gain.setValueAtTime(Math.max(0.0003, vol), t + Math.max(attack, dur - release))
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + release)
    o.connect(g); g.connect(dest || this.sfxBus)
    o.start(t); o.stop(t + dur + release + 0.03)
  }

  noise(dur = 0.15, { vol = 0.12, freq = 1200, q = 0.8, type = 'bandpass', slideTo = 1200, delay = 0 } = {}) {
    if (!this.ctx || !this.noiseBuffer || this.ctx.state === 'suspended') return
    const t = this.ctx.currentTime + delay
    const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuffer
    const f = this.ctx.createBiquadFilter(); f.type = type; f.Q.value = q
    f.frequency.setValueAtTime(freq, t)
    if (slideTo !== freq) f.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), t + dur)
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(vol, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    src.connect(f); f.connect(g); g.connect(this.sfxBus)
    src.start(t, Math.random() * 0.5, dur + 0.03)
  }

  play(name, opt = {}) {
    if (!this.ctx) return
    switch (name) {
      case 'ui': this.tone(620, 0.06, { type: 'square', vol: 0.07 }); this.tone(930, 0.07, { delay: 0.045, type: 'square', vol: 0.06 }); break
      case 'start':
        [62, 65, 69, 74, 77, 81].forEach((m, i) => this.tone(midi(m), 0.16, { delay: i * 0.075, type: 'square', vol: 0.11 }))
        this.noise(0.5, { vol: 0.09, freq: 400, slideTo: 4000 })
        break
      case 'jump': this.tone(330, 0.16, { type: 'square', vol: 0.11, slideTo: 720 }); break
      case 'dash': this.noise(0.22, { vol: 0.16, freq: 500, slideTo: 2800, q: 1.4 }); this.tone(180, 0.16, { type: 'sawtooth', vol: 0.06, slideTo: 420 }); break
      case 'slash':
      case 'slash1': this.noise(0.12, { vol: 0.15, freq: 1500, slideTo: 520, q: 1.1 }); this.tone(520, 0.1, { type: 'triangle', vol: 0.08, slideTo: 240 }); break
      case 'slash2': this.noise(0.12, { vol: 0.16, freq: 1900, slideTo: 650, q: 1.1 }); this.tone(640, 0.1, { type: 'triangle', vol: 0.08, slideTo: 280 }); break
      case 'slash3': this.noise(0.2, { vol: 0.2, freq: 2400, slideTo: 380, q: 1.2 }); this.tone(330, 0.22, { type: 'sawtooth', vol: 0.1, slideTo: 130 }); break
      case 'cast': this.tone(880, 0.2, { type: 'sine', vol: 0.1, slideTo: 1760 }); this.tone(1320, 0.25, { type: 'triangle', vol: 0.06, delay: 0.04, slideTo: 2200 }); break
      case 'hit': this.noise(0.1, { vol: 0.2, freq: 900, q: 0.7 }); this.tone(150, 0.12, { type: 'square', vol: 0.16, slideTo: 70 }); break
      case 'hurt': this.tone(240, 0.24, { type: 'sawtooth', vol: 0.17, slideTo: 80 }); this.noise(0.16, { vol: 0.13, freq: 600, slideTo: 200 }); break
      case 'enemyDown': [72, 68, 63, 56].forEach((m, i) => this.tone(midi(m), 0.14, { delay: i * 0.07, type: 'square', vol: 0.1 })); this.noise(0.3, { vol: 0.12, freq: 1400, slideTo: 180 }); break
      case 'pickup': [81, 85, 88, 93].forEach((m, i) => this.tone(midi(m), 0.12, { delay: i * 0.055, type: 'triangle', vol: 0.15 })); break
      case 'heal': this.tone(523, 0.2, { type: 'sine', vol: 0.12 }); this.tone(784, 0.3, { type: 'sine', vol: 0.1, delay: 0.09 }); break
      case 'talk': { const f = 480 + Math.random() * 220; this.tone(f, 0.045, { type: 'square', vol: 0.035 }); break }
      case 'advance': this.tone(720, 0.06, { type: 'triangle', vol: 0.07 }); break
      case 'place': this.tone(392, 0.08, { type: 'triangle', vol: 0.14 }); this.tone(587, 0.12, { type: 'triangle', vol: 0.13, delay: 0.06 }); this.noise(0.08, { vol: 0.06, freq: 2200 }); break
      case 'remove': this.tone(440, 0.1, { type: 'triangle', vol: 0.11, slideTo: 180 }); this.noise(0.1, { vol: 0.08, freq: 1100, slideTo: 400 }); break
      case 'bounce': this.tone(190, 0.24, { type: 'sine', vol: 0.2, slideTo: 720 }); break
      case 'deny': this.tone(160, 0.11, { type: 'square', vol: 0.1 }); this.tone(130, 0.14, { type: 'square', vol: 0.1, delay: 0.09 }); break
      case 'talkOpen': this.tone(520, 0.08, { type: 'triangle', vol: 0.08 }); this.tone(700, 0.1, { type: 'triangle', vol: 0.07, delay: 0.06 }); break
      case 'fanfare':
        [62, 66, 69, 74, 78, 81, 86].forEach((m, i) => this.tone(midi(m), 0.3, { delay: i * 0.11, type: 'square', vol: 0.11 }))
        ;[50, 57, 62].forEach((m) => this.tone(midi(m), 1.0, { delay: 0.78, type: 'triangle', vol: 0.12 }))
        this.noise(0.7, { vol: 0.08, freq: 900, slideTo: 5000 })
        break
      case 'fountain':
        this.noise(0.9, { vol: 0.14, freq: 220, slideTo: 2800, q: 0.5 })
        ;[50, 57, 62, 66, 69, 74, 78, 81, 86].forEach((m, i) => this.tone(midi(m), 0.5, { delay: 0.25 + i * 0.07, type: 'triangle', vol: 0.1 }))
        break
      case 'confirm': this.tone(660, 0.08, { type: 'square', vol: 0.08 }); this.tone(990, 0.12, { type: 'square', vol: 0.08, delay: 0.07 }); break
      default: break
    }
  }
}

export const audio = new AudioEngine()
