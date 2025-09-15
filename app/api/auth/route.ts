import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import jwt from 'jsonwebtoken'
import { z } from 'zod'

const authSchema = z.object({
  address: z.string(),
  signature: z.string(),
  message: z.string(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { address, signature, message } = authSchema.parse(body)

    // Verify the signature (simplified for demo)
    // In production, you should verify the signature properly
    if (!address || !signature) {
      return NextResponse.json(
        { error: 'Invalid authentication data' },
        { status: 400 }
      )
    }

    // Find or create user
    let user = await prisma.user.findUnique({
      where: { frameAccount: address },
    })

    if (!user) {
      user = await prisma.user.create({
        data: {
          frameAccount: address,
          planTier: 'free',
        },
      })
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user.userId,
        address: user.frameAccount,
      },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '7d' }
    )

    return NextResponse.json({
      success: true,
      token,
      user: {
        userId: user.userId,
        planTier: user.planTier,
        createdAt: user.createdAt,
      },
    })
  } catch (error) {
    console.error('Authentication error:', error)
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '')

    if (!token) {
      return NextResponse.json(
        { error: 'No token provided' },
        { status: 401 }
      )
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'fallback-secret'
    ) as { userId: string; address: string }

    const user = await prisma.user.findUnique({
      where: { userId: decoded.userId },
      select: {
        userId: true,
        frameAccount: true,
        planTier: true,
        createdAt: true,
      },
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ user })
  } catch (error) {
    console.error('Token verification error:', error)
    return NextResponse.json(
      { error: 'Invalid token' },
      { status: 401 }
    )
  }
}

