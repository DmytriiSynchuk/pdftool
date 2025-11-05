import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'white',
          color: '#111827',
          fontSize: 64,
          fontWeight: 700,
        }}
      >
        Simple PDF Tool — Demo
      </div>
    ),
    size
  )
}


