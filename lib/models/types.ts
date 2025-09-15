export interface User {
  userId: string
  frameAccount?: string
  createdAt: Date
  planTier: 'free' | 'basic' | 'premium'
  updatedAt: Date
}

export interface Project {
  projectId: string
  userId: string
  title: string
  createdAt: Date
  updatedAt: Date
  status: 'draft' | 'processing' | 'completed' | 'failed'
  videoUrl?: string
}

export interface Asset {
  assetId: string
  type: 'video' | 'image' | 'audio'
  url: string
  tags: string[]
  createdAt: Date
  duration?: number
  width?: number
  height?: number
}

export interface Creation {
  creationId: string
  projectId: string
  userId: string
  prompt?: string
  videoUrl?: string
  thumbnailUrl?: string
  createdAt: Date
  frameUrl?: string
}

export interface VideoTemplate {
  id: string
  name: string
  description: string
  thumbnail: string
  duration: number
  category: string
  tags: string[]
}

export interface TimelineItem {
  id: string
  type: 'video' | 'image' | 'text' | 'audio'
  startTime: number
  duration: number
  asset?: Asset
  text?: string
  position: { x: number; y: number }
  size: { width: number; height: number }
  effects?: VideoEffect[]
}

export interface VideoEffect {
  type: 'fade' | 'slide' | 'zoom' | 'rotate'
  duration: number
  startTime: number
  properties: Record<string, any>
}

export interface EngagementPrompt {
  id: string
  category: string
  prompt: string
  example: string
  tags: string[]
}

