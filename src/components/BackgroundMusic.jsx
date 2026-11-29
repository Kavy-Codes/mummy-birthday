import { useEffect, useRef } from 'react'

export default function BackgroundMusic() {
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.45

    // Try immediately; if the browser blocks it, start on the first tap.
    audio.play().catch(() => {})
    const start = () => audio.play().catch(() => {})
    document.addEventListener('pointerdown', start)

    return () => {
      document.removeEventListener('pointerdown', start)
      audio.pause()
    }
  }, [])

  return <audio ref={audioRef} src="./bdayviolen.mp3" loop preload="auto" />
}
