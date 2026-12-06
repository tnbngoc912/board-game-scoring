import React from 'react'
import { getOptimizedImageUrl } from '../utils/imagePreloader'

export function GameCard({
  as = 'button',
  title,
  thumbnailUrl,
  fallbackText = 'BG',
  background,
  className = '',
  thumbClassName = '',
  contentClassName = '',
  priority = false,
  lazy = false,
  children,
  ...props
}) {
  const CardTag = as === 'article' ? 'article' : 'button'
  const imageSrc = getOptimizedImageUrl(thumbnailUrl, 160)

  return (
    <CardTag className={`game-card ${className}`.trim()} {...props}>
      <div
        className={`game-card-thumb ${thumbClassName}`.trim()}
        style={{ background }}
        aria-hidden="true"
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt=""
            width={80}
            height={80}
            loading={priority ? 'eager' : lazy ? 'lazy' : 'eager'}
            decoding="async"
            fetchPriority={priority ? 'high' : undefined}
            className="game-card-img"
          />
        ) : (
          <span>{fallbackText}</span>
        )}
      </div>
      <div className={`game-card-info ${contentClassName}`.trim()}>
        <h2>{title}</h2>
        {children}
      </div>
    </CardTag>
  )
}
