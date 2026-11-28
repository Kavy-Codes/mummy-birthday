import { useCallback, useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { cake, site } from '../data/content.js'
import { useBlowDetection } from '../hooks/useBlowDetection.js'

const TOTAL = site.candles
const dev = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)])

// Six candles on the little top tier, six along the shoulders of the middle tier.
const TOP_X = [210, 252, 294, 336, 378, 420]
const MID_X = [128, 154, 180, 440, 466, 492]
const TOP_Y = 148
const MID_Y = 216

function Candle({ index, x, y, out, onBlow }) {
  const colour = ['c1', 'c2', 'c3'][index % 3]
  return (
    <g
      className={`cake-candle ${colour} ${out ? 'is-out' : ''}`}
      role="button"
      tabIndex={out ? -1 : 0}
      aria-label={`मोमबत्ती ${dev(index + 1)} बुझाएँ`}
      onClick={() => !out && onBlow(index)}
      onKeyDown={(e) => {
        if (!out && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onBlow(index)
        }
      }}
    >
      <rect className="cake-candle__hit" x={x - 21} y={y - 84} width="42" height="94" fill="transparent" />
      <path className="cake-candle__smoke" d={`M ${x} ${y - 64} q -7 -12 2 -22 q 8 -10 0 -20`} />
      <g className="cake-candle__flame">
        <ellipse cx={x} cy={y - 56} rx="8.5" ry="13" className="cake-candle__glow" />
        <ellipse cx={x} cy={y - 56} rx="4.5" ry="8" className="cake-candle__inner" />
      </g>
      <line x1={x} y1={y - 44} x2={x} y2={y - 50} className="cake-candle__wick" />
      <rect x={x - 5.5} y={y - 44} width="11" height="44" rx="3" className="cake-candle__stick" />
      <path d={`M ${x - 5.5} ${y - 36} h 11 M ${x - 5.5} ${y - 24} h 11 M ${x - 5.5} ${y - 12} h 11`} className="cake-candle__stripe" />
    </g>
  )
}

function CakeArt({ out, onBlow }) {
  return (
    <svg className="cake-art" viewBox="0 0 620 420" role="img" aria-label="Mummy ka teen-stariya birthday cake">
      <defs>
        <linearGradient id="tierBottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFBF4" />
          <stop offset="0.5" stopColor="#F6E3D8" />
          <stop offset="1" stopColor="#EBD0C4" />
        </linearGradient>
        <linearGradient id="tierMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFBF5" />
          <stop offset="0.55" stopColor="#F4DED2" />
          <stop offset="1" stopColor="#E9CDC0" />
        </linearGradient>
        <linearGradient id="tierTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFDF7" />
          <stop offset="1" stopColor="#F3DCCF" />
        </linearGradient>
        <linearGradient id="plate" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#D6B98A" stopOpacity="0.45" />
          <stop offset="0.5" stopColor="#F6E4C4" />
          <stop offset="1" stopColor="#D6B98A" stopOpacity="0.45" />
        </linearGradient>
        <filter id="flameGlow" x="-250%" y="-250%" width="600%" height="600%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* soft ground shadow */}
      <ellipse cx="310" cy="388" rx="252" ry="14" fill="#7A5850" opacity="0.1" />
      <rect x="55" y="360" width="510" height="18" rx="9" fill="url(#plate)" stroke="#D6B98A" strokeOpacity="0.5" />

      {/* bottom tier */}
      <path d="M70 292 Q310 272 550 292 L550 348 Q550 360 538 360 H82 Q70 360 70 348 Z" fill="url(#tierBottom)" stroke="#C9A896" strokeOpacity="0.35" />
      <path d="M70 292 Q310 272 550 292" fill="none" stroke="#D6B98A" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
      <path d="M84 304 Q310 286 536 304" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2" />
      <text x="310" y="338" textAnchor="middle" className="cake-art__text cake-art__text--bottom">{cake.onCake}</text>

      {/* middle tier */}
      <path d="M120 218 Q310 202 500 218 L500 282 Q500 292 490 292 H130 Q120 292 120 282 Z" fill="url(#tierMid)" stroke="#C9A896" strokeOpacity="0.32" />
      <path d="M120 218 Q310 202 500 218" fill="none" stroke="#D6B98A" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
      <text x="310" y="270" textAnchor="middle" className="cake-art__text cake-art__text--mid">Mummy · 49</text>

      {/* top tier */}
      <path d="M180 150 Q310 137 440 150 L440 208 Q440 218 430 218 H190 Q180 218 180 208 Z" fill="url(#tierTop)" stroke="#C9A896" strokeOpacity="0.3" />
      <path d="M180 150 Q310 137 440 150" fill="none" stroke="#D6B98A" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
      <text x="310" y="198" textAnchor="middle" className="cake-art__text cake-art__text--top">प्यार</text>

      {/* candles, drawn last so no tier overlaps a flame */}
      {MID_X.map((x, i) => (
        <Candle key={`m${i}`} index={i} x={x} y={MID_Y} out={out[i]} onBlow={onBlow} />
      ))}
      {TOP_X.map((x, i) => {
        const index = MID_X.length + i
        return <Candle key={`t${i}`} index={index} x={x} y={TOP_Y} out={out[index]} onBlow={onBlow} />
      })}
    </svg>
  )
}

