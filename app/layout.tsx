import type { Metadata, Viewport } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: {
    default: 'Simple PDF Tool — Demo',
    template: '%s — Simple PDF Tool',
  },
  description: 'A minimalist demo site showcasing a simple PDF utility.',
  openGraph: {
    title: 'Simple PDF Tool — Demo',
    description: 'A minimalist demo site showcasing a simple PDF utility.',
    url: 'https://example.com',
    siteName: 'Simple PDF Tool',
    type: 'website',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#2563eb',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="border-b border-pink-100/70 bg-white/60 backdrop-blur">
          <nav className="container-base flex h-16 items-center justify-between">
            <Link href="/" className="font-semibold">
              <span aria-hidden>♡</span> PDF Tool
            </Link>
            <div className="flex items-center gap-4 text-sm">
              <Link href="/tool" className="hover:underline">Tool</Link>
              <Link href="/about" className="hover:underline">About</Link>
              <a href="https://github.com/" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
            </div>
          </nav>
        </header>
        <main className="container-base py-10">{children}</main>
        <footer className="mt-16 border-t border-pink-100/70">
          <div className="container-base py-6 text-sm text-gray-500">© {new Date().getFullYear()} Simple PDF Tool — Made with ♡</div>
        </footer>
      </body>
    </html>
  )
}


