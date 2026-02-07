'use client'
import Link from 'next/link'
import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SignupPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email')
    const password = formData.get('password')

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (!res.ok) {
        setError('Signup failed')
        return
      }

      const data = await res.json()
      localStorage.setItem('auth_token', data.token)
      router.push('/dashboard')
    } catch (err) {
      setError('An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 border border-slate-700 rounded-lg">
        <h1 className="text-2xl font-bold mb-6">Sign Up</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input name="email" type="email" required className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input name="password" type="password" required className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded" />
          </div>
          {error && <p className="text-red-400">{error}</p>}
          <button type="submit" disabled={loading} className="w-full bg-blue-500 hover:bg-blue-600 py-2 rounded font-semibold">
            {loading ? 'Loading...' : 'Sign Up'}
          </button>
        </form>
        <p className="mt-4 text-center">Already have an account? <Link href="/login" className="text-blue-400">Login</Link></p>
      </div>
    </div>
  )
}
