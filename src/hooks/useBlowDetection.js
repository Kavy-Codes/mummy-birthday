import { useCallback, useEffect, useRef, useState } from 'react'

/*
 * A calmer, more honest blow detector than the old "average volume" trick.
 * - reads the actual waveform (time-domain RMS), not a frequency average
 * - calibrates the room for half a second before listening
 * - requires a sustained breath before putting a candle out
 * - has a cooldown, so one long breath cannot wipe the whole cake
 * - never stores or sends audio anywhere
 */
export function useBlowDetection({ sensitivity = 3, onBlow }) {
  const [status, setStatus] = useState('idle')
  const [level, setLevel] = useState(0)
  const [threshold, setThreshold] = useState(0)

  const onBlowRef = useRef(onBlow)
  const sensitivityRef = useRef(sensitivity)
  const ctxRef = useRef(null)
  const streamRef = useRef(null)
  const analyserRef = useRef(null)
  const frameRef = useRef(null)
  const aliveRef = useRef(false)

  useEffect(() => {
    onBlowRef.current = onBlow
  }, [onBlow])

  useEffect(() => {
    sensitivityRef.current = sensitivity
  }, [sensitivity])

  const stop = useCallback(() => {
    aliveRef.current = false
    if (frameRef.current) cancelAnimationFrame(frameRef.current)
    frameRef.current = null
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    if (ctxRef.current && ctxRef.current.state !== 'closed') {
      ctxRef.current.close().catch(() => {})
      ctxRef.current = null
    }
    analyserRef.current = null
    setLevel(0)
    setStatus('idle')
  }, [])

  const start = useCallback(async () => {
    if (aliveRef.current) return

    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!navigator.mediaDevices?.getUserMedia || !AudioCtx) {
      setStatus('unsupported')
      return
    }

    setStatus('requesting')
    let stream
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      })
    } catch {
      setStatus('denied')
      return
    }

    streamRef.current = stream
    const ctx = new AudioCtx()
    ctxRef.current = ctx
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume()
      } catch {
        // Some browsers need a second gesture; the fallback button still works.
      }
    }

    const analyser = ctx.createAnalyser()
    analyser.fftSize = 1024
    analyser.smoothingTimeConstant = 0.15
    ctx.createMediaStreamSource(stream).connect(analyser)
    analyserRef.current = analyser

    const samples = new Uint8Array(analyser.fftSize)
    const calibration = []
    let baseline = 0.006
    let smoothed = 0
    let aboveSince = 0
    let lastBlow = 0
    let frame = 0
    aliveRef.current = true
    setStatus('calibrating')

    const tick = () => {
      if (!aliveRef.current || !analyserRef.current) return
      analyserRef.current.getByteTimeDomainData(samples)

      let sumSquares = 0
      for (let i = 0; i < samples.length; i += 1) {
        const value = (samples[i] - 128) / 128
        sumSquares += value * value
      }
      const rms = Math.sqrt(sumSquares / samples.length)
      smoothed = smoothed * 0.72 + rms * 0.28

      if (calibration.length < 30) {
        calibration.push(rms)
        if (calibration.length === 30) {
          const mean = calibration.reduce((a, b) => a + b, 0) / calibration.length
          baseline = Math.max(mean, 0.004)
          setStatus('listening')
        }
      } else {
        const levelIndex = Math.min(Math.max(sensitivityRef.current - 1, 0), 4)
        const ratios = [2.2, 1.9, 1.7, 1.5, 1.35]
        const offsets = [0.055, 0.036, 0.023, 0.014, 0.008]
        const trigger = baseline * ratios[levelIndex] + offsets[levelIndex]
        setThreshold(trigger)

        if (frame % 2 === 0) {
          setLevel(Math.min(1, smoothed / (trigger * 1.7)))
        }

        const now = performance.now()
        if (smoothed > trigger) {
          if (!aboveSince) aboveSince = now
          // A real breath, not a noise spike: hold it for ~120ms.
          if (now - aboveSince >= 120 && now - lastBlow >= 420) {
            lastBlow = now
            onBlowRef.current?.()
          }
        } else {
          aboveSince = 0
        }
      }

      frame += 1
      frameRef.current = requestAnimationFrame(tick)
    }

    tick()
  }, [])

  useEffect(() => stop, [stop])

  return { status, level, threshold, start, stop }
}
