import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import confetti from 'canvas-confetti'
import { dateCard, hero, love, cake, letter, footer } from './data/content.js'
import CakeExperience from './components/CakeExperience.jsx'
import PhotoGallery from './components/PhotoGallery.jsx'
import BackgroundMusic from './components/BackgroundMusic.jsx'

gsap.registerPlugin(ScrollTrigger)

function useTopOnLoad() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'

    let locked = true
    const reset = () => { if (locked) window.scrollTo(0, 0) }
    const unlock = () => {
      locked = false
      window.clearInterval(interval)
      window.clearTimeout(stop)
      window.removeEventListener('wheel', unlock)
      window.removeEventListener('touchmove', unlock)
      window.removeEventListener('keydown', unlock)
      window.removeEventListener('click', unlockForAnchor)
      window.removeEventListener('pageshow', reset)
    }
    const unlockForAnchor = (event) => {
      if (event.target.closest?.('a[href^="#"]')) unlock()
    }

    const interval = window.setInterval(reset, 40)
    const stop = window.setTimeout(unlock, 1800)
    window.addEventListener('wheel', unlock, { once: true, passive: true })
    window.addEventListener('touchmove', unlock, { once: true, passive: true })
    window.addEventListener('keydown', unlock, { once: true })
    window.addEventListener('click', unlockForAnchor)
    window.addEventListener('pageshow', reset)

    return unlock
  }, [])
}

function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      anchors: { offset: -74 },
    })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])
}

function useCinematicMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-line > span', {
        yPercent: 105, opacity: 0, duration: 1.4, stagger: 0.16, delay: 0.9, ease: 'power3.out',
      })
      gsap.from('.hero-kicker, .hero-sub, .hero-sub-en, .hero-cta, .hero__seal, .hero__rose, .rose-hint', {
        opacity: 0, y: 24, duration: 1.2, stagger: 0.1, delay: 1.3, ease: 'power2.out',
      })
      gsap.to('.hero__rose', {
        yPercent: 24, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
      })
      gsap.to('.hero__title', {
        yPercent: -12, opacity: 0.35, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
      })
      gsap.to('.glow--one', {
        yPercent: 40, ease: 'none',
        scrollTrigger: { trigger: '.page', start: 'top top', end: 'bottom bottom', scrub: 1.4 },
      })
      gsap.to('.glow--two', {
        yPercent: -28, ease: 'none',
        scrollTrigger: { trigger: '.page', start: 'top top', end: 'bottom bottom', scrub: 1.4 },
      })
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, {
          opacity: 0, y: 32, duration: 1.1, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })
      gsap.from('.letter__paper p', {
        opacity: 0, y: 14, duration: 0.9, stagger: 0.12, ease: 'power2.out',
        scrollTrigger: { trigger: '.letter__paper', start: 'top 85%', once: true },
      })
    })
    return () => ctx.revert()
  }, [])
}

function FloatingDust() {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let raf
    let dust = []
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dust = Array.from({ length: window.innerWidth < 600 ? 22 : 38 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1 + Math.random() * 2.6,
        vy: 0.12 + Math.random() * 0.28,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.06 + Math.random() * 0.14,
      }))
    }
    resize()
    window.addEventListener('resize', resize)
    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      dust.forEach((p) => {
        p.y += p.vy
        p.phase += 0.005
        ctx.save()
        ctx.translate(p.x + Math.sin(p.phase) * 10, p.y)
        ctx.globalAlpha = p.alpha
        ctx.fillStyle = '#B98D6D'
        ctx.beginPath()
        ctx.arc(0, 0, p.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
        if (p.y > window.innerHeight + 8) p.y = -8
      })
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])
  return <canvas className="dust" ref={ref} aria-hidden="true" />
}

