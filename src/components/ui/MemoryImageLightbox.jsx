'use client'

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Icon } from './Icon'
import { isRawImageLoaded, markRawImageLoaded, preloadRawImages } from '../../utils/imagePreloader'

const SWIPE_LOCK_THRESHOLD = 6
const SWIPE_DISTANCE_RATIO = 0.2
const SWIPE_MAX_DISTANCE_THRESHOLD = 80
const SWIPE_VELOCITY_THRESHOLD = 0.35
const SWIPE_VELOCITY_MIN_DISTANCE = 24
const EDGE_RESISTANCE_FACTOR = 0.28
const DOUBLE_TAP_DELAY = 280
const DOUBLE_TAP_MAX_DISTANCE = 28
const MAX_ZOOM_SCALE = 4
const DOUBLE_TAP_ZOOM_SCALE = 2

const LIGHTBOX_FADE_TRANSITION = { duration: 0.2, ease: 'easeOut' }
const LIGHTBOX_STAGE_TRANSITION = { duration: 0.22, ease: [0.22, 1, 0.36, 1] }

function clampIndex(index, length) {
  if (length <= 0) return 0
  return Math.max(0, Math.min(index, length - 1))
}

function LightboxSlide({
  image,
  src,
  alt,
  isActive,
  imageTransform,
  isZoomAnimating,
  loadingLabel,
}) {
  const imgRef = useRef(null)
  const [isLoaded, setIsLoaded] = useState(() => Boolean(src?.startsWith('data:') || isRawImageLoaded(src)))

  useLayoutEffect(() => {
    if (!src) return
    if (src.startsWith('data:') || isRawImageLoaded(src)) {
      setIsLoaded(true)
      return
    }
    const imgEl = imgRef.current
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      markRawImageLoaded(src)
      setIsLoaded(true)
      return
    }
    setIsLoaded(false)
  }, [src])

  const handleLoad = useCallback(() => {
    if (src) markRawImageLoaded(src)
    setIsLoaded(true)
  }, [src])

  const handleError = useCallback(() => {
    setIsLoaded(true)
  }, [])

  const transformStyle = isActive
    ? {
        transform: `translate3d(${imageTransform.x}px, ${imageTransform.y}px, 0) scale(${imageTransform.scale})`,
      }
    : undefined

  return (
    <div className="memory-lightbox-slide">
      {!isLoaded ? (
        <div className="memory-lightbox-spinner-wrap" role="status" aria-label={loadingLabel}>
          <span className="memory-lightbox-spinner" aria-hidden="true" />
        </div>
      ) : null}
      <img
        ref={imgRef}
        src={src || image.url}
        alt={alt}
        className={`memory-lightbox-img${isLoaded ? ' is-loaded' : ''}${isActive && isZoomAnimating ? ' is-zoom-animating' : ''}`}
        loading="eager"
        decoding="async"
        draggable={false}
        onLoad={handleLoad}
        onError={handleError}
        style={transformStyle}
      />
    </div>
  )
}