export default function CakeExperience() {
  const [out, setOut] = useState(() => Array(TOTAL).fill(false))
  const [sensitivity, setSensitivity] = useState(3)
  const [phase, setPhase] = useState('ready')
  const doneRef = useRef(false)
  const holdRef = useRef(null)

  const extinguish = useCallback((index) => {
    setOut((prev) => {
      const i = index ?? prev.findIndex((v) => !v)
      if (i < 0 || prev[i]) return prev
      const next = [...prev]
      next[i] = true
      if (next.every(Boolean) && !doneRef.current) {
        doneRef.current = true
        setPhase('pause')
        window.setTimeout(() => {
          setPhase('wish')
          if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            confetti({
              particleCount: 110,
              spread: 80,
              startVelocity: 32,
              origin: { y: 0.62 },
              colors: ['#D6B98A', '#C99A96', '#B97F75', '#FAF4EC'],
            })
            window.setTimeout(() => confetti({
              particleCount: 60,
              spread: 110,
              origin: { y: 0.56 },
              colors: ['#D6B98A', '#EBCBB6', '#C99A96'],
            }), 360)
          }
        }, 1100)
      }
      return next
    })
  }, [])

  const { status, level, start } = useBlowDetection({ sensitivity, onBlow: extinguish })
  const listening = status === 'listening' || status === 'calibrating' || status === 'requesting'

  const stopHold = useCallback(() => {
    if (holdRef.current) {
      window.clearInterval(holdRef.current)
      holdRef.current = null
    }
  }, [])

  const startHold = useCallback(
    (event) => {
      if (event.type === 'keydown' && event.key !== ' ' && event.key !== 'Enter') return
      if (event.type === 'keydown') event.preventDefault()
      extinguish()
      stopHold()
      holdRef.current = window.setInterval(() => extinguish(), 320)
    },
    [extinguish, stopHold],
  )

  useEffect(() => stopHold, [stopHold])

  const relight = () => {
    stopHold()
    doneRef.current = false
    setOut(Array(TOTAL).fill(false))
    setPhase('ready')
  }

  const message =
    status === 'calibrating' ? cake.micCalibrating
      : status === 'listening' ? cake.micOn
        : status === 'denied' ? cake.micDenied
          : status === 'unsupported' ? cake.micUnsupported : null

  const remaining = TOTAL - out.filter(Boolean).length

  return (
    <section className="cake-section" id="cake">
      <div className="section__inner">
        <header className="cake-head reveal">
          <p className="section-eyebrow">{cake.eyebrow}</p>
          <h2 className="section-title">{cake.heading}</h2>
          <p className="section-sub">{cake.desc}</p>
          <p className="cake-english">{cake.english}</p>
        </header>

        <div className="cake-card reveal">
          <CakeArt out={out} onBlow={extinguish} />

          <div className="cake-bottom">
            <div className="cake-count" aria-live="polite">
              <strong>{dev(remaining)}</strong>
              <span>/ {dev(TOTAL)}</span>
              <small>{cake.remaining}</small>
            </div>

            {phase === 'ready' && (
              <>
                <div className="cake-actions">
                  <button type="button" className="cake-btn cake-btn--main" onClick={listening ? undefined : start} disabled={status === 'requesting'}>
                    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <rect x="9" y="2.5" width="6" height="11" rx="3" />
                      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21m-3.5 0h7" />
                    </svg>
                    {listening ? cake.micOn : cake.mic}
                  </button>
                  <button
                    type="button"
                    className="cake-btn cake-btn--hold"
                    onPointerDown={startHold}
                    onPointerUp={stopHold}
                    onPointerLeave={stopHold}
                    onPointerCancel={stopHold}
                    onKeyDown={startHold}
                    onKeyUp={stopHold}
                    onBlur={stopHold}
                  >
                    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M12 2.5c4 4.6 6.5 7.5 6.5 11a6.5 6.5 0 1 1-13 0c0-3.5 2.5-6.4 6.5-11Z" />
                    </svg>
                    {cake.hold}
                  </button>
                </div>

                {message && <p className="cake-message" role="status">{message}</p>}
                {status === 'listening' && (
                  <div className="cake-meter" aria-hidden="true">
                    <span style={{ width: `${Math.min(100, level * 100)}%` }} />
                  </div>
                )}

                <details className="cake-settings">
                  <summary>{cake.settings}</summary>
                  <div className="cake-settings__row">
                    <span>{cake.levelLabel}</span>
                    <div className="cake-levels">
                      {cake.levels.map((l) => (
                        <button key={l.value} type="button" className={sensitivity === l.value ? 'is-active' : ''} onClick={() => setSensitivity(l.value)}>
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </details>

                <button type="button" className="cake-relight" onClick={relight}>{cake.relight}</button>
              </>
            )}

            {phase === 'pause' && <div className="cake-pause" aria-hidden="true"><i /></div>}

            {phase === 'wish' && (
              <div className="cake-wish" role="status">
                <p className="cake-wish__star">✦</p>
                <h3>{cake.wishTitle}</h3>
                <p>{cake.wishLine}</p>
                <p className="cake-wish__en">{cake.wishEnglish}</p>
                <a className="cake-wish__cta" href="#letter">{cake.wishCta} <span>↓</span></a>
                <button type="button" className="cake-relight" onClick={relight}>{cake.relight}</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
