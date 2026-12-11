import React, { useEffect, useMemo, useRef, useState } from 'react'
import Scene from './Scene.jsx'
import { startMusic, stopMusic, setSound, pop, boing, rattle, fanfare, laugh, LAUGH_MS } from './audio.js'
import { INTRO, ASK, ROASTS, CLICK_ROASTS, HYPE, GIFTS, OFFICE } from './content.js'

const fill = (line, name) => line.replaceAll('{name}', name)
const titleCase = (s) => s.trim().replace(/\S+/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase())

// Santa "types" his lines like he's talking to you. Click the bubble to skip ahead.
function Typed({ text, speed = 26, onDone, onTalk }) {
  const [n, setN] = useState(0)
  const idx = useRef(0)
  const cb = useRef({ onDone, onTalk })
  cb.current = { onDone, onTalk }

  useEffect(() => {
    idx.current = 0
    setN(0)
    cb.current.onTalk?.(true)
    const id = setInterval(() => {
      idx.current += 1
      setN(idx.current)
      if (idx.current >= text.length) {
        clearInterval(id)
        cb.current.onTalk?.(false)
        cb.current.onDone?.()
      }
    }, speed)
    return () => {
      clearInterval(id)
      cb.current.onTalk?.(false)
    }
  }, [text, speed])

  const typing = n < text.length
  return (
    <p className={`speech ${typing ? 'typing' : ''}`} onClick={() => (idx.current = text.length)}>
      {text.slice(0, n)}
    </p>
  )
}

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 100 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 1.2,
        dur: 2.6 + Math.random() * 2.6,
        size: 7 + Math.random() * 9,
        color: ['#ff3b4a', '#ffd23f', '#3ddc84', '#4db8ff', '#ff8c42', '#fff', '#c77dff'][i % 7],
        rot: Math.random() * 360,
      })),
    [],
  )
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.5,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            transform: `rotate(${p.rot}deg)`,
          }}
        />
      ))}
    </div>
  )
}

const STATS = [
  ['💛 Kindness', 'MAX'],
  ['😎 Good vibes', 'MAX'],
  ['🪨 Coal', '0%'],
]

