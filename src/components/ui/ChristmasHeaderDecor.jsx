'use client'

import React from 'react'
import { Snowflake } from 'lucide-react'

const BULB_COLORS = ['gold', 'red', 'green', 'warm', 'red', 'gold', 'green', 'warm', 'red', 'gold', 'green', 'warm']

export function ChristmasLightsStrip() {
  return (
    <div className="christmas-lights-strip" aria-hidden="true">
      <span className="christmas-lights-wire" />
      {BULB_COLORS.map((color, idx) => (
        <span key={idx} className={`christmas-bulb christmas-bulb--${color}`} />
      ))}
    </div>
  )
}

export function ChristmasSantaHat() {
  return (
    <svg
      className="christmas-santa-hat"
      viewBox="0 0 28 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M5 16C7 7 15 2 23 6C19 7 18 11 19 16H5Z" fill="#D9382E" />
      <rect x="3" y="15" width="18" height="4.5" rx="2.25" fill="#FFFDF9" />
      <circle cx="24" cy="7" r="2.6" fill="#FFFDF9" />
    </svg>
  )
}

export function ChristmasToggleButton({ enabled, onToggle }) {
  return (
    <button
      type="button"
      className={`christmas-toggle-btn${enabled ? ' christmas-toggle-btn--active' : ''}`}
      onClick={onToggle}
      aria-label={enabled ? 'Tắt không khí Giáng Sinh' : 'Bật không khí Giáng Sinh'}
      aria-pressed={enabled}
      title={enabled ? 'Tắt hiệu ứng Giáng Sinh' : 'Bật hiệu ứng Giáng Sinh'}
    >
      <Snowflake size={16} strokeWidth={2.2} />
    </button>
  )
}
