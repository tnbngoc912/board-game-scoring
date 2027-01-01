import React, { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { quickCreateGroupBoardGame, uploadMatchImages } from '../../api/backendService'

export function QuickCreateGameModal({
  isOpen,
  groupId,
  onClose,
  onCreated,
  toast,
}) {
  const t = useTranslations('group.quickCreate')
  const [name, setName] = useState('')
  const [thumbnailUrl, setThumbnailUrl] = useState('')
  const [minPlayers, setMinPlayers] = useState(2)
  const [maxPlayers, setMaxPlayers] = useState(6)
  const [minPlayTime, setMinPlayTime] = useState(15)
  const [maxPlayTime, setMaxPlayTime] = useState(60)
  const [description, setDescription] = useState('')
  const [isUploadingImage, setIsUploadingImage] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!isOpen) return null

  async function handleFileChange(event) {
    const file = event.target.files?.[0]
    if (!file) return

    setIsUploadingImage(true)
    try {
      const uploaded = await uploadMatchImages([file])
      if (uploaded?.[0]?.url) {
        setThumbnailUrl(uploaded[0].url)
        toast?.(t('uploadSuccess'))
      }
    } catch (error) {
      toast?.(error?.message || t('uploadError'))
    } finally {
      setIsUploadingImage(false)
      if (event.target) {
        event.target.value = ''
      }
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const cleanName = name.trim()
    if (!cleanName) {
      toast?.(t('nameRequired'))
      return
    }
    if (!groupId) {
      toast?.(t('groupRequired'))
      return
    }

    setIsSubmitting(true)
    try {
      const created = await quickCreateGroupBoardGame(groupId, {
        name: cleanName,
        thumbnail_url: thumbnailUrl.trim() || undefined,
        min_players: Number(minPlayers) || 2,
        max_players: Number(maxPlayers) || 6,
        min_play_time: Number(minPlayTime) || 15,
        max_play_time: Number(maxPlayTime) || 60,
        description: description.trim() || undefined,
      })

      setName('')
      setThumbnailUrl('')
      setDescription('')
      toast?.(t('createdToast', { name: created.name }))
      onCreated?.(created)
      onClose?.()
    } catch (error) {
      toast?.(error?.message || t('createError'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="group-modal-backdrop" onClick={onClose}>
      <div className="group-modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="group-modal-header">
          <h2>{t('title')}</h2>
          <button type="button" className="group-modal-close" onClick={onClose} aria-label={t('closeAria')}>
            ✕
          </button>
        </div>

        <div className="group-modal-body">
          <div className="group-note-box">
            {t('notePrefix')} <strong>{t('noteStrong')}</strong> {t('noteSuffix')}
          </div>

          <form className="group-form" onSubmit={handleSubmit}>
            <div className="group-field">
              <label htmlFor="quick-game-name">{t('nameLabel')}</label>
              <Input
                id="quick-game-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('namePlaceholder')}
              />
            </div>

            <div className="group-field">
              <label htmlFor="quick-game-file">{t('coverLabel')}</label>
              {thumbnailUrl ? (
                <div className="quick-game-image-box">
                  <div className="quick-game-image-card">
                    <img
                      src={thumbnailUrl}
                      alt={t('coverPreviewAlt')}
                      className="quick-game-image-preview"
                    />

                    <label
                      className="quick-game-image-change-overlay"
                      title={t('changeImageTitle')}
                      aria-label={t('changeImageAria')}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        disabled={isUploadingImage}
                        style={{ display: 'none' }}
                      />
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                        <circle cx="12" cy="13" r="4" />
                      </svg>
                      <span>{isUploadingImage ? t('changingImage') : t('changeImage')}</span>
                    </label>

                    <button
                      type="button"
                      className="quick-game-image-remove-badge"
                      title={t('removeImage')}
                      aria-label={t('removeImage')}
                      onClick={(e) => {
                        e.stopPropagation()
                        setThumbnailUrl('')
                      }}
                      disabled={isUploadingImage}
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ) : (
                <label className="quick-game-upload-btn" htmlFor="quick-game-file">
                  <input
                    id="quick-game-file"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    disabled={isUploadingImage}
                    style={{ display: 'none' }}
                  />
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21 15 16 10 5 21"/>
                  </svg>
                  <span>{isUploadingImage ? t('uploadingImage') : t('chooseCover')}</span>
                </label>
              )}
            </div>

            <div className="group-field-row">
              <div className="group-field">
                <label htmlFor="quick-min-players">{t('minPlayers')}</label>
                <input
                  id="quick-min-players"
                  type="number"
                  min={1}
                  max={20}
                  value={minPlayers}
                  onChange={(e) => setMinPlayers(e.target.value)}
                />
              </div>
              <div className="group-field">
                <label htmlFor="quick-max-players">{t('maxPlayers')}</label>
                <input
                  id="quick-max-players"
                  type="number"
                  min={1}
                  max={30}
                  value={maxPlayers}
                  onChange={(e) => setMaxPlayers(e.target.value)}
                />
              </div>
            </div>

            <div className="group-field-row">
              <div className="group-field">
                <label htmlFor="quick-min-time">{t('minTime')}</label>
                <input
                  id="quick-min-time"
                  type="number"
                  min={5}
                  max={600}
                  value={minPlayTime}
                  onChange={(e) => setMinPlayTime(e.target.value)}
                />
              </div>
              <div className="group-field">
                <label htmlFor="quick-max-time">{t('maxTime')}</label>
                <input
                  id="quick-max-time"
                  type="number"
                  min={5}
                  max={600}
                  value={maxPlayTime}
                  onChange={(e) => setMaxPlayTime(e.target.value)}
                />
              </div>
            </div>

            <div className="group-field">
              <label htmlFor="quick-game-desc">{t('descLabel')}</label>
              <textarea
                id="quick-game-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t('descPlaceholder')}
              />
            </div>

            <Button
              variant="primary"
              type="submit"
              disabled={isSubmitting || isUploadingImage}
              style={{ width: '100%', marginTop: 'var(--space-3)' }}
            >
              {isSubmitting ? t('submitting') : t('submitBtn')}
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
