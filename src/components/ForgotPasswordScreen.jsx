import Image from "next/image"
import React, { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Header } from './Header'

export function ForgotPasswordScreen({ onSubmit, onBack, isSubmitting }) {
  const t = useTranslations('auth.forgot')
  const [email, setEmail] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    await onSubmit(email.trim())
  }

  return (
    <div className="screen login-screen">
      <Header />

      <div className="screen-inner login-content">
        <section className="paper-card login-card forgot">
          <h1>{t('title')}</h1>
          <p className="txt-forgot">{t('descriptionLine1')}<br />
            {t('descriptionLine2')}</p>
          <form className="login-form" onSubmit={handleSubmit}>
            <label className="input-with-icon">
              <span className="input-icon left" aria-hidden="true">
                <Image src="/email-icon.svg" alt="" width={24} height={24} />
              </span>
              <input
                type="email"
                required
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={t('emailPlaceholder')}
              />
            </label>

            <button className="setup-start-btn login-submit-btn" type="submit" disabled={isSubmitting}>
              <Image src="/send-icon.svg" aria-hidden="true" width={24} height={24} style={{ marginRight: 8 }} />

              {isSubmitting ? t('submitting') : t('submit')}
            </button>
          </form>

          <button className="forgot-link-btn" type="button" onClick={onBack}>
            {t('backToLogin')}
          </button>
        </section>
      </div>
    </div >
  )
}
