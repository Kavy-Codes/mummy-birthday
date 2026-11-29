import { useEffect, useRef } from 'react'

export default function BackgroundMusic() {
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.45

    const attempt = () => audio.play().catch(() => {})
    attempt()
    audio.addEventListener('canplay', attempt)
    window.addEventListener('load', attempt)

    return () => {
      audio.removeEventListener('canplay', attempt)
      window.removeEventListener('load', attempt)
      audio.pause()
    }
  }, [])

  return <audio ref={audioRef} src="./bdayviolen.mp3" autoPlay loop preload="auto" />
}
