import { useEffect, useRef } from 'react'

export default function BackgroundMusic() {
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.45
    audio.muted = true

    const removeUnmute = () => {
      document.removeEventListener('pointerdown', tryUnmute)
      document.removeEventListener('touchstart', tryUnmute)
      document.removeEventListener('keydown', tryUnmute)
    }
    const tryUnmute = () => {
      audio.muted = false
      audio.play().then(removeUnmute).catch(() => {
        // Keep the muted stream playing; a real interaction will unmute it.
        audio.muted = true
        audio.play().catch(() => {})
      })
    }

    // Muted autoplay is allowed on mobile. Start it immediately, then try to
    // unmute shortly after, or on the first real interaction.
    const start = () => audio.play().catch(() => {})
    start()
    audio.addEventListener('canplay', start)
    audio.addEventListener('loadeddata', start)
    const unmuteTimer = window.setTimeout(tryUnmute, 700)
    document.addEventListener('pointerdown', tryUnmute)
    document.addEventListener('touchstart', tryUnmute, { passive: true })
    document.addEventListener('keydown', tryUnmute)

    return () => {
      window.clearTimeout(unmuteTimer)
      audio.removeEventListener('canplay', start)
      audio.removeEventListener('loadeddata', start)
      removeUnmute()
      audio.pause()
    }
  }, [])

  return <audio ref={audioRef} src="./bdayviolen.mp3" autoPlay muted loop playsInline preload="auto" />
}
