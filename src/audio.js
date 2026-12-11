// Everything you hear is synthesised with the Web Audio API (no audio files):
//  - a bouncy, feel-good "Carol of the Bells" groove (soft, never harsh)
//  - tiny UI sounds (pop, boing, rattle, fanfare)
//  - Santa's "Ho ho ho!" laugh, made with formant filters

const G4 = 392.0
const freq = (semi) => G4 * Math.pow(2, semi / 12)

const EIGHTH = 0.165
const PHRASE = 16 * EIGHTH // 4 repeats of the 4-note motif

// motif shapes, semitones above G4:  Bb A Bb G  /  D C D Bb  /  F Eb F D
const SHAPES = { A: [3, 2, 3, 0], B: [7, 5, 7, 3], C: [10, 8, 10, 7] }
const GM = [-12, -9, -5]
const EB = [-16, -12, -9]
const DM = [-17, -13, -10]

// s = motif, o = octave layers, pad = chord, bass = bass note, d = drums (1 groove, 2 full), arp = sparkle
// v = violin: 'm' plays the motif, 'l' a singing long-note line, 'lr' long notes + a fast run at the end
const SONG = [
  { s: 'A', o: [0] },
  { s: 'A', o: [0] },
  { s: 'A', o: [0, 12], pad: GM, v: 'm' },
  { s: 'A', o: [0, 12], pad: GM, bass: -24, v: 'm' },
  { s: 'A', o: [0, 12], pad: GM, bass: -24, d: 1, v: 'm' }, // loop point
  { s: 'B', o: [0, 12], pad: EB, bass: -28, d: 1, v: 'l' },
  { s: 'A', o: [0, 12], pad: GM, bass: -24, d: 1, arp: 1, v: 'm' },
  { s: 'C', o: [0, 12], pad: DM, bass: -29, d: 1, arp: 1, v: 'lr' },
  { s: 'A', o: [0, 12, 24], pad: GM, bass: -24, d: 2, arp: 1, v: 'm' },
  { s: 'A', o: [0, 12, 24], pad: GM, bass: -24, d: 2, arp: 1, v: 'm' },
  { s: 'B', o: [0, 12, 24], pad: EB, bass: -28, d: 2, arp: 1, v: 'l' },
  { s: 'C', o: [0, 12, 24], pad: DM, bass: -29, d: 2, arp: 1, v: 'lr' },
  { s: 'A', o: [0, 12, 24], pad: GM, bass: -24, d: 2, arp: 1, v: 'm' },
  { s: 'A', o: [0, 12, 24], pad: GM, bass: -24, d: 2, arp: 1, v: 'm' },
  { s: 'B', o: [0, 12, 24], pad: EB, bass: -28, d: 2, arp: 1, v: 'l' },
  { s: 'A', o: [0, 12, 24], pad: GM, bass: -24, d: 2, arp: 1, v: 'lr' },
]
// singing melody for the violin (semitones above G4)
const LONG = { A: [19, 17, 15, 14], B: [22, 20, 19, 17], C: [24, 22, 20, 19] }
const LOOP_FROM = 4

let ctx = null
let master = null
let reverb = null
let musicOut = null
let sfxBus = null
let dryBus = null
let wetBus = null
let noiseBuf = null
let timer = null
let playing = false
let sfxOn = true
let phraseIdx = 0
let nextStart = 0

function makeImpulse(seconds = 2.2, decay = 2.8) {
  const len = Math.floor(ctx.sampleRate * seconds)
  const buf = ctx.createBuffer(2, len, ctx.sampleRate)
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c)
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay)
  }
  return buf
}

function ensureCtx() {
  if (ctx) return true
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return false
  ctx = new AC()

  const comp = ctx.createDynamicsCompressor()
  comp.threshold.value = -18
  comp.knee.value = 14
  comp.ratio.value = 5

  master = ctx.createGain()
  master.gain.value = 0.7
  master.connect(comp)
  comp.connect(ctx.destination)

  reverb = ctx.createConvolver()
  reverb.buffer = makeImpulse()
  const rg = ctx.createGain()
  rg.gain.value = 0.8
  reverb.connect(rg)
  rg.connect(master)

  musicOut = ctx.createGain()
  musicOut.connect(master)

  sfxBus = ctx.createGain()
  sfxBus.gain.value = 1
  sfxBus.connect(master)
  const sfxWet = ctx.createGain()
  sfxWet.gain.value = 0.25
  sfxBus.connect(sfxWet)
  sfxWet.connect(reverb)

  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.4, ctx.sampleRate)
  const nd = noiseBuf.getChannelData(0)
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1
  return true
}

