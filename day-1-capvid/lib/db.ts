import { randomUUID } from 'crypto'

export interface User {
  id: string
  email: string
  passwordHash: string
  plan: 'free' | 'pro' | 'enterprise'
  videosUsedThisMonth: number
  videosLimit: number
  createdAt: Date
}

export interface Video {
  id: string
  userId: string
  filename: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  transcript: string | null
  createdAt: Date
}

const users: Map<string, User> = new Map()
const videos: Map<string, Video> = new Map()
const userVideos: Map<string, string[]> = new Map()

export const db = {
  getUser(email: string): User | undefined {
    return Array.from(users.values()).find((u) => u.email === email)
  },
  getUserById(id: string): User | undefined {
    return users.get(id)
  },
  createUser(data: { email: string; passwordHash: string }): User {
    const user: User = {
      id: randomUUID(),
      email: data.email,
      passwordHash: data.passwordHash,
      plan: 'free',
      videosUsedThisMonth: 0,
      videosLimit: 1,
      createdAt: new Date(),
    }
    users.set(user.id, user)
    return user
  },
  updateUser(id: string, updates: Partial<User>): User | undefined {
    const user = users.get(id)
    if (!user) return undefined
    const updated = { ...user, ...updates }
    users.set(id, updated)
    return updated
  },
  createVideo(data: { userId: string; filename: string }): Video {
    const video: Video = {
      id: randomUUID(),
      userId: data.userId,
      filename: data.filename,
      status: 'pending',
      transcript: null,
      createdAt: new Date(),
    }
    videos.set(video.id, video)
    if (!userVideos.has(data.userId)) {
      userVideos.set(data.userId, [])
    }
    userVideos.get(data.userId)!.push(video.id)
    return video
  },
  getUserVideos(userId: string): Video[] {
    const videoIds = userVideos.get(userId) || []
    return videoIds.map((id) => videos.get(id)!).filter(Boolean)
  },
}