export default function App() {
  const [surprise, setSurprise] = useState(false)
  const [introDone, setIntroDone] = useState(false)
  const surpriseTimer = useRef(null)
  useTopOnLoad()
  useSmoothScroll()
  useCinematicMotion()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIntroDone(true)
      return
    }
    const timer = window.setTimeout(() => setIntroDone(true), 2600)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => () => window.clearTimeout(surpriseTimer.current), [])

  const popRose = () => {
    setSurprise(true)
    confetti({
      particleCount: 48,
      spread: 64,
      startVelocity: 22,
      scalar: 0.8,
      origin: { x: 0.82, y: 0.72 },
      colors: ['#D6B98A', '#C99A96', '#B9837A', '#FFF6E8'],
    })
    window.clearTimeout(surpriseTimer.current)
    surpriseTimer.current = window.setTimeout(() => setSurprise(false), 4200)
  }

  return (
    <div className="page">
      <div className="glow glow--one" aria-hidden="true" />
      <div className="glow glow--two" aria-hidden="true" />
      <FloatingDust />
      <div className="grain" aria-hidden="true" />
      <BackgroundMusic />

      {!introDone && (
        <div className="intro" aria-hidden="true">
          <div className="intro__inner">
            <span className="intro__mark">मम्मी</span>
            <span className="intro__rule" />
            <span className="intro__text">जन्मदिन की हार्दिक शुभकामनाएँ</span>
          </div>
        </div>
      )}

      <main>
        <section className={`hero ${surprise ? 'hero--surprise' : ''}`} id="top">
          <span className="hero__watermark" aria-hidden="true">माँ</span>
          <div className="hero__inner">
            <p className="hero-kicker hero__kicker">{hero.kicker}</p>
            <h1 className="hero__title">
              <span className="hero-line"><span>{hero.lineOne}</span></span>
              <span className="hero-line"><span>{hero.lineTwo}</span></span>
              <span className="hero-line"><span><b>{hero.accent}</b></span></span>
            </h1>
            <div className="hero__row">
              <div>
                <p className="hero-sub hero__sub">{hero.sub}</p>
                <p className="hero-sub-en hero__sub-en">{hero.subEnglish}</p>
              </div>
              <a className="hero-cta hero__cta" href="#love">
                <span className="hero-cta__label">{hero.cta}</span>
                <span className="hero-cta__arrow">↓</span>
              </a>
            </div>
            <div className="hero__seal" aria-hidden="true">
              {hero.seal.map((s) => <span key={s}>{s}</span>)}
            </div>
          </div>

          <button type="button" className="hero__rose" onClick={popRose} aria-label="A little surprise for Mummy">
            <img src="./art/pressed-rose.jpg" alt="" />
          </button>
          <span className="rose-hint" aria-hidden="true">{hero.surpriseHint}</span>
          <div className={`rose-note ${surprise ? 'is-on' : ''}`} aria-live="polite">
            <p>{hero.surprise[0]}</p>
            <p>{hero.surprise[1]}</p>
          </div>
          <p className="hero__scroll" aria-hidden="true">Candles ahead &nbsp;·&nbsp; मोमबत्तियाँ आगे ↓</p>
        </section>

        <div className="soft-divider" aria-hidden="true"><span>✦</span></div>

        <section className="date-section" id="date">
          <div className="section__inner date-card reveal">
            <p className="section-eyebrow">{dateCard.eyebrow}</p>
            <div className="date-card__body">
              <div className="date-card__calendar" role="img" aria-label="29 November 2026">
                <div className="cal-head">
                  <span>{dateCard.month}</span>
                  <span>{dateCard.year}</span>
                </div>
                <div className="cal-week">
                  {dateCard.weekdays.map((day, i) => <span key={i}>{day}</span>)}
                </div>
                <div className="cal-grid">
                  {dateCard.days.map((day) => (
                    <span key={day} className={day === dateCard.highlighted ? 'is-today' : ''}>{day}</span>
                  ))}
                </div>
              </div>
              <div className="date-card__copy">
                <h2 className="section-title">{dateCard.title}</h2>
                <p className="section-sub">{dateCard.sub}</p>
                <p className="section-english">{dateCard.note}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section love" id="love">
          <div className="section__inner">
            <p className="section-eyebrow reveal">{love.eyebrow}</p>
            <h2 className="section-title reveal">{love.heading}</h2>
            <p className="section-english reveal">{love.english}</p>
            <div className="love-list">
              {love.items.map((item) => (
                <article className="love-item reveal" key={item.no}>
                  <span className="love-item__no">{item.no}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.line}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <PhotoGallery />

        <CakeExperience />

        <section className="section letter" id="letter">
          <div className="section__inner letter__inner">
            <p className="section-eyebrow reveal">{letter.eyebrow}</p>
            <h2 className="section-title reveal">{letter.heading}</h2>
            <p className="section-english reveal">{letter.english}</p>
            <div className="letter__paper reveal">
              {letter.lines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
              <div className="letter__sign">
                <span>{letter.signature}</span>
                <strong>{letter.signOff}</strong>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__ornament" aria-hidden="true">✦ &nbsp; ✦ &nbsp; ✦</div>
        <p>{footer.line}</p>
        <small>{footer.small}</small>
      </footer>
    </div>
  )
}
