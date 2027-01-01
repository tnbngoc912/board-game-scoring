import { Link } from '../i18n/navigation'
import Image from "next/image"
import React, { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Eye, EyeOff, User as UserIcon } from 'lucide-react'
import { Header } from './Header'
import { SwitchTabs } from './ui/SwitchTabs'
import { LanguageSwitcher } from './ui/LanguageSwitcher'

export function LoginScreen({
  onLogin,
  onRegister,
  onGoForgotPassword,
  isSubmitting,
  initialMode = 'login',
  onValidationError,
}) {
  const t = useTranslations('auth')
  const [mode, setMode] = useState(initialMode === 'register' ? 'register' : 'login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const cleanEmail = email.trim()
    if (mode === 'register') {
      const cleanName = name.trim()
      if (cleanName.length < 2) {
        onValidationError?.(t('validationNameShort'))
        return
      }
      if (password.length < 6) {
        onValidationError?.(t('validationPasswordShort'))
        return
      }
      if (password !== confirmPassword) {
        onValidationError?.(t('validationPasswordMismatch'))
        return
      }
      await onRegister?.({ name: cleanName, email: cleanEmail, password })
      return
    }

    await onLogin(cleanEmail, password)
  }

  return (
    <div className="screen login-screen">
      <Header rightElement={<LanguageSwitcher variant="header" />} />

      <div className="screen-inner login-content">
        <section className="paper-card login-card">
          <SwitchTabs
            options={[
              { value: 'login', label: t('tabLogin') },
              { value: 'register', label: t('tabRegister') },
            ]}
            value={mode}
            onChange={(nextMode) => setMode(nextMode)}
            layoutId="auth-tab-pill"
            ariaLabel={t('modeAria')}
          />

          <h1>{mode === 'register' ? t('registerHeading') : t('loginHeading')}</h1>

          <form className="login-form" onSubmit={handleSubmit}>
            {mode === 'register' ? (
              <label className="input-with-icon">
                <span className="input-icon left" aria-hidden="true">
                  <UserIcon size={22} strokeWidth={1.8} />
                </span>
                <input
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={t('namePlaceholder')}
                />
              </label>
            ) : null}

            <label className="input-with-icon">
              <span className="input-icon left" aria-hidden="true">
                <Image src="/email-icon.svg" alt="" width={24} height={24} />
              </span>
              <input
                type="email"
                required
                autoComplete="email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={t('emailPlaceholder')}
              />
            </label>

            <label className="input-with-icon">
              <span className="input-icon left" aria-hidden="true">
                <Image src="/lock-icon.svg" alt="" width={24} height={24} />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={mode === 'register' ? 6 : undefined}
                autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder={mode === 'register' ? t('registerPasswordPlaceholder') : t('passwordPlaceholder')}
              />
              <button
                type="button"
                className="input-icon-btn right"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? t('hidePasswordAria') : t('showPasswordAria')}
              >
                {showPassword ? <Eye size={20} strokeWidth={1.8} /> : <EyeOff size={20} strokeWidth={1.8} />}
              </button>
            </label>

            {mode === 'register' ? (
              <label className="input-with-icon">
                <span className="input-icon left" aria-hidden="true">
                  <Image src="/lock-icon.svg" alt="" width={24} height={24} />
                </span>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder={t('confirmPasswordPlaceholder')}
                />
                <button
                  type="button"
                  className="input-icon-btn right"
                  onClick={() => setShowConfirmPassword((value) => !value)}
                  aria-label={showConfirmPassword ? t('hideConfirmAria') : t('showConfirmAria')}
                >
                  {showConfirmPassword ? <Eye size={20} strokeWidth={1.8} /> : <EyeOff size={20} strokeWidth={1.8} />}
                </button>
              </label>
            ) : null}

            <button className="setup-start-btn login-submit-btn" type="submit" disabled={isSubmitting}>
              <Image src="/login-icon.svg" aria-hidden="true" width={24} height={24} style={{ marginRight: 8 }} />
              {isSubmitting
                ? mode === 'register'
                  ? t('registerSubmitting')
                  : t('loginSubmitting')
                : mode === 'register'
                  ? t('registerSubmit')
                  : t('loginSubmit')}
            </button>
          </form>

          {mode === 'login' ? (
            <button className="forgot-link-btn" type="button" onClick={onGoForgotPassword}>
              {t('forgotLink')}
            </button>
          ) : null}
        </section>

        <nav className="login-footer-links" aria-label={t('footerNavAria')}>
          <Link href="/games">{t('footerGames')}</Link>
          <span className="login-footer-sep" aria-hidden="true">·</span>
          <Link href="/about">{t('footerAbout')}</Link>
          <span className="login-footer-sep" aria-hidden="true">·</span>
          <Link href="/privacy-policy">{t('footerPrivacy')}</Link>
          <span className="login-footer-sep" aria-hidden="true">·</span>
          <Link href="/terms">{t('footerTerms')}</Link>
        </nav>
      </div>
    </div>
  )
}
