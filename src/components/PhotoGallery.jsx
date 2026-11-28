import { useEffect, useState } from 'react'
import { gallery } from '../data/content.js'

export default function PhotoGallery() {
  const [active, setActive] = useState(null)
  const photos = gallery.photos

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

        <div className="photo-rail">
          {photos.map((photo, index) => (
            <button
              className="photo-card reveal"
              key={photo.src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Open photo ${index + 1}: ${photo.alt}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <span className="photo-card__label">
                {String(index + 1).padStart(2, '0')} <i>·</i> {photo.label}
              </span>
            </button>
          ))}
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
