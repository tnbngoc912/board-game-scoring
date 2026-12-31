import React from 'react'
import { useLocale } from 'next-intl'
import clsx from 'clsx'

export function SwitchTabs({
  options = [],
  value,
  onChange,
  className,
  ariaLabel,
}) {
  const locale = useLocale()
  const resolvedAriaLabel = ariaLabel ?? (locale === 'en' ? 'Switch mode' : 'Chuyển đổi chế độ')
  const activeIndex = Math.max(0, options.findIndex((opt) => opt.value === value))
  const count = Math.max(1, options.length)

  return (
    <div
      className={clsx('switch-tabs-container', className)}
      role="tablist"
      aria-label={resolvedAriaLabel}
    >
      <span
        className="switch-tab-pill-track"
        style={{
          width: `calc((100% - 8px) / ${count})`,
          transform: `translateX(calc(${activeIndex} * 100%))`,
        }}
        aria-hidden="true"
      />

      {options.map((option) => {
        const isActive = option.value === value

        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={clsx('switch-tab-btn', isActive && 'active')}
            onClick={() => {
              if (onChange && !isActive) {
                onChange(option.value)
              }
            }}
          >
            <span className="switch-tab-content">
              {option.icon && <span className="switch-tab-icon">{option.icon}</span>}
              <span className="switch-tab-label">{option.label}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
