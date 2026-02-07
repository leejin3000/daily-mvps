import { NextRequest, NextResponse } from 'next/server'
import bcryptjs from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { db } from '@/lib/db'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()
    if (!email || !password) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    
    if (db.getUser(email)) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 })
    }

    const passwordHash = bcryptjs.hashSync(password, 10)
    const user = db.createUser({ email, passwordHash })
    
    const token = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' })
    return NextResponse.json({ token, userId: user.id, email: user.email })
  } catch (error) {
    return NextResponse.json({ error: 'Signup failed' }, { status: 500 })
  }
}
