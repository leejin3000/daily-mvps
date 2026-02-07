'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  useEffect(() => {
    const token = localStorage.getItem('auth_token')
    setIsLoggedIn(!!token)
  }, [])

  return (
    <div className="space-y-16">
      <section className="text-center space-y-6 py-20">
        <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">CapVid</h1>
        <p className="text-2xl text-slate-300">Generate AI captions for your short-form videos</p>
        <div className="flex gap-4 justify-center">
          <Link href={isLoggedIn ? '/dashboard' : '/login'} className="px-8 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold">
            {isLoggedIn ? 'Dashboard' : 'Get Started'}
          </Link>
          <Link href="/pricing" className="px-8 py-3 border border-slate-400 rounded-lg">View Pricing</Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-8">
        {['Upload Video', 'AI Transcription', 'Download'].map((title, i) => (
          <div key={i} className="bg-slate-800 p-6 rounded-lg border border-slate-700">
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-slate-400">Quality transcription and caption burning powered by AI</p>
          </div>
        ))}
      </section>
    </div>
  )
}
