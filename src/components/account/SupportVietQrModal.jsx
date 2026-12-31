import React, { useMemo, useState } from 'react'
import { Coffee, Copy, Check, X, Crown, ExternalLink } from 'lucide-react'

const PRESET_AMOUNTS = [
  { value: 29000, label: '29k', caption: '1 ly cà phê' },
  { value: 59000, label: '59k', caption: '2 ly cà phê' },
  { value: 99000, label: '99k', caption: 'Ủng hộ mạnh' },
]

function sanitizeAscii(text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function formatVnd(value) {
  return `${Number(value || 0).toLocaleString('vi-VN')}đ`
}

export function SupportVietQrModal({ isOpen, onClose, user, toast }) {
  const [selectedPreset, setSelectedPreset] = useState(29000)
  const [customAmount, setCustomAmount] = useState('')
  const [copiedField, setCopiedField] = useState(null)

  const bankId = (process.env.NEXT_PUBLIC_VIETQR_BANK_ID || '').trim()
  const accountNo = (process.env.NEXT_PUBLIC_VIETQR_ACCOUNT_NO || '').trim()
  const accountName = (process.env.NEXT_PUBLIC_VIETQR_ACCOUNT_NAME || '').trim()
  const template = (process.env.NEXT_PUBLIC_VIETQR_TEMPLATE || 'compact2').trim()

  const isConfigured = Boolean(bankId && accountNo)

  const effectiveAmount = useMemo(() => {
    if (customAmount.trim() !== '') {
      const parsed = parseInt(customAmount.replace(/\D/g, ''), 10)
      return Number.isFinite(parsed) && parsed >= 1000 ? parsed : 0
    }
    return selectedPreset
  }, [customAmount, selectedPreset])

  const transferNote = useMemo(() => {
    const rawId = String(user?._id || user?.id || '').trim()
    const shortId = rawId ? rawId.slice(-6).toUpperCase() : ''
    const cleanName = sanitizeAscii(user?.name || '').slice(0, 14).toUpperCase()
    const suffix = [shortId, cleanName].filter(Boolean).join(' ')
    return suffix ? `HOMEBOARD ${suffix}`.slice(0, 40) : 'HOMEBOARD UNG HO'
  }, [user?._id, user?.id, user?.name])

  const qrUrl = useMemo(() => {
    if (!isConfigured) return ''
    const params = new URLSearchParams()
    if (effectiveAmount > 0) params.set('amount', String(effectiveAmount))
    if (transferNote) params.set('addInfo', transferNote)
    if (accountName) params.set('accountName', accountName)
    return `https://img.vietqr.io/image/${encodeURIComponent(bankId)}-${encodeURIComponent(accountNo)}-${encodeURIComponent(template)}.png?${params.toString()}`
  }, [accountName, accountNo, bankId, effectiveAmount, isConfigured, template, transferNote])

  if (!isOpen) return null

  async function handleCopy(text, fieldKey, successMessage) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        const input = document.createElement('textarea')
        input.value = text
        input.setAttribute('readonly', '')
        input.style.position = 'fixed'
        input.style.opacity = '0'
        document.body.appendChild(input)
        input.select()
        document.execCommand('copy')
        document.body.removeChild(input)
      }
      setCopiedField(fieldKey)
      toast?.(successMessage)
      setTimeout(() => setCopiedField((prev) => (prev === fieldKey ? null : prev)), 2000)
    } catch {
      toast?.('Không thể sao chép tự động')
    }
  }

  return (
    <div
      className="confirm-backdrop support-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-modal-title"
      onClick={onClose}
    >
      <div className="support-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="support-modal-header">
          <div className="support-modal-title-wrap">
            <span className="support-modal-icon" aria-hidden="true">
              <Coffee size={20} strokeWidth={2.2} />
            </span>
            <div>
              <h2 id="support-modal-title">Ủng hộ dự án</h2>
              <p>App miễn phí &amp; không làm phiền lúc chơi</p>
            </div>
          </div>
          <button
            type="button"
            className="support-modal-close"
            onClick={onClose}
            aria-label="Đóng hộp thoại ủng hộ"
          >
            <X size={20} />
          </button>
        </div>

        <div className="support-modal-perk">
          <Crown size={16} strokeWidth={2.3} aria-hidden="true" />
          <span>
            {user?.is_supporter
              ? 'Cảm ơn bạn đã là Supporter của HomeBoard! Mọi đóng góp thêm đều giúp duy trì server.'
              : 'Ủng hộ bất kỳ để nhận huy hiệu Supporter trên Bảng xếp hạng nhóm (duyệt trong 24h).'}
          </span>
        </div>

        <div className="support-amount-section">
          <div className="support-section-label">Chọn mức ủng hộ</div>
          <div className="support-preset-grid">
            {PRESET_AMOUNTS.map((item) => {
              const isActive = customAmount.trim() === '' && selectedPreset === item.value
              return (
                <button
                  key={item.value}
                  type="button"
                  className={`support-preset-btn${isActive ? ' is-active' : ''}`}
                  onClick={() => {
                    setSelectedPreset(item.value)
                    setCustomAmount('')
                  }}
                >
                  <strong>{item.label}</strong>
                  <small>{item.caption}</small>
                </button>
              )
            })}
          </div>
          <input
            type="text"
            inputMode="numeric"
            className="support-custom-input"
            placeholder="Hoặc nhập số tiền khác (VNĐ, VD: 50000)"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value.replace(/\D/g, ''))}
            aria-label="Nhập số tiền ủng hộ tùy chọn"
          />
        </div>

        {isConfigured ? (
          <>
            <div className="support-qr-box">
              <img
                src={qrUrl}
                alt={`Mã VietQR ủng hộ ${effectiveAmount > 0 ? formatVnd(effectiveAmount) : ''}`}
                className="support-qr-image"
                loading="eager"
              />
              <a
                href={qrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="support-qr-open-link"
              >
                <ExternalLink size={14} />
                <span>Mở ảnh QR để lưu vào máy</span>
              </a>
            </div>

            <div className="support-transfer-details">
              <div className="support-detail-row">
                <div>
                  <span className="support-detail-label">Ngân hàng / Số tài khoản</span>
                  <strong className="support-detail-value">
                    {bankId.toUpperCase()} • {accountNo}
                  </strong>
                  {accountName ? (
                    <span className="support-detail-sub">{accountName}</span>
                  ) : null}
                </div>
                <button
                  type="button"
                  className="support-copy-btn"
                  onClick={() => handleCopy(accountNo, 'account', 'Đã sao chép số tài khoản')}
                >
                  {copiedField === 'account' ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedField === 'account' ? 'Đã chép' : 'Chép'}</span>
                </button>
              </div>

              <div className="support-detail-row">
                <div>
                  <span className="support-detail-label">Nội dung chuyển khoản</span>
                  <strong className="support-detail-value">{transferNote}</strong>
                  <span className="support-detail-sub">
                    Giữ nguyên nội dung để admin gắn huy hiệu Supporter cho bạn
                  </span>
                </div>
                <button
                  type="button"
                  className="support-copy-btn"
                  onClick={() => handleCopy(transferNote, 'note', 'Đã sao chép nội dung chuyển khoản')}
                >
                  {copiedField === 'note' ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedField === 'note' ? 'Đã chép' : 'Chép'}</span>
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="support-unconfigured-box">
            <strong>Chưa cấu hình tài khoản VietQR</strong>
            <p>
              Vui lòng thiết lập biến môi trường <code>NEXT_PUBLIC_VIETQR_BANK_ID</code>,{' '}
              <code>NEXT_PUBLIC_VIETQR_ACCOUNT_NO</code> và{' '}
              <code>NEXT_PUBLIC_VIETQR_ACCOUNT_NAME</code> để hiển thị mã QR.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
