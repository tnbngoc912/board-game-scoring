'use client'

import React from 'react'

const LANTERN_COUNT = 10

export function TetLanternsStrip() {
  return (
    <div className="tet-lanterns-strip" aria-hidden="true">
      <span className="tet-lanterns-wire" />
      {Array.from({ length: LANTERN_COUNT }).map((_, idx) => (
        <span key={idx} className="tet-lantern">
          <span className="tet-lantern-cap" />
          <span className="tet-lantern-body" />
          <span className="tet-lantern-tassel" />
        </span>
      ))}
    </div>
  )
}

export function TetBlossomBadge() {
  return (
    <svg
      className="tet-blossom-badge"
      viewBox="0 0 28 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Lá xanh non */}
      <ellipse cx="18.5" cy="18.5" rx="4.5" ry="2.2" transform="rotate(28 18.5 18.5)" fill="#4CAF67" />
      <ellipse cx="7" cy="17.5" rx="3.8" ry="1.8" transform="rotate(-32 7 17.5)" fill="#5CC477" />
      {/* 5 cánh hoa mai vàng */}
      <circle cx="13" cy="6.5" r="3.4" fill="#FFD447" />
      <circle cx="18.2" cy="10.2" r="3.4" fill="#FFD447" />
      <circle cx="16.2" cy="16" r="3.4" fill="#FFCA28" />
      <circle cx="9.8" cy="16" r="3.4" fill="#FFCA28" />
      <circle cx="7.8" cy="10.2" r="3.4" fill="#FFD447" />
      {/* Nhụy hoa cam đỏ */}
      <circle cx="13" cy="11.8" r="2.2" fill="#E65100" />
      <circle cx="13" cy="11.8" r="1" fill="#FFF3C4" />
    </svg>
  )
}
