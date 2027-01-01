import React, { forwardRef } from 'react'
import { useLocale } from 'next-intl'
import clsx from 'clsx'

export const Input = forwardRef(({
  className,
  wrapperClassName,
  leftIcon,
  rightIcon,
  onClear,
  value = '',
  disabled = false,
  type = 'text',
  ...props
}, ref) => {
  const locale = useLocale()
  const hasValue = Boolean(value !== undefined && value !== null && String(value).trim() !== '')
  const showClear = onClear && !disabled && hasValue

  return (
    <div className={clsx(
      'custom-input-wrapper',
      disabled && 'disabled',
      wrapperClassName
    )}>
      {leftIcon && <span className="custom-input-icon custom-input-icon-left">{leftIcon}</span>}
      
      <input
        ref={ref}
        type={type}
        value={value}
        disabled={disabled}
        className={clsx('custom-input-control', className)}
        {...props}
      />

      {showClear && (
        <button
          type="button"
          onClick={onClear}
          className="custom-input-clear-btn"
          aria-label={locale === 'en' ? 'Clear input' : 'Xóa nội dung'}
        >
          ✕
        </button>
      )}

      {rightIcon && <span className="custom-input-icon custom-input-icon-right">{rightIcon}</span>}
    </div>
  )

})

Input.displayName = 'Input'
