import React from 'react'
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AdBanner } from '../../../src/components/ads/AdBanner'

describe('AdBanner', () => {
  const originalClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID

  beforeEach(() => {
    delete process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID
    delete window.adsbygoogle
  })

  afterEach(() => {
    if (originalClientId === undefined) {
      delete process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID
    } else {
      process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID = originalClientId
    }
    delete window.adsbygoogle
  })

  it('trả về null và không đẩy adsbygoogle khi thiếu NEXT_PUBLIC_ADSENSE_CLIENT_ID', () => {
    const { container } = render(<AdBanner slot="1234567890" />)

    expect(container.firstChild).toBeNull()
    expect(window.adsbygoogle).toBeUndefined()
  })

  it('render đúng khung min-height và thẻ ins adsbygoogle khi có NEXT_PUBLIC_ADSENSE_CLIENT_ID', () => {
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID = 'ca-pub-1234567890123456'

    render(<AdBanner slot="9876543210" className="custom-slot" />)

    const wrapper = screen.getByLabelText('Quảng cáo')
    expect(wrapper).toBeInTheDocument()
    expect(wrapper).toHaveClass('ad-banner-wrapper', 'custom-slot')
    expect(wrapper).toHaveStyle({ minHeight: '100px', width: '100%' })

    const ins = wrapper.querySelector('ins.adsbygoogle')
    expect(ins).not.toBeNull()
    expect(ins).toHaveStyle({ display: 'block', minHeight: '100px' })
    expect(ins).toHaveAttribute('data-ad-client', 'ca-pub-1234567890123456')
    expect(ins).toHaveAttribute('data-ad-slot', '9876543210')
    expect(ins).toHaveAttribute('data-ad-format', 'auto')
    expect(ins).toHaveAttribute('data-full-width-responsive', 'true')
    expect(Array.isArray(window.adsbygoogle)).toBe(true)
    expect(window.adsbygoogle).toHaveLength(1)
  })
})
