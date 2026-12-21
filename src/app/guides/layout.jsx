import React from 'react'
import { Lora } from 'next/font/google'

const editorialSerif = Lora({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-editorial-serif',
  display: 'swap',
})

export default function GuidesLayout({ children }) {
  return <div className={`${editorialSerif.variable} guides-layout-shell`}>{children}</div>
}