// ---------- instruments ----------
function bell(f, when, vol, ring = 1.3, dry = dryBus, wet = wetBus) {
  ;[
    [1, 1],
    [2.76, 0.32],
    [5.4, 0.1],
  ].forEach(([m, a]) => {
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = f * m
    g.gain.setValueAtTime(0.0001, when)
    g.gain.exponentialRampToValueAtTime(vol * a, when + 0.004)
    g.gain.exponentialRampToValueAtTime(0.0001, when + ring / (0.6 + m * 0.4))
    osc.connect(g)
    if (dry) g.connect(dry)
    if (wet) g.connect(wet)
    osc.start(when)
    osc.stop(when + ring + 0.1)
  })
}

function pad(notes, when, dur) {
  notes.forEach((semi) => {
    const osc = ctx.createOscillator()
    const lp = ctx.createBiquadFilter()
    const g = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.value = freq(semi)
    lp.type = 'lowpass'
    lp.frequency.value = 700
    g.gain.setValueAtTime(0.0001, when)
    g.gain.linearRampToValueAtTime(0.05, when + dur * 0.4)
    g.gain.linearRampToValueAtTime(0.0001, when + dur + 0.1)
    osc.connect(lp)
    lp.connect(g)
    g.connect(dryBus)
    g.connect(wetBus)
    osc.start(when)
    osc.stop(when + dur + 0.2)
  })
}

function bass(semi, when, dur) {
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.value = freq(semi)
  g.gain.setValueAtTime(0.0001, when)
  g.gain.exponentialRampToValueAtTime(0.4, when + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0001, when + dur)
  osc.connect(g)
  g.connect(dryBus)
  osc.start(when)
  osc.stop(when + dur + 0.05)
}

function kick(when) {
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(130, when)
  osc.frequency.exponentialRampToValueAtTime(45, when + 0.1)
  g.gain.setValueAtTime(0.55, when)
  g.gain.exponentialRampToValueAtTime(0.0001, when + 0.22)
  osc.connect(g)
  g.connect(dryBus)
  osc.start(when)
  osc.stop(when + 0.25)
}

function noiseHit(when, { hp = 7000, vol = 0.06, len = 0.05, bp = 0, dest = dryBus } = {}) {
  const src = ctx.createBufferSource()
  src.buffer = noiseBuf
  const f = ctx.createBiquadFilter()
  if (bp) {
    f.type = 'bandpass'
    f.frequency.value = bp
    f.Q.value = 1.2
  } else {
    f.type = 'highpass'
    f.frequency.value = hp
  }
  const g = ctx.createGain()
  g.gain.setValueAtTime(vol, when)
  g.gain.exponentialRampToValueAtTime(0.0001, when + len)
  src.connect(f)
  f.connect(g)
  g.connect(dest)
  src.start(when)
  src.stop(when + len + 0.02)
}

// Bowed-string lead: two slightly detuned saws, a delayed vibrato, a soft attack and a warm body.
function violin(f, when, dur, vol = 0.2) {
  const end = when + dur
  const out = ctx.createGain()
  const peak = vol * 0.55
  out.gain.setValueAtTime(0.0001, when)
  out.gain.exponentialRampToValueAtTime(peak, when + 0.035)
  out.gain.setValueAtTime(peak, Math.max(when + 0.035, end - 0.07))
  out.gain.exponentialRampToValueAtTime(0.0001, end + 0.05)

  const lp = ctx.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 3600
  lp.Q.value = 0.7
  const body = ctx.createBiquadFilter()
  body.type = 'peaking'
  body.frequency.value = 1300
  body.gain.value = 5
  body.Q.value = 0.9

  const lfo = ctx.createOscillator()
  lfo.frequency.value = 5.6
  const lg = ctx.createGain()
  lg.gain.setValueAtTime(0, when)
  lg.gain.linearRampToValueAtTime(f * 0.007, when + Math.min(dur * 0.6, 0.25))
  lfo.connect(lg)

  ;[1, 1.005].forEach((det) => {
    const o = ctx.createOscillator()
    o.type = 'sawtooth'
    o.frequency.value = f * det
    lg.connect(o.frequency)
    o.connect(lp)
    o.start(when)
    o.stop(end + 0.1)
  })
  lfo.start(when)
  lfo.stop(end + 0.1)

  lp.connect(body)
  body.connect(out)
  out.connect(dryBus)
  out.connect(wetBus)
}

