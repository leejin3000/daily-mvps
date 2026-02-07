'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const token = localStorage.getItem('auth_token')
    if (!token) {
      router.push('/login')
      return
    }
    // Decode token to get user info
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      setUser(payload)
    } catch {
      router.push('/login')
    }
  }, [router])

  if (!user) return <div>Loading...</div>

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-slate-400">Welcome, {user.email}</p>
      </div>

      <div className="bg-slate-800 p-8 rounded-lg border border-slate-700">
        <h2 className="text-2xl font-bold mb-4">Upload Video</h2>
        <input type="file" accept="video/*" className="block mb-4" />
        <button className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded font-semibold">
          Upload & Process
        </button>
      </div>

      <div className="bg-slate-800 p-8 rounded-lg border border-slate-700">
        <h2 className="text-2xl font-bold mb-4">Your Videos</h2>
        <p className="text-slate-400">No videos yet</p>
      </div>
    </div>
  )
}
