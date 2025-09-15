import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { z } from 'zod'

const getAssetsSchema = z.object({
  type: z.enum(['video', 'image', 'audio']).optional(),
  tags: z.array(z.string()).optional(),
  limit: z.number().min(1).max(100).optional().default(20),
  offset: z.number().min(0).optional().default(0),
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') as 'video' | 'image' | 'audio' | null
    const tags = searchParams.get('tags')?.split(',') || []
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')

    const where: any = {}

    if (type) {
      where.type = type
    }

    if (tags.length > 0) {
      where.tags = {
        hasSome: tags,
      }
    }

    const assets = await prisma.asset.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: limit,
      skip: offset,
    })

    const total = await prisma.asset.count({ where })

    return NextResponse.json({
      assets,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
    })
  } catch (error) {
    console.error('Get assets error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch assets' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const assetData = z.object({
      type: z.enum(['video', 'image', 'audio']),
      url: z.string().url(),
      tags: z.array(z.string()),
      duration: z.number().optional(),
      width: z.number().optional(),
      height: z.number().optional(),
    }).parse(body)

    const asset = await prisma.asset.create({
      data: assetData,
    })

    return NextResponse.json({ asset })
  } catch (error) {
    console.error('Create asset error:', error)
    return NextResponse.json(
      { error: 'Failed to create asset' },
      { status: 500 }
    )
  }
}

