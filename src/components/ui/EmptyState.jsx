import React from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Button } from './Button'

export function EmptyState({
  imageSrc,
  title,
  description,
  actionText,
  onAction,
  action,
  imageWidth = 120,
  imageHeight = 120,
}) {
  const tHome = useTranslations('home')
  const resolvedTitle = title ?? tHome('setup.noResultsTitle')

  if (imageSrc) {
    return (
      <div className="custom-empty-state-container">
        <div className="custom-empty-state-image">
          <Image
            src={imageSrc}
            alt={resolvedTitle}
            width={imageWidth}
            height={imageHeight}
            priority
          />
        </div>
        <div className="custom-empty-state-text">{resolvedTitle}</div>
        {description && <div className="custom-empty-state-description">{description}</div>}
        {actionText && onAction && (
          <Button variant="primary" onClick={onAction}>
            {actionText}
          </Button>
        )}
        {action}
      </div>
    )
  }

  return (
    <div className="paper-card empty-state">
      <h2>{resolvedTitle}</h2>
      {description ? <p>{description}</p> : null}
      {action || null}
    </div>
  )
}