function scheduleViolin(p, t0) {
  const E = EIGHTH
  if (p.v === 'm') {
    const shape = SHAPES[p.s]
    for (let i = 0; i < 16; i++) violin(freq(shape[i % 4] + 12), t0 + i * E, E * 0.97, i % 4 === 0 ? 0.24 : 0.18)
    return
  }
  const notes = LONG[p.s]
  const count = p.v === 'lr' ? 3 : 4
  for (let k = 0; k < count; k++) violin(freq(notes[k]), t0 + k * 4 * E, 4 * E * 0.98, 0.25)
  if (p.v === 'lr') {
    ;[0, 2, 3, 5, 7, 8, 10, 12].forEach((r, j) => violin(freq(12 + r), t0 + 12 * E + j * (E / 2), (E / 2) * 0.95, 0.2))
  }
}

function schedulePhrase(p, t0) {
  const notes = SHAPES[p.s]
  const voices = p.o.length
  const vol = voices > 2 ? 0.15 : 0.2

  for (let i = 0; i < 16; i++) {
    const t = t0 + i * EIGHTH
    const accent = i % 4 === 0 ? 1.25 : 1
    p.o.forEach((oct) => bell(freq(notes[i % 4] + oct), t, (vol * accent) / Math.sqrt(voices)))
  }

  if (p.pad) pad(p.pad, t0, PHRASE)
  if (p.v) scheduleViolin(p, t0)

  if (p.bass !== undefined) {
    for (let m = 0; m < 4; m++) {
      bass(p.bass, t0 + m * 4 * EIGHTH, 2 * EIGHTH)
      bass(p.bass + 12, t0 + (m * 4 + 2) * EIGHTH, EIGHTH) // bounce on the off-beat
    }
  }

  if (p.d) {
    for (let m = 0; m < 4; m++) kick(t0 + m * 4 * EIGHTH)
    for (let i = 0; i < 16; i++) {
      if (i % 2 === 1) noiseHit(t0 + i * EIGHTH, { hp: 8000, vol: 0.05 }) // off-beat hat
      if (p.d === 2 && i % 8 === 4) noiseHit(t0 + i * EIGHTH, { bp: 1800, vol: 0.12, len: 0.12 }) // clap
    }
  }

  if (p.arp) {
    const run = [0, 3, 7, 10, 12, 15, 19, 24]
    for (let h = 0; h < 2; h++) {
      run.forEach((semi, k) => bell(freq(semi + 12), t0 + h * 8 * EIGHTH + k * (EIGHTH / 2), 0.07, 0.6))
    }
  }
}

function tick() {
  if (!playing || !ctx) return
  while (nextStart < ctx.currentTime + 4) {
    schedulePhrase(SONG[phraseIdx], nextStart)
    nextStart += PHRASE
    phraseIdx = phraseIdx + 1 >= SONG.length ? LOOP_FROM : phraseIdx + 1
  }
  timer = setTimeout(tick, 600)
}

// ---------- music controls ----------
export function startMusic() {
  if (!ensureCtx()) return
  if (ctx.state === 'suspended') ctx.resume()
  sfxOn = true
  if (playing) return
  dryBus = ctx.createGain()
  wetBus = ctx.createGain()
  wetBus.gain.value = 0.45
  dryBus.connect(musicOut)
  wetBus.connect(reverb)
  playing = true
  phraseIdx = 0
  nextStart = ctx.currentTime + 0.15
  tick()
}

export function stopMusic() {
  playing = false
  clearTimeout(timer)
  if (!ctx || !dryBus) return
  const d = dryBus
  const w = wetBus
  d.gain.setTargetAtTime(0, ctx.currentTime, 0.05)
  w.gain.setTargetAtTime(0, ctx.currentTime, 0.05)
  setTimeout(() => {
    d.disconnect()
    w.disconnect()
  }, 400)
  dryBus = null
  wetBus = null
}

