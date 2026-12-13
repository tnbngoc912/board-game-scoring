'use client'

import { useEffect, useRef } from 'react'
import { useChristmasTheme } from '../../hooks/useChristmasTheme'

export function ChristmasSnowfall() {
  const { enabled } = useChristmasTheme()
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!enabled) return
    if (typeof window === 'undefined') return

    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (mediaQuery?.matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let animId = 0
    let isPaused = document.hidden

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const count = width < 640 ? 28 : 44
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.6 + Math.random() * 2.8,
      speedY: 0.45 + Math.random() * 0.85,
      driftPhase: Math.random() * Math.PI * 2,
      driftSpeed: 0.008 + Math.random() * 0.015,
      driftAmp: 0.35 + Math.random() * 0.65,
      alpha: 0.5 + Math.random() * 0.42,
    }))

    const draw = () => {
      if (isPaused) return
      ctx.clearRect(0, 0, width, height)

      for (const f of flakes) {
        f.driftPhase += f.driftSpeed
        f.y += f.speedY
        f.x += Math.sin(f.driftPhase) * f.driftAmp

        if (f.y > height + f.r) {
          f.y = -f.r * 2
          f.x = Math.random() * width
        }
        if (f.x > width + f.r) f.x = -f.r
        if (f.x < -f.r) f.x = width + f.r

        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha.toFixed(2)})`
        ctx.shadowColor = 'rgba(147, 101, 63, 0.28)'
        ctx.shadowBlur = 3
        ctx.fill()
      }

      animId = window.requestAnimationFrame(draw)
    }

    const handleVisibility = () => {
      isPaused = document.hidden
      if (!isPaused) {
        animId = window.requestAnimationFrame(draw)
      } else if (animId) {
        window.cancelAnimationFrame(animId)
      }
    }

    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', handleVisibility)

    if (!isPaused) {
      animId = window.requestAnimationFrame(draw)
    }

    return () => {
      if (animId) window.cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [enabled])

  if (!enabled) return null

  return <canvas ref={canvasRef} className="christmas-snowfall-canvas" aria-hidden="true" />
}
