import { NextResponse } from 'next/server'
import { sendTelegramFrontendAlert } from '../../../lib/telegramAlert'

export async function POST(req) {
  try {
    const raw = await req.json().catch(() => null)
    if (!raw || typeof raw.message !== 'string' || !raw.message.trim()) {
      return NextResponse.json({ ok: false }, { status: 400 })
    }

    const sent = await sendTelegramFrontendAlert({
      source: 'USER-FE',
      type: typeof raw.type === 'string' && raw.type.trim() ? raw.type : 'CLIENT_ERROR',
      statusCode: typeof raw.statusCode === 'number' ? raw.statusCode : undefined,
      method: typeof raw.method === 'string' ? raw.method : undefined,
      endpoint: typeof raw.endpoint === 'string' ? raw.endpoint : undefined,
      url: typeof raw.url === 'string' ? raw.url : undefined,
      message: raw.message.trim(),
      stack: typeof raw.stack === 'string' ? raw.stack : undefined,
      userAgent: req.headers.get('user-agent') || undefined,
      extra: raw.extra,
    })

    return NextResponse.json({ ok: true, sent })
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 })
  }
}
