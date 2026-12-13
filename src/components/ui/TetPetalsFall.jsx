'use client'

import { useEffect, useRef } from 'react'
import { useActiveSeason } from '../../hooks/useChristmasTheme'

const PETAL_PALETTES = [
  { fill: '#ffd447', edge: '#e09f1f' }, // Hoa mai vàng tươi
  { fill: '#ffe074', edge: '#d99a1e' }, // Hoa mai vàng nhạt
  { fill: '#ffb3c6', edge: '#e06b88' }, // Hoa đào hồng phớt
  { fill: '#ff8fab', edge: '#d65a79' }, // Hoa đào hồng đậm
]

export function TetPetalsFall() {
  const { season } = useActiveSeason()
  const enabled = season === 'tet'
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

    const count = width < 640 ? 22 : 34
    const petals = Array.from({ length: count }, (_, idx) => {
      const palette = PETAL_PALETTES[idx % PETAL_PALETTES.length]
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: 3.4 + Math.random() * 3.2,
        speedY: 0.48 + Math.random() * 0.72,
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: 0.01 + Math.random() * 0.016,
        driftAmp: 0.45 + Math.random() * 0.7,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.032,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: 0.02 + Math.random() * 0.025,
        alpha: 0.62 + Math.random() * 0.3,
        palette,
      }
    })

    const draw = () => {
      if (isPaused) return
      ctx.clearRect(0, 0, width, height)

      for (const p of petals) {
        p.driftPhase += p.driftSpeed
        p.flipPhase += p.flipSpeed
        p.rotation += p.rotSpeed
        p.y += p.speedY
        p.x += Math.sin(p.driftPhase) * p.driftAmp

        if (p.y > height + p.size * 2) {
          p.y = -p.size * 2
          p.x = Math.random() * width
        }
        if (p.x > width + p.size * 2) p.x = -p.size * 2
        if (p.x < -p.size * 2) p.x = width + p.size * 2

        const scaleY = 0.45 + Math.abs(Math.cos(p.flipPhase)) * 0.55

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.scale(1, scaleY)
        ctx.globalAlpha = p.alpha

        // Vẽ cánh hoa mềm mại (giọt nước bo tròn)
        ctx.beginPath()
        ctx.moveTo(0, -p.size)
        ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.6, p.size * 0.85, p.size * 0.7, 0, p.size)
        ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.7, -p.size * 0.9, -p.size * 0.6, 0, -p.size)
        ctx.closePath()

        ctx.fillStyle = p.palette.fill
        ctx.fill()
        ctx.lineWidth = 0.6
        ctx.strokeStyle = p.palette.edge
        ctx.stroke()

        ctx.restore()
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

  return <canvas ref={canvasRef} className="tet-petals-canvas" aria-hidden="true" />
}