export default function App() {
  const [step, setStep] = useState('name') // name | ask | yes
  const [name, setName] = useState('')
  const [gender, setGender] = useState(null) // 'girl' | 'boy'
  const [muted, setMuted] = useState(false)
  const [typing, setTyping] = useState(false)
  const [laughing, setLaughing] = useState(false)
  const [ready, setReady] = useState(false)
  const [roast, setRoast] = useState('')
  const [roastKey, setRoastKey] = useState(0)
  const [noPos, setNoPos] = useState(null)
  const [dodges, setDodges] = useState(0)
  const [hype, setHype] = useState('')
  const [phase, setPhase] = useState('hype') // hype | shaking | gift
  const [gift, setGift] = useState(null)
  const [burst, setBurst] = useState(0)
  const [musicOn, setMusicOn] = useState(false)
  const [showOffice, setShowOffice] = useState(false)
  const [officeLine, setOfficeLine] = useState('')

  const roastIdx = useRef(0)
  const lastHype = useRef(-1)
  const lastGift = useRef(-1)
  const noRef = useRef(null)
  const timers = useRef([])
  const mutedRef = useRef(false)
  mutedRef.current = muted
  const played = useRef(false) // Secret Santa gives exactly one try
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))

  const display = titleCase(name)

  useEffect(() => {
    const go = () => {
      if (mutedRef.current) return
      startMusic()
      setMusicOn(true)
    }
    window.addEventListener('pointerdown', go, { once: true })
    window.addEventListener('keydown', go, { once: true })
    return () => {
      window.removeEventListener('pointerdown', go)
      window.removeEventListener('keydown', go)
      timers.current.forEach(clearTimeout)
      stopMusic()
    }
  }, [])

  const toggleMute = () => {
    if (muted) {
      setMuted(false)
      setSound(true)
      startMusic()
    } else {
      setMuted(true)
      setSound(false)
    }
  }

  const pickGender = (g) => {
    pop()
    setGender(g)
  }

  const submitName = (e) => {
    e.preventDefault()
    if (!name.trim() || !gender) return
    pop()
    setReady(false)
    setStep('ask')
  }

  const nextRoast = (pool = ROASTS) => {
    setRoast(fill(pool[roastIdx.current % pool.length], display))
    roastIdx.current += 1
    setRoastKey((k) => k + 1)
  }

  const jump = () => {
    const w = noRef.current?.offsetWidth ?? 120
    const h = noRef.current?.offsetHeight ?? 48
    const pad = 12
    const maxX = Math.max(pad, window.innerWidth - w - pad)
    const maxY = Math.max(pad, window.innerHeight - h - pad)
    let x, y
    let tries = 0
    do {
      x = pad + Math.random() * (maxX - pad)
      y = pad + Math.random() * (maxY - pad)
      tries++
    } while (noPos && Math.hypot(x - noPos.x, y - noPos.y) < 200 && tries < 12)
    setNoPos({ x, y })
    setDodges((d) => d + 1)
    boing()
  }

  const dodge = () => {
    jump()
    nextRoast()
  }

  const clickNo = (e) => {
    e.preventDefault()
    jump()
    nextRoast(CLICK_ROASTS)
  }

  const sayYes = () => {
    const list = HYPE[gender || 'boy']
    let i
    do {
      i = Math.floor(Math.random() * list.length)
    } while (i === lastHype.current && list.length > 1)
    lastHype.current = i
    setHype(`Ho ho ho! ${fill(list[i], display)}`)
    setReady(false)
    setNoPos(null)
    setPhase('hype')
    setGift(null)
    setStep('yes')
    setBurst((b) => b + 1)
    fanfare()
  }

  const santaLaugh = () => {
    laugh()
    setLaughing(true)
    later(() => setLaughing(false), LAUGH_MS)
  }

  const playSecretSanta = () => {
    if (played.current) return
    played.current = true
    setPhase('shaking')
    rattle(2)
    santaLaugh()
    later(() => {
      let i
      do {
        i = Math.floor(Math.random() * GIFTS.length)
      } while (i === lastGift.current && GIFTS.length > 1)
      lastGift.current = i
      setGift(GIFTS[i])
      setOfficeLine(fill(OFFICE[Math.floor(Math.random() * OFFICE.length)], display))
      setPhase('gift')
      setBurst((b) => b + 1)
      fanfare()
    }, 2200)
  }

  const yesScale = Math.min(1 + dodges * 0.1, 2)
  const showMute = step === 'ask' || step === 'yes'
  const mood = step === 'ask' ? 'judge' : step === 'yes' ? (showOffice ? 'office' : 'party') : 'night'

  return (
    <>
      <Scene talking={typing} laughing={laughing} mood={mood} />
      {step === 'yes' && burst > 0 && <Confetti key={burst} />}

      {showMute && (
        <button className="mute" onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
          {muted ? '🔇' : '🔊'}
        </button>
      )}

      <main className="stage">
        {step === 'name' && (
          <div className="bubble">
            <span className="speaker">🎅 Santa Claus</span>
            <Typed text={INTRO} onDone={() => setReady(true)} onTalk={setTyping} />
            {!musicOn && <p className="hint">🔊 Tap anywhere to start the music</p>}
            {ready && (
              <form className="form" onSubmit={submitName}>
                <input
                  autoFocus
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  maxLength={30}
                  aria-label="Your name"
                />
                <div className="pills" role="radiogroup" aria-label="Girl or boy">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={gender === 'girl'}
                    className={`pill ${gender === 'girl' ? 'on' : ''}`}
                    onClick={() => pickGender('girl')}
                  >
                    👧 Girl
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={gender === 'boy'}
                    className={`pill ${gender === 'boy' ? 'on' : ''}`}
                    onClick={() => pickGender('boy')}
                  >
                    👦 Boy
                  </button>
                </div>
                <button type="submit" className="btn yes" disabled={!name.trim() || !gender}>
                  Tell Santa 🎅
                </button>
              </form>
            )}
          </div>
        )}

        {step === 'ask' && (
          <div className="bubble">
            <span className="speaker">🎅 Santa Claus</span>
            <Typed text={ASK(display)} onDone={() => setReady(true)} onTalk={setTyping} />

            {ready && (
              <>
                <div className="choices">
                  <button className="btn yes" style={{ transform: `scale(${yesScale})` }} onClick={sayYes}>
                    Yes 😇
                  </button>
                  {noPos && <span className="no-placeholder" />}
                  <button
                    ref={noRef}
                    className={`btn no ${noPos ? 'flying' : ''}`}
                    style={noPos ? { left: noPos.x, top: noPos.y } : undefined}
                    onMouseEnter={dodge}
                    onTouchStart={(e) => {
                      e.preventDefault()
                      dodge()
                    }}
                    onClick={clickNo}
                  >
                    No 😈
                  </button>
                </div>
                <p key={roastKey} className={`roast ${roast ? 'show' : ''}`} role="status">
                  {roast || ' '}
                </p>
                {dodges > 0 && <span className="chip">🏃 No-button escapes: {dodges}</span>}
              </>
            )}
          </div>
        )}

        {step === 'yes' && phase === 'hype' && (
          <div className="bubble">
            <span className="speaker">🎅 Santa Claus</span>
            <div className="seal" aria-hidden="true">
              <span>NICE<br />LIST<br />✓</span>
            </div>
            <h2 className="big">You're a good person, {display}! 🎄</h2>
            <Typed text={hype} speed={22} onDone={() => setReady(true)} onTalk={setTyping} />
            {ready && (
              <>
                <div className="stats">
                  {STATS.map(([label, val], i) => (
                    <div className="stat" key={label} style={{ '--d': `${i * 0.25}s` }}>
                      <span className="stat-label">{label}</span>
                      <span className="bar">
                        <i className={val === '0%' ? 'zero' : ''} />
                      </span>
                      <span className="stat-val">{val}</span>
                    </div>
                  ))}
                </div>
                <div className="cta">
                  <button className="btn gold big-btn" onClick={playSecretSanta}>
                    🎅 Play Secret Santa
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {step === 'yes' && phase === 'shaking' && (
          <div className="bubble center">
            <span className="speaker">🎅 Santa Claus</span>
            <div className="gift shaking">🎁</div>
            <h2 className="big">Ho ho ho! Picking your secret gift… 🤫</h2>
            <p className="speech">Don't peek!</p>
          </div>
        )}

        {step === 'yes' && phase === 'gift' && gift && (
          <div className="bubble center">
            <span className="speaker">🎅 Santa Claus</span>
            <p className="tag">🎁 Your Secret Santa gift is…</p>
            <div className={`gift-emoji ${showOffice ? 'small' : ''}`}>{gift.emoji}</div>
            <h2 className="big">{gift.title}</h2>
            <Typed
              key={gift.title}
              text={gift.quip}
              speed={20}
              onTalk={setTyping}
              onDone={() => later(() => setShowOffice(true), 900)}
            />
            {!showOffice && <span className="chip from">From: your Secret Santa 🤫</span>}

            {showOffice && (
              <div className="office-card">
                <p className="tag">📩 One more thing from Santa…</p>
                <Typed key="office" text={officeLine} speed={22} onTalk={setTyping} />
                <p className="sign">— Santa Claus, Chief Gift Officer 🎅</p>
                <span className="chip">🎁 One gift per person. No refunds, no exchanges!</span>
              </div>
            )}
          </div>
        )}
      </main>
    </>
  )
}