export function setSound(on) {
  sfxOn = on
  if (!on) stopMusic()
}

// Lower the music briefly (e.g. while Santa laughs).
export function duck(ms = 2000) {
  if (!ctx || !musicOut) return
  const t = ctx.currentTime
  musicOut.gain.cancelScheduledValues(t)
  musicOut.gain.setTargetAtTime(0.3, t, 0.08)
  musicOut.gain.setTargetAtTime(1, t + ms / 1000, 0.3)
}

// ---------- sound effects ----------
const can = () => sfxOn && ensureCtx() && ctx.state !== 'closed'

export function pop() {
  if (!can()) return
  bell(freq(31), ctx.currentTime, 0.18, 0.5, sfxBus, null)
}

export function boing() {
  if (!can()) return
  const t = ctx.currentTime
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(240, t)
  osc.frequency.exponentialRampToValueAtTime(620, t + 0.09)
  osc.frequency.exponentialRampToValueAtTime(200, t + 0.28)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(0.35, t + 0.02)
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3)
  osc.connect(g)
  g.connect(sfxBus)
  osc.start(t)
  osc.stop(t + 0.35)
}

export function rattle(seconds = 1.6) {
  if (!can()) return
  const t = ctx.currentTime
  for (let i = 0; i < seconds / 0.09; i++) {
    noiseHit(t + i * 0.09 + Math.random() * 0.02, { hp: 3500, vol: 0.18, len: 0.07, dest: sfxBus })
  }
  for (let i = 0; i < 6; i++) bell(freq(24 + (i % 3) * 4), t + i * (seconds / 6), 0.08, 0.5, sfxBus, null)
}

export function fanfare() {
  if (!can()) return
  const t = ctx.currentTime
  ;[0, 4, 7, 12, 16, 19, 24].forEach((s, i) => bell(freq(s + 12), t + i * 0.07, 0.2, 1.4, sfxBus, null))
  ;[12, 16, 19, 24].forEach((s) => bell(freq(s + 12), t + 0.55, 0.16, 1.8, sfxBus, null))
  noiseHit(t, { bp: 5000, vol: 0.12, len: 0.5, dest: sfxBus })
}

// One "ho": a sawtooth pushed through vowel (formant) filters, with a little breath at the start.
function ho(t, dur, f0, vol) {
  const o = ctx.createOscillator()
  o.type = 'sawtooth'
  o.frequency.setValueAtTime(f0 * 1.2, t)
  o.frequency.exponentialRampToValueAtTime(f0 * 0.8, t + dur)

  const lfo = ctx.createOscillator()
  lfo.frequency.value = 5.5
  const lg = ctx.createGain()
  lg.gain.value = f0 * 0.03
  lfo.connect(lg)
  lg.connect(o.frequency)

  const amp = ctx.createGain()
  amp.gain.setValueAtTime(0.0001, t)
  amp.gain.exponentialRampToValueAtTime(vol, t + 0.035)
  amp.gain.setValueAtTime(vol, t + dur * 0.5)
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur)

  ;[
    [470, 4, 1.0],
    [830, 5, 0.7],
    [2500, 6, 0.12],
  ].forEach(([fq, q, gain]) => {
    const bp = ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = fq
    bp.Q.value = q
    const gg = ctx.createGain()
    gg.gain.value = gain * 5
    o.connect(bp)
    bp.connect(gg)
    gg.connect(amp)
  })
  amp.connect(sfxBus)

  o.start(t)
  lfo.start(t)
  o.stop(t + dur + 0.05)
  lfo.stop(t + dur + 0.05)
  noiseHit(t, { bp: 1800, vol: 0.22, len: 0.07, dest: sfxBus })
}

export const LAUGH_MS = 2300

export function laugh() {
  if (!can()) return
  if (ctx.state === 'suspended') ctx.resume()
  const t = ctx.currentTime + 0.05
  duck(LAUGH_MS)
  ho(t, 0.26, 108, 0.9)
  ho(t + 0.36, 0.26, 104, 0.9)
  ho(t + 0.72, 0.26, 100, 0.95)
  ho(t + 1.08, 0.24, 96, 0.9)
  ho(t + 1.42, 0.7, 92, 1.0)
}
