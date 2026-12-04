import { NextRequest, NextResponse } from 'next/server'
import { createSessionToken, AUTH_COOKIE_NAME } from '@/lib/auth'

// Demo fallback credentials (used when database is not configured)
const DEMO_USER = {
  id: 1,
  username: 'admin',
  password: 'admin123',
  name: 'Maruthi Admin',
  role: 'admin',
}

export async function POST(req: NextRequest) {
  try {
    const { username, password, rememberMe = true } = await req.json()

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Please enter your username and password' },
        { status: 400 }
      )
    }

    const cleanInput = username.trim()
    const lowerInput = cleanInput.toLowerCase()

    // Try database authentication first
    let user = null
    let useDemoMode = false

    try {
      // Dynamically import Prisma only if needed
      const { prisma } = await import('@/lib/db')
      user = await prisma.user.findFirst({
        where: {
          OR: [
            { username: lowerInput },
            { username: cleanInput },
          ],
        },
      })
    } catch (dbError: any) {
      // Database not configured or connection failed — fall back to demo mode
      console.warn('[Auth] Database unavailable, using demo mode:', dbError.message)
      useDemoMode = true
    }

    // If database lookup succeeded, verify password
    if (user) {
      if (user.password !== password) {
        return NextResponse.json(
          { error: 'Invalid username or password' },
          { status: 401 }
        )
      }
    } else if (useDemoMode) {
      // Demo mode: check against hardcoded credentials
      if (lowerInput !== DEMO_USER.username || password !== DEMO_USER.password) {
        return NextResponse.json(
          { error: 'Invalid username or password. Demo credentials: admin / admin123' },
          { status: 401 }
        )
      }
      user = DEMO_USER
    } else {
      // Database was available but user not found
      return NextResponse.json(
        { error: 'Invalid username or password' },
        { status: 401 }
      )
    }

    const expiryDays = rememberMe ? 30 : 1
    const token = await createSessionToken(
      {
        id: user.id,
        username: user.username,
        name: user.name,
        role: user.role,
      },
      expiryDays
    )

    const response = NextResponse.json({
      success: true,
      message: 'Authentication successful',
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        role: user.role,
      },
      demoMode: useDemoMode,
    })

    // Set signed, secure HTTP-only session cookie
    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production' && req.nextUrl.protocol === 'https:',
      sameSite: 'lax',
      path: '/',
      maxAge: expiryDays * 24 * 60 * 60,
    })

    // Also set legacy readable flag for client-side quick checks
    response.cookies.set({
      name: 'maruthi_session',
      value: user.username,
      httpOnly: false,
      sameSite: 'lax',
      path: '/',
      maxAge: expiryDays * 24 * 60 * 60,
    })

    return response
  } catch (error: any) {
    console.error('[Auth] Login error:', error)
    return NextResponse.json(
      { error: 'Login error: ' + (error.message || 'Unknown error') },
      { status: 500 }
    )
  }
}