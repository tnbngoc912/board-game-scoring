import React from 'react'
import { describe, it, expect, beforeAll, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryImageLightbox } from '../../../src/components/ui/MemoryImageLightbox'

vi.mock('next/image', () => ({
  default: ({ src, alt, ...rest }) => <img src={src} alt={alt || ''} {...rest} />,
}))

beforeAll(() => {
  if (typeof window.PointerEvent === 'undefined') {
    class PointerEventPolyfill extends window.MouseEvent {
      constructor(type, params = {}) {
        super(type, params)
        this.pointerId = params.pointerId ?? 0
        this.pointerType = params.pointerType ?? 'mouse'
      }
    }
    window.PointerEvent = PointerEventPolyfill
    globalThis.PointerEvent = PointerEventPolyfill
  }
})

const MOCK_IMAGES = [
  { fileId: 'f1', url: 'https://cdn.example.com/photo-1.webp', fileName: 'photo-1.webp' },
  { fileId: 'f2', url: 'https://cdn.example.com/photo-2.webp', fileName: 'photo-2.webp' },
  { fileId: 'f3', url: 'https://cdn.example.com/photo-3.webp', fileName: 'photo-3.webp' },
]

describe('MemoryImageLightbox', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('không render dialog khi activeIndex là null', () => {
    render(
      <MemoryImageLightbox
        images={MOCK_IMAGES}
        activeIndex={null}
        onClose={vi.fn()}
        onChange={vi.fn()}
      />,
    )

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('dùng trực tiếp URL gốc (không qua /_next/image), hiển thị spinner khi chưa tải xong và ẩn khi onLoad', () => {
    render(
      <MemoryImageLightbox
        images={MOCK_IMAGES}
        activeIndex={0}
        onClose={vi.fn()}
        onChange={vi.fn()}
      />,
    )

    const img1 = screen.getByAltText('photo-1.webp')
    expect(img1).toHaveAttribute('src', 'https://cdn.example.com/photo-1.webp')
    expect(img1.getAttribute('src')).not.toContain('/_next/image')
    expect(screen.getAllByRole('status').length).toBeGreaterThan(0)
    expect(img1).not.toHaveClass('is-loaded')

    fireEvent.load(img1)
    expect(img1).toHaveClass('is-loaded')
  })

  it('ưu tiên hiển thị tức thì data URL từ cachedUrls mà không cần spinner', () => {
    const cachedDataUrls = [
      'data:image/webp;base64,AAA',
      'data:image/webp;base64,BBB',
      'data:image/webp;base64,CCC',
    ]

    render(
      <MemoryImageLightbox
        images={MOCK_IMAGES}
        activeIndex={1}
        cachedUrls={cachedDataUrls}
        onClose={vi.fn()}
        onChange={vi.fn()}
      />,
    )

    const img2 = screen.getByAltText('photo-2.webp')
    expect(img2).toHaveAttribute('src', 'data:image/webp;base64,BBB')
    expect(img2).toHaveClass('is-loaded')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.getByText('2/3')).toBeInTheDocument()
  })

  it('kéo trượt ngang bám theo tay và chuyển sang ảnh tiếp theo khi nhả vượt ngưỡng', () => {
    const onChange = vi.fn()
    render(
      <MemoryImageLightbox
        images={MOCK_IMAGES}
        activeIndex={0}
        onClose={vi.fn()}
        onChange={onChange}
      />,
    )

    const viewport = document.querySelector('.memory-lightbox-viewport')
    const track = document.querySelector('.memory-lightbox-track')
    expect(viewport).toBeTruthy()
    expect(track).toBeTruthy()

    fireEvent.pointerDown(viewport, { pointerId: 1, pointerType: 'touch', clientX: 300, clientY: 200 })
    fireEvent.pointerMove(viewport, { pointerId: 1, pointerType: 'touch', clientX: 180, clientY: 205 })

    // Trong lúc kéo, track dịch chuyển theo deltaX (-120px) và tạm tắt transition
    expect(track.style.transform).toContain('-120px')
    expect(track).not.toHaveClass('is-animating')

    fireEvent.pointerUp(viewport, { pointerId: 1, pointerType: 'touch', clientX: 180, clientY: 205 })
    expect(onChange).toHaveBeenCalledWith(1)
  })

  it('giữ nguyên ảnh hiện tại nếu kéo quá ngắn hoặc kéo quá biên đầu', () => {
    const onChange = vi.fn()
    render(
      <MemoryImageLightbox
        images={MOCK_IMAGES}
        activeIndex={0}
        onClose={vi.fn()}
        onChange={onChange}
      />,
    )

    const viewport = document.querySelector('.memory-lightbox-viewport')
    const track = document.querySelector('.memory-lightbox-track')

    // Kéo sang phải khi đang ở ảnh đầu tiên (index 0) -> chỉ kéo đàn hồi (rubber-band)
    fireEvent.pointerDown(viewport, { pointerId: 1, pointerType: 'touch', clientX: 100, clientY: 200 })
    fireEvent.pointerMove(viewport, { pointerId: 1, pointerType: 'touch', clientX: 200, clientY: 200 })
    expect(track.style.transform).toContain('28px')

    fireEvent.pointerUp(viewport, { pointerId: 1, pointerType: 'touch', clientX: 200, clientY: 200 })
    expect(onChange).not.toHaveBeenCalled()
  })

  it('hỗ trợ phím ArrowLeft, ArrowRight và Escape', () => {
    const onClose = vi.fn()
    const onChange = vi.fn()

    render(
      <MemoryImageLightbox
        images={MOCK_IMAGES}
        activeIndex={1}
        onClose={onClose}
        onChange={onChange}
      />,
    )

    fireEvent.keyDown(document, { key: 'ArrowRight' })
    expect(onChange).toHaveBeenLastCalledWith(2)

    fireEvent.keyDown(document, { key: 'ArrowLeft' })
    expect(onChange).toHaveBeenLastCalledWith(0)

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('giữ nguyên pinch-to-zoom 2 ngón và không kích hoạt swipe đổi ảnh khi đang zoom', () => {
    const onChange = vi.fn()
    render(
      <MemoryImageLightbox
        images={MOCK_IMAGES}
        activeIndex={0}
        onClose={vi.fn()}
        onChange={onChange}
      />,
    )

    const viewport = document.querySelector('.memory-lightbox-viewport')
    const img1 = screen.getByAltText('photo-1.webp')

    // Pinch 2 ngón từ khoảng cách 100px lên 200px -> scale = 2
    fireEvent.pointerDown(viewport, { pointerId: 1, pointerType: 'touch', clientX: 100, clientY: 200 })
    fireEvent.pointerDown(viewport, { pointerId: 2, pointerType: 'touch', clientX: 200, clientY: 200 })
    fireEvent.pointerMove(viewport, { pointerId: 2, pointerType: 'touch', clientX: 300, clientY: 200 })

    expect(img1.style.transform).toContain('scale(2)')

    fireEvent.pointerUp(viewport, { pointerId: 1, pointerType: 'touch', clientX: 100, clientY: 200 })
    fireEvent.pointerUp(viewport, { pointerId: 2, pointerType: 'touch', clientX: 300, clientY: 200 })

    // Kéo 1 ngón khi đang zoom -> pan ảnh, không chuyển slide
    fireEvent.pointerDown(viewport, { pointerId: 3, pointerType: 'touch', clientX: 250, clientY: 200 })
    fireEvent.pointerMove(viewport, { pointerId: 3, pointerType: 'touch', clientX: 100, clientY: 200 })
    fireEvent.pointerUp(viewport, { pointerId: 3, pointerType: 'touch', clientX: 100, clientY: 200 })

    expect(onChange).not.toHaveBeenCalled()
    expect(img1.style.transform).toContain('translate3d(-150px, 0px, 0) scale(2)')
  })
})