export function MemoryImageLightbox({
  images = [],
  activeIndex,
  onClose,
  onChange,
  toast,
  cachedUrls = [],
}) {
  const t = useTranslations('history')
  const tCommon = useTranslations('common')
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  const hasImages = images.length > 0
  const isOpen = activeIndex !== null && activeIndex !== undefined && hasImages

  // Giữ index cuối cùng khi đóng để exit animation không giật về slide 0
  const lastValidIndexRef = useRef(0)
  if (isOpen) {
    lastValidIndexRef.current = clampIndex(activeIndex, images.length)
  }
  const displayIndex = isOpen
    ? clampIndex(activeIndex, images.length)
    : clampIndex(lastValidIndexRef.current, images.length)

  const activeImage = hasImages ? images[displayIndex] : null

  // Đóng băng danh sách src đã giải quyết trong suốt 1 lần mở lightbox
  // để ưu tiên dùng data URL có sẵn (0ms) mà không đổi src giữa chừng gây nháy
  const resolvedSrcsRef = useRef([])
  const wasOpenRef = useRef(false)
  if (isOpen && !wasOpenRef.current) {
    resolvedSrcsRef.current = images.map((img, idx) => {
      const cached = cachedUrls[idx]
      if (typeof cached === 'string' && cached.startsWith('data:')) {
        return cached
      }
      return img?.url || ''
    })
  } else if (isOpen && resolvedSrcsRef.current.length !== images.length) {
    resolvedSrcsRef.current = images.map((img, idx) => {
      const existing = resolvedSrcsRef.current[idx]
      if (existing) return existing
      const cached = cachedUrls[idx]
      if (typeof cached === 'string' && cached.startsWith('data:')) {
        return cached
      }
      return img?.url || ''
    })
  }
  wasOpenRef.current = isOpen

  // Không animate track ở frame mở đầu tiên để mở đúng ảnh vừa bấm ngay lập tức
  const [canAnimateTrack, setCanAnimateTrack] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffsetX, setDragOffsetX] = useState(0)
  const [imageTransform, setImageTransform] = useState({ scale: 1, x: 0, y: 0 })
  const [isZoomAnimating, setIsZoomAnimating] = useState(false)

  const viewportRef = useRef(null)
  const imageTransformRef = useRef(imageTransform)
  const activePointersRef = useRef(new Map())
  const pinchStartRef = useRef(null)
  const panStartRef = useRef(null)
  const swipeStartRef = useRef(null)
  const lastTapRef = useRef({ time: 0, x: 0, y: 0 })
  const zoomAnimTimeoutRef = useRef(null)

  const applyImageTransform = useCallback((nextTransform, { animate = false } = {}) => {
    if (zoomAnimTimeoutRef.current) {
      clearTimeout(zoomAnimTimeoutRef.current)
      zoomAnimTimeoutRef.current = null
    }
    setIsZoomAnimating(animate)
    if (animate) {
      zoomAnimTimeoutRef.current = setTimeout(() => {
        setIsZoomAnimating(false)
        zoomAnimTimeoutRef.current = null
      }, 220)
    }
    imageTransformRef.current = nextTransform
    setImageTransform(nextTransform)
  }, [])

  useEffect(() => {
    return () => {
      if (zoomAnimTimeoutRef.current) {
        clearTimeout(zoomAnimTimeoutRef.current)
      }
    }
  }, [])

  const imagesKey = images.map((img) => img?.url || '').join('|')

  // Bật transition trượt track sau frame mở đầu tiên
  useEffect(() => {
    if (!isOpen) {
      setCanAnimateTrack(false)
      setIsDragging(false)
      setDragOffsetX(0)
      return undefined
    }

    const rafId = requestAnimationFrame(() => {
      setCanAnimateTrack(true)
    })
    return () => cancelAnimationFrame(rafId)
  }, [isOpen])

  // Preload toàn bộ ảnh trong lightbox ngay khi mở hoặc khi danh sách ảnh thay đổi
  useEffect(() => {
    if (!isOpen || !imagesKey) return
    preloadRawImages(imagesKey.split('|').filter(Boolean))
  }, [isOpen, imagesKey])

  const showPrevious = useCallback(() => {
    if (!isOpen || displayIndex <= 0) return
    onChange(displayIndex - 1)
  }, [displayIndex, isOpen, onChange])

  const showNext = useCallback(() => {
    if (!isOpen || displayIndex >= images.length - 1) return
    onChange(displayIndex + 1)
  }, [displayIndex, images.length, isOpen, onChange])

  useEffect(() => {
    if (!isOpen) return undefined

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') showPrevious()
      if (event.key === 'ArrowRight') showNext()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose, showNext, showPrevious])

  useEffect(() => {
    if (!isOpen) return
    activePointersRef.current.clear()
    pinchStartRef.current = null
    panStartRef.current = null
    swipeStartRef.current = null
    setIsDragging(false)
    setDragOffsetX(0)
    applyImageTransform({ scale: 1, x: 0, y: 0 })
  }, [isOpen, displayIndex, applyImageTransform])

  const handlePointerDown = useCallback((event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return

    activePointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId)
    } catch {
      // Một số môi trường/trình duyệt không hỗ trợ capture với synthetic event
    }

    if (activePointersRef.current.size >= 2) {
      const [firstPointer, secondPointer] = [...activePointersRef.current.values()]
      const distance = Math.hypot(secondPointer.x - firstPointer.x, secondPointer.y - firstPointer.y)

      pinchStartRef.current = {
        distance: Math.max(distance, 1),
        scale: imageTransformRef.current.scale,
      }
      panStartRef.current = null
      swipeStartRef.current = null
      setIsDragging(false)
      setDragOffsetX(0)
      return
    }

    if (imageTransformRef.current.scale > 1) {
      swipeStartRef.current = null
      panStartRef.current = {
        x: event.clientX,
        y: event.clientY,
        transform: imageTransformRef.current,
      }
      return
    }

    panStartRef.current = null
    swipeStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      time: Date.now(),
      lockedAxis: null,
    }
  }, [])

  const handlePointerMove = useCallback((event) => {
    if (!activePointersRef.current.has(event.pointerId)) return

    activePointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY })

    if (activePointersRef.current.size >= 2 && pinchStartRef.current) {
      const [firstPointer, secondPointer] = [...activePointersRef.current.values()]
      const distance = Math.hypot(secondPointer.x - firstPointer.x, secondPointer.y - firstPointer.y)
      const nextScale = Math.min(
        MAX_ZOOM_SCALE,
        Math.max(1, (distance / pinchStartRef.current.distance) * pinchStartRef.current.scale),
      )

      applyImageTransform({
        ...imageTransformRef.current,
        scale: nextScale,
        x: nextScale === 1 ? 0 : imageTransformRef.current.x,
        y: nextScale === 1 ? 0 : imageTransformRef.current.y,
      })
      return
    }

    if (imageTransformRef.current.scale > 1 && panStartRef.current) {
      const deltaX = event.clientX - panStartRef.current.x
      const deltaY = event.clientY - panStartRef.current.y

      applyImageTransform({
        scale: imageTransformRef.current.scale,
        x: panStartRef.current.transform.x + deltaX,
        y: panStartRef.current.transform.y + deltaY,
      })
      return
    }

    const swipeStart = swipeStartRef.current
    if (!swipeStart || images.length <= 1) return

    const deltaX = event.clientX - swipeStart.x
    const deltaY = event.clientY - swipeStart.y

    if (!swipeStart.lockedAxis) {
      if (Math.hypot(deltaX, deltaY) < SWIPE_LOCK_THRESHOLD) return
      if (Math.abs(deltaX) >= Math.abs(deltaY)) {
        swipeStart.lockedAxis = 'x'
        setIsDragging(true)
      } else {
        swipeStart.lockedAxis = 'y'
        return
      }
    }

    if (swipeStart.lockedAxis !== 'x') return

    const isPullingPastStart = displayIndex === 0 && deltaX > 0
    const isPullingPastEnd = displayIndex === images.length - 1 && deltaX < 0
    const effectiveOffset = (isPullingPastStart || isPullingPastEnd)
      ? Math.round(deltaX * EDGE_RESISTANCE_FACTOR)
      : deltaX

    setDragOffsetX(effectiveOffset)
  }, [applyImageTransform, displayIndex, images.length])

  const handlePointerEnd = useCallback((event) => {
    if (!activePointersRef.current.has(event.pointerId)) return

    activePointersRef.current.delete(event.pointerId)
    try {
      event.currentTarget.releasePointerCapture?.(event.pointerId)
    } catch {
      // Bỏ qua nếu pointer không còn được capture
    }

    if (pinchStartRef.current && activePointersRef.current.size < 2) {
      pinchStartRef.current = null
      if (activePointersRef.current.size === 1 && imageTransformRef.current.scale > 1) {
        const [remaining] = [...activePointersRef.current.values()]
        panStartRef.current = {
          x: remaining.x,
          y: remaining.y,
          transform: imageTransformRef.current,
        }
      }
    }

    if (activePointersRef.current.size > 0) return

    const swipeStart = swipeStartRef.current
    const panStart = panStartRef.current
    swipeStartRef.current = null
    panStartRef.current = null

    if (swipeStart?.lockedAxis === 'x' && images.length > 1) {
      const deltaX = event.clientX - swipeStart.x
      const elapsed = Math.max(Date.now() - swipeStart.time, 1)
      const velocity = deltaX / elapsed
      const viewportWidth = viewportRef.current?.clientWidth || window.innerWidth || 375
      const distanceThreshold = Math.min(viewportWidth * SWIPE_DISTANCE_RATIO, SWIPE_MAX_DISTANCE_THRESHOLD)
      const shouldSwitch =
        Math.abs(deltaX) >= distanceThreshold ||
        (Math.abs(velocity) >= SWIPE_VELOCITY_THRESHOLD && Math.abs(deltaX) >= SWIPE_VELOCITY_MIN_DISTANCE)

      setIsDragging(false)
      setDragOffsetX(0)

      if (shouldSwitch) {
        if (deltaX < 0 && displayIndex < images.length - 1) {
          onChange(displayIndex + 1)
        } else if (deltaX > 0 && displayIndex > 0) {
          onChange(displayIndex - 1)
        }
      }
      return
    }

    setIsDragging(false)
    setDragOffsetX(0)

    // Hỗ trợ double-tap để phóng to / thu nhỏ nhanh
    if (event.type === 'pointerup') {
      const movedDistance = swipeStart
        ? Math.hypot(event.clientX - swipeStart.x, event.clientY - swipeStart.y)
        : panStart
          ? Math.hypot(event.clientX - panStart.x, event.clientY - panStart.y)
          : Infinity

      if (movedDistance < SWIPE_LOCK_THRESHOLD) {
        const now = Date.now()
        const prevTap = lastTapRef.current
        const tapDist = Math.hypot(event.clientX - prevTap.x, event.clientY - prevTap.y)

        if (now - prevTap.time <= DOUBLE_TAP_DELAY && tapDist <= DOUBLE_TAP_MAX_DISTANCE) {
          lastTapRef.current = { time: 0, x: 0, y: 0 }
          const nextScale = imageTransformRef.current.scale > 1 ? 1 : DOUBLE_TAP_ZOOM_SCALE
          applyImageTransform({ scale: nextScale, x: 0, y: 0 }, { animate: true })
        } else {
          lastTapRef.current = { time: now, x: event.clientX, y: event.clientY }
        }
      }
    }
  }, [applyImageTransform, displayIndex, images.length, onChange])

  const handleDownload = useCallback(async (event) => {
    event?.stopPropagation?.()
    if (!activeImage?.url) return

    try {
      const response = await fetch(activeImage.url, { mode: 'cors' })
      if (!response.ok) throw new Error('Fetch failed')
      const blob = await response.blob()
      const mimeType = blob.type && blob.type.startsWith('image/') ? blob.type : 'image/jpeg'
      const ext = mimeType.includes('png') ? 'png' : 'jpg'
      const file = new File([blob], `IMG_${displayIndex + 1}.${ext}`, { type: mimeType })

      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          files: [file],
        })
        toast?.(t('photoSaved'))
      }
    } catch (err) {
      if (err?.name === 'AbortError') return
      console.warn('Lỗi chia sẻ ảnh:', err)
    }
  }, [activeImage, displayIndex, toast, t])

  if (!mounted) return null

  const trackClassName = `memory-lightbox-track${canAnimateTrack && !isDragging ? ' is-animating' : ''}`
  const trackTransform = `translate3d(calc(${-displayIndex} * (100% + var(--space-4)) + ${dragOffsetX}px), 0, 0)`

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="memory-lightbox"
          className="memory-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t('lightboxAria')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={LIGHTBOX_FADE_TRANSITION}
        >
          <button
            className="memory-lightbox-backdrop"
            type="button"
            onClick={onClose}
            aria-label={t('closeImageAria')}
          />

          <motion.div
            className="memory-lightbox-content"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={LIGHTBOX_STAGE_TRANSITION}
          >
            <button
              className="memory-lightbox-download"
              type="button"
              onClick={handleDownload}
              aria-label={t('downloadPhotoAria')}
              title={t('downloadPhotoTitle')}
            >
              <Icon src="/download.png" size={20} color="var(--color-gray-white)" />
              <span>{t('downloadPhotoLabel')}</span>
            </button>

            <button
              className="memory-lightbox-close"
              type="button"
              onClick={onClose}
              aria-label={tCommon('actions.close')}
            >
              <Image src="/close-icon.svg" alt="" width={32} height={32} />
            </button>

            <div
              ref={viewportRef}
              className="memory-lightbox-viewport"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
            >
              <div
                className={trackClassName}
                style={{ transform: trackTransform }}
              >
                {images.map((image, index) => (
                  <LightboxSlide
                    key={image.fileId || image.url || index}
                    image={image}
                    src={resolvedSrcsRef.current[index] || image.url}
                    alt={image.fileName || t('memoriesTitle')}
                    isActive={index === displayIndex}
                    imageTransform={imageTransform}
                    isZoomAnimating={isZoomAnimating}
                    loadingLabel={t('loading')}
                  />
                ))}
              </div>
            </div>

            {images.length > 1 ? (
              <div className="memory-lightbox-count">
                {displayIndex + 1}/{images.length}
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
