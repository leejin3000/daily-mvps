import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'CapVid - AI Caption Generator',
  description: 'Generate captions for short-form videos',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-white">
        <nav className="border-b border-slate-700 bg-slate-800">
          <div className="mx-auto max-w-7xl px-4 py-4 flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-blue-400">CapVid</Link>
            <div className="flex gap-4">
              <Link href="/" className="hover:text-blue-400">Home</Link>
              <Link href="/pricing" className="hover:text-blue-400">Pricing</Link>
              <Link href="/dashboard" className="hover:text-blue-400">Dashboard</Link>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
      </body>
    </html>
  )
}
