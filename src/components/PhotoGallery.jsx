import { useEffect, useRef, useState } from 'react'
import { gallery } from '../data/content.js'

export default function PhotoGallery() {
  const [active, setActive] = useState(null)
  const railRef = useRef(null)
  const photos = gallery.photos

  // Auto-swipe with a resting beat between frames. Two identical sets let it
  // wrap by exactly one set width, so the loop is seamless.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rail = railRef.current
    if (!rail) return

    let raf
    let pausedUntil = 0
    let idleUntil = performance.now() + 900
    let animation = null
    let mouseOver = false

    const pause = () => {
      pausedUntil = performance.now() + 900
      animation = null
    }
    const release = () => { pausedUntil = performance.now() + 500 }
    const onEnter = (event) => { if (event.pointerType === 'mouse') mouseOver = true }
    const onLeave = (event) => { if (event.pointerType === 'mouse') mouseOver = false }
    const loopWidth = () => {
      const first = rail.children[0]
      const marker = rail.children[photos.length]
      return marker && first ? marker.offsetLeft - first.offsetLeft : 0
    }

    const tick = (now) => {
      const width = loopWidth()
      const canMove = width > 0 && now > pausedUntil && now > idleUntil && !mouseOver

      if (canMove && !animation) {
        const first = rail.children[0]
        const next = rail.children[1]
        animation = {
          from: rail.scrollLeft,
          to: rail.scrollLeft + (next.offsetLeft - first.offsetLeft),
          start: now,
          duration: 750,
        }
      }

      if (animation) {
        const t = Math.min(1, (now - animation.start) / animation.duration)
        const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
        rail.scrollLeft = animation.from + (animation.to - animation.from) * eased
        if (width > 0 && rail.scrollLeft >= width) rail.scrollLeft -= width
        if (t >= 1) {
          animation = null
          idleUntil = now + 1100
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    rail.addEventListener('pointerenter', onEnter)
    rail.addEventListener('pointerleave', onLeave)
    rail.addEventListener('pointermove', pause)
    rail.addEventListener('pointerdown', pause)
    rail.addEventListener('pointerup', release)
    rail.addEventListener('pointercancel', release)
    rail.addEventListener('touchend', release, { passive: true })
    rail.addEventListener('wheel', pause, { passive: true })
    rail.addEventListener('focusin', pause)
    return () => {
      cancelAnimationFrame(raf)
      rail.removeEventListener('pointerenter', onEnter)
      rail.removeEventListener('pointerleave', onLeave)
      rail.removeEventListener('pointermove', pause)
      rail.removeEventListener('pointerdown', pause)
      rail.removeEventListener('pointerup', release)
      rail.removeEventListener('pointercancel', release)
      rail.removeEventListener('touchend', release)
      rail.removeEventListener('wheel', pause)
      rail.removeEventListener('focusin', pause)
    }
  }, [photos.length])

  const step = (direction) => {
    setActive((index) => (index + direction + photos.length) % photos.length)
  }

  useEffect(() => {
    if (active === null) return
    const onKey = (event) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowLeft') step(-1)
      if (event.key === 'ArrowRight') step(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <section className="section gallery-section" id="photos">
      <div className="section__inner">
        <header className="gallery-head reveal">
          <p className="section-eyebrow">{gallery.eyebrow}</p>
          <h2 className="section-title">{gallery.heading}</h2>
          <p className="section-english">{gallery.english}</p>
          <p className="gallery-hint">{gallery.hint}</p>
        </header>

        <div className="photo-rail" ref={railRef}>
          {[...photos, ...photos].map((photo, index) => {
            const original = index % photos.length
            return (
              <button
                className={`photo-card reveal ${original === 2 ? 'photo-card--glow' : ''}`}
                key={`${photo.src}-${index}`}
                type="button"
                onClick={() => setActive(original)}
                aria-label={`Open photo ${original + 1}: ${photo.alt}`}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <span className="photo-card__label">
                  {String(original + 1).padStart(2, '0')} <i>·</i> {photo.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setActive(null)}>
          <button
            className="lightbox__close"
            type="button"
            aria-label="Close photo"
            onClick={(event) => { event.stopPropagation(); setActive(null) }}
          >
            ×
          </button>
          <button
            className="lightbox__nav lightbox__nav--prev"
            type="button"
            aria-label="Previous photo"
            onClick={(event) => { event.stopPropagation(); step(-1) }}
          >
            ‹
          </button>
          <figure className="lightbox__figure" onClick={(event) => event.stopPropagation()}>
            <img src={photos[active].src} alt={photos[active].alt} />
            <figcaption>{photos[active].label}</figcaption>
          </figure>
          <button
            className="lightbox__nav lightbox__nav--next"
            type="button"
            aria-label="Next photo"
            onClick={(event) => { event.stopPropagation(); step(1) }}
          >
            ›
          </button>
        </div>
      )}
    </section>
  )
}
