import { useEffect, useRef, useState } from 'react'

export default function BackgroundMusic() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.45

    const sync = () => setPlaying(!audio.paused)
    audio.addEventListener('play', sync)
    audio.addEventListener('pause', sync)

    // Browsers only allow audio after a gesture. Start gently on the first tap
    // anywhere, but leave the toggle to the user if that is what they tapped.
    const startOnFirstTap = (event) => {
      if (event.target.closest?.('.music-toggle')) return
      audio.play().catch(() => {})
    }
    document.addEventListener('pointerdown', startOnFirstTap)

    return () => {
      document.removeEventListener('pointerdown', startOnFirstTap)
      audio.removeEventListener('play', sync)
      audio.removeEventListener('pause', sync)
      audio.pause()
    }
  }, [])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) audio.play().catch(() => {})
    else audio.pause()
  }

  return (
    <>
      <audio ref={audioRef} src="./bdayviolen.mp3" loop preload="auto" />
      <button
        type="button"
        className={`music-toggle ${playing ? 'is-playing' : ''}`}
        onClick={toggle}
        aria-label={playing ? 'Pause music' : 'Play music'}
        aria-pressed={playing}
      >
        <span className="music-toggle__icon" aria-hidden="true">
          {playing ? (
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18V5l10-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="16" cy="16" r="3" />
            </svg>
          )}
        </span>
        <span className="music-toggle__label">{playing ? 'music on' : 'music'}</span>
      </button>
    </>
  )
}
