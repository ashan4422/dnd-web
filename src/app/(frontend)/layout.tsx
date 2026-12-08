import type { Metadata } from 'next'

import React from 'react'

import './styles.css'

// The public site is built in Step 4, after a design direction is chosen. Until then nothing is indexed.
export const metadata: Metadata = {
  description: 'Bearings, oil seals and hydraulic seals in Sri Lanka.',
  robots: { follow: false, index: false },
  title: 'D&D Lanka',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
